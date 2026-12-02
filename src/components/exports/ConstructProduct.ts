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

import { TYPE_ATTRIBUTES } from "Types.Stanza/StanzaAttributes"
import { ENUM_REGULAR_EXPRESSIONS } from "@Enums/RegularExpressions"
import { GetStanzaType } from "@Components.Events.Managers/GetStanzaType"
import { IngestStanza } from "@Components.Events.Managers/IngestStanza"

interface CONSTRUCT_PRODUCT {
    Message: string
    Tracking?: string
    PIL?: string
    Attributes?: TYPE_ATTRIBUTES
}

export const ConstructProduct = ({ Message, Tracking = `ATMSX.XX.XX.XXXX`, PIL = `XX`, Attributes}: CONSTRUCT_PRODUCT): void => {
    const [ cOffice, ___, __, cID ] = Tracking.split(`.`);
    const cCAPSignature = Message.includes(`<?xml`) && Message.includes(`<areaDesc>`);
    const cVTECSignature = Message.match(ENUM_REGULAR_EXPRESSIONS.VTEC) != null;
    const cUGCSignature = Message.match(ENUM_REGULAR_EXPRESSIONS.UGC_PT1) != null;

    const cAttributes = Attributes ?? { 
        xmlns: `manual_product.${cID ?? Math.random().toString(36).substring(2, 10)}`,
        id: cID ?? Math.random().toString(36).substring(2, 10),
        issue: new Date().toISOString(),
        ttaaii: cOffice ?? `ATMSX`,
        cccc: cOffice ?? `ATMSX`,
        awipsid: PIL
    }
  
    const { LegacyAWIPS, Product, ID, Discovered } = GetStanzaType({ Attributes: cAttributes });

    if (!Product) return null;

    IngestStanza({ 
        Stanza: {
            Message: Message,
            Attributes: cAttributes,
            Metadata: { CAP: cCAPSignature, VTEC: cVTECSignature, UGC: cUGCSignature, Wire: true },
            StanzaInformation: { LegacyAWIPS, Product, ID, Discovered: Discovered }
        } 
    });
}