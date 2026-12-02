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
import { TYPE_CAP_PRODUCT_PROPERTIES } from "Types.Components/CapProductProperties"
import { TYPE_VTEC } from "Types.Components/ValidTimeEventCode"
import { TYPE_EVENT } from "Types.Event/Event"
import { ENUM_STRINGS } from "@Enums/Strings"
import { CommonAlertingProtocolParsing } from "@Components.Events.Parsing/CommonAlertingProtocol"
import { ValidTimeEventCodeParsing } from "@Components.Events.Parsing/ValidTimeEventCode"
import { GetEventTracking } from "@Components.Events.Building/GetEventTracking"
import { GetEventHeader } from "@Components.Events.Building/GetEventHeader"
import { GetEventProperties } from "@Components.Events.Building/GetEventProperties"
import { GetEventOffice } from "@Components.Events.Building/GetEventOffice"
import { GetEventTheme } from "@Components.Events.Building/GetEventTheme"

export const IngestProduct = async (Stanza: TYPE_STANZA_COMPILED): Promise<TYPE_EVENT[]> => {
    let lProducts: TYPE_EVENT[] = [];

    const cParsing = new CommonAlertingProtocolParsing({ });
    const cValidTimeParsing = new ValidTimeEventCodeParsing({ });

    const cMessages = Stanza.Message
        ?.split(/(?=\$\$)/g)
        ?.map(lMsg => lMsg.trim())
        ?.filter(lMsg => lMsg && lMsg !== "$$")
        ?.filter(lMsg => lMsg.length > 25)
        
    if (!cMessages?.length) return;
    for (const cMessage of cMessages) { 
        const cFilter = cParsing.GetFilteredMessage({ Message: cMessage });
        const cXML2JSON = await cParsing.GetXML2JSON({ Message: cFilter });
        const cPropertyValues = cParsing.GetPropertyValues({ JSON: cXML2JSON }) as TYPE_CAP_PRODUCT_PROPERTIES;

        const { temp, properties } = cPropertyValues;
        const { event, status, issued, expires, geography, description } = properties;
        const { zones, wmo } = geography;
        const { id, vtec } = temp;

        const cVTECRefs = cValidTimeParsing.GetReferences({ Message: vtec?.[0], ReturnOne: true }) as TYPE_VTEC;
        const cOffice = GetEventOffice({ WMO: wmo?.[0], VTEC: cVTECRefs }).office;
        const cTracking = cVTECRefs ? cVTECRefs.Tracking : GetEventTracking({ Type: `CAP`, Stanza, ID: id, Office: cOffice });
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
                source: ENUM_STRINGS.PRODUCT_TYPES.CAP,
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