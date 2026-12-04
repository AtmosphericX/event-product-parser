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

import type { TYPE_ATTRIBUTES } from "types/attributes.type"
import { ENUM_REGULAR_EXPRESSIONS } from "@enums/regex.enum"

import { Bootstrap } from "@bootstrap"
import { GetStanzaType } from "@product-building/get-stanza-type"
import { IngestStanza } from "@product-managers/ingest-stanza"

interface CONSTRUCT_PRODUCT {
    Message: string
    Tracking?: string
    PIL?: string
    Attributes?: TYPE_ATTRIBUTES
}

export const ConstructProduct = ({ Message, Tracking = `ATMSX.XX.XX.XXXX`, PIL = `XX`, Attributes}: CONSTRUCT_PRODUCT): void => {
    const { EnableWorkers } = Bootstrap.Settings.DeveloperSettings;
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

    EnableWorkers ? Bootstrap.Workers.IngestStanzaWorker.run({ 
        Message: Message,
        Attributes: cAttributes,
        Metadata: { CAP: cCAPSignature, VTEC: cVTECSignature, UGC: cUGCSignature, Wire: true },
        StanzaInformation: { LegacyAWIPS, Product, ID, Discovered: Discovered }
    }) : IngestStanza({ Stanza: { Message, Attributes: cAttributes, Metadata: { CAP: cCAPSignature, VTEC: cVTECSignature, UGC: cUGCSignature, Wire: true }, StanzaInformation: { LegacyAWIPS, Product, ID, Discovered: Discovered } } });
}