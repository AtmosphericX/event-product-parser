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
import type { TYPE_EVENT } from "types/product.type"
import { ENUM_STRINGS } from "@enums/strings.enum"

import { GeographicalCodeParsing } from "@product-parsers/univeral-geographical-code.parsing"
import { TextProductParsing } from "@product-parsers/text-product.parsing"
import { GetEventProperties } from "@product-building/get-event-properties"
import { GetEventHeader } from "@product-building/get-event-header"
import { GetEventTracking } from "@product-building/get-event-tracking"
import { GetEventTheme } from "@product-building/get-event-theme"
import { DebugTimer } from "@classes/debug-timer"

export const IngestProduct = async (Stanza: TYPE_STANZA_COMPILED): Promise<TYPE_EVENT[]> => {
    using _ = new DebugTimer(`IngestTextProduct`);

    let lProducts: TYPE_EVENT[] = [];

    const cGeoParser = new GeographicalCodeParsing({ });
    const cTextParser = new TextProductParsing({ });
    
    const { Message, Attributes, StanzaInformation } = Stanza;
    const { ID } = StanzaInformation;

    const cMessages = Message
        ?.split(/(?=\$\$)/g)
        ?.map(lMsg => lMsg.trim())
        ?.filter(lMsg => lMsg && lMsg !== "$$")
        ?.filter(lMsg => lMsg.length > 25)
    if (!cMessages?.length) return;

    for (const cMessage of cMessages) {   
        const cGeoRefs = cGeoParser.GetReferences({ Message: cMessage });
        const cIssuance = new Date(Attributes.issue)
        const cExpiration = cGeoRefs?.Expires ?? new Date(Date.now() + 12 * 60 * 60 * 1000)
        const cProperties = GetEventProperties({ Message: cMessage, Attributes, UGC: cGeoRefs })
        const cTracking = GetEventTracking({ Type: `TEXT`, Stanza, Properties: cProperties, ID });
        const cHeader = GetEventHeader({ Tracking: cTracking });
        const { Label, Status, Issuance, Expiry } = cTextParser.GetTextProductEvent({ Message: cMessage, Stanza: Stanza, Issuance: cIssuance, Expiration: cExpiration });
        
        lProducts.push({
            type: `Feature`,
            geometry: null,
            properties: {
                event: Label ?? null,
                parent: Label ?? null,
                status: Status ?? null,
                issued: new Date(Issuance).toISOString() ?? null,
                expires: new Date(Expiry).toISOString() ?? null,
                theme: GetEventTheme({ Event: Label }),
                source: cGeoRefs?.Expires ? ENUM_STRINGS.PRODUCT_TYPES.UGC : ENUM_STRINGS.PRODUCT_TYPES.TEXT,
                ...cProperties,
                components: {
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
    
    return lProducts;
}