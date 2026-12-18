/*
              _                             _               _     __   __
         /\  | |                           | |             (_)    \ \ / /
        /  \ | |_ _ __ ___   ___  ___ _ __ | |__   ___ _ __ _  ___ \ V / 
       / /\ \| __| '_ ` _ \ / _ \/ __| '_ \| '_ \ / _ \ '__| |/ __| > <  
      / ____ \ |_| | | | | | (_) \__ \ |_) | | | |  __/ |  | | (__ / . \ 
     /_/    \_\__|_| |_| |_|\___/|___/ .__/|_| |_|\___|_|  |_|\___/_/ \_\
                                     | |                            
                                     |_|    
                                                        
    Created with ❤️ by the Project AtmosphericX Team (KiyoWx, CJZiegler, StarflightWx)
    Ko-Fi: https://ko-fi.com/k3yomi

*/

import type { TYPE_STANZA_COMPILED } from "types/validated.type"
import type { TYPE_VTEC } from "types/valid-time-event.type"
import type { TYPE_EVENT } from "types/product.type"
import { ENUM_PRODUCT_TYPES } from "@enums/product-types.enum"

import { GeographicalCodeParsing } from "@product-parsers/univeral-geographical-code.parsing"
import { ValidTimeEventCodeParsing } from "@product-parsers/valid-time-event.parsing"
import { GetEventProperties } from "@product-building/get-event-properties"
import { GetEventTheme } from "@product-building/get-event-theme"
import { GetEventTracking } from "@product-building/get-event-tracking"
import { GetEventHeader } from "@product-building/get-event-header"
import { DebugTimer } from "@classes/debug-timer"

export const IngestProduct = async (Stanza: TYPE_STANZA_COMPILED): Promise<TYPE_EVENT[]> => {
    using _ = new DebugTimer(`IngestValidTimeEventProduct`);
    
    let lProducts: TYPE_EVENT[] = [];

    const cGeoParser = new GeographicalCodeParsing({ });
    const cValidTimeParsing = new ValidTimeEventCodeParsing({ });
    
    const { Message, Attributes } = Stanza;
    const cMessages = Message
        ?.split(/(?=\$\$)/g)
        ?.map(lMsg => lMsg.trim())
        ?.filter(lMsg => lMsg && lMsg !== "$$")
        ?.filter(lMsg => lMsg.length > 25)
    if (!cMessages?.length) return;

    for (const cMessage of cMessages) { 
        const cGeoRefs = cGeoParser.GetReferences({ Message: cMessage });
        const cVTECRefs = cValidTimeParsing.GetReferences({ Message: cMessage, ReturnOne: false }) as TYPE_VTEC[] | null;
        const cIssuance = new Date(Attributes.issue)

        for (const cVTEC of Object.values(cVTECRefs)) {
            const cProperties = GetEventProperties({ Message: cMessage, Attributes, UGC: cGeoRefs, VTEC: cVTEC });
            const cTracking = GetEventTracking({ Type: `VTEC`, Stanza, Properties: cProperties, VTEC: cVTEC });
            const cHeader = GetEventHeader({ Tracking: cTracking });

            lProducts.push({
                type: `Feature`,
                geometry: null,
                properties: {
                    event: cVTEC.Name ?? null,
                    parent: cVTEC.Name ?? null,
                    status: cVTEC.Status ?? null,
                    issued: new Date(cIssuance).toISOString() ?? null,
                    expires: new Date(cVTEC.Expires).toISOString() ?? null,
                    theme: GetEventTheme({ Event: cVTEC.Name }),
                    source: ENUM_PRODUCT_TYPES.VTEC,
                    ...cProperties,
                    components: {
                        vtec: cVTEC ?? null,
                        ugc: cGeoRefs?.Zones?.join(`, `) ?? null,
                        tracking: cTracking ?? null,
                        header: cHeader ?? null
                    },
                    tracking: {},
                    history: [],
                    attachments: [],
                }
            });
        }
    }

    return lProducts;
}