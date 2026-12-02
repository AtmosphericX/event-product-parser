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

import { TYPE_STANZA_COMPILED } from "Types.Stanza/StanzaValidated"
import { TYPE_VTEC } from "Types.Components/ValidTimeEventCode"
import { TYPE_EVENT } from "Types.Event/Event"
import { ENUM_STRINGS } from "@Enums/Strings"
import { GeographicalCodeParsing } from "@Components.Events.Parsing/GeographicalCode"
import { ValidTimeEventCodeParsing } from "@Components.Events.Parsing/ValidTimeEventCode"
import { GetEventProperties } from "@Components.Events.Building/GetEventProperties"
import { GetEventTheme } from "@Components.Events.Building/GetEventTheme"
import { GetEventTracking } from "@Components.Events.Building/GetEventTracking"
import { GetEventHeader } from "@Components.Events.Building/GetEventHeader"

export const IngestProduct = async (Stanza: TYPE_STANZA_COMPILED): Promise<TYPE_EVENT[]> => {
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
            const cTracking = GetEventTracking({ Type: `VTEC`, Stanza, Properties: cProperties, ID: cVTEC.Raw });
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
                    source: ENUM_STRINGS.PRODUCT_TYPES.VTEC,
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