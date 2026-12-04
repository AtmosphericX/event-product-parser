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
import type { TYPE_CAP_PRODUCT_PROPERTIES } from "types/cap-properties.type"
import type { TYPE_VTEC } from "types/valid-time-event.type"
import type { TYPE_EVENT } from "types/product.type"
import { ENUM_STRINGS } from "@enums/strings.enum"

import { CommonAlertingProtocolParsing } from "@product-parsers/common-alerting-protocol.parsing"
import { ValidTimeEventCodeParsing } from "@product-parsers/valid-time-event.parsing"
import { GetEventTracking } from "@product-building/get-event-tracking"
import { GetEventHeader } from "@product-building/get-event-header"
import { GetEventProperties } from "@product-building/get-event-properties"
import { GetEventTheme } from "@product-building/get-event-theme"

export const IngestProduct = async (Stanza: TYPE_STANZA_COMPILED): Promise<TYPE_EVENT[]> => {
    let lProducts: TYPE_EVENT[] = [];

    const cParsing = new CommonAlertingProtocolParsing({ });
    const cValidTimeParsing = new ValidTimeEventCodeParsing({ });
    const cGeoJSON = Stanza.Message?.startsWith(`{`) 
        && Stanza.Message?.endsWith(`}`) 
        && JSON.parse(Stanza.Message)?.type === `FeatureCollection`;

    const cMessages = !cGeoJSON ? Stanza.Message
        ?.split(/(?=\$\$)/g)
        ?.map(lMsg => lMsg.trim())
        ?.filter(lMsg => lMsg && lMsg !== "$$")
        ?.filter(lMsg => lMsg.length > 25) 
    : Object.values(JSON.parse(Stanza.Message).features)
        
    if (!cMessages?.length) return;

    for (const cMessage of cMessages) { 
        const cFilter = !cGeoJSON ? cParsing.GetFilteredMessage({ Message: String(cMessage) }) : cMessage;
        const cXML2JSON = !cGeoJSON ? await cParsing.GetXML2JSON({ Message: String(cFilter) }) : cMessage;
        const cPropertyValues = cParsing.GetPropertyValues({ JSON: cXML2JSON }) as TYPE_CAP_PRODUCT_PROPERTIES;
        
        const { temp, properties } = cPropertyValues;
        const { event, status, issued, expires, geography, description } = properties;
        const { zones, wmo } = geography;
        const { id, vtec } = temp;

        const cVTECRefs = cValidTimeParsing.GetReferences({ Message: String(vtec), ReturnOne: true }) as TYPE_VTEC;
        const cTracking = GetEventTracking({ Type: `CAP`, Stanza, ID: String(id), VTEC: cVTECRefs, WMO: String(wmo) });
        const cHeader = GetEventHeader({ Tracking: cTracking });
        const cProperties = GetEventProperties({ Message: description, VTEC: cVTECRefs, CapPropertyValues: cPropertyValues });

        lProducts.push({
            type: `Feature`,
            geometry: null,
            properties: {
                event: event ?? null,
                parent: event ?? null,
                status: status ?? null,
                issued: issued ?? null,
                expires: expires ?? null,
                description: description ?? null,
                theme: GetEventTheme({ Event: event }),
                source: !cGeoJSON ? ENUM_STRINGS.PRODUCT_TYPES.CAP : ENUM_STRINGS.PRODUCT_TYPES.API,
                ...cProperties,
                components: {
                    vtec: cVTECRefs ?? null,
                    ugc: zones?.join(`, `) ?? null,
                    tracking: cTracking,
                    header: cHeader,
                },
                tracking: {},
                history: [],
                attachments: [],
            }
        })
    }

    return lProducts;
}