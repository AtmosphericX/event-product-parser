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

import type { TYPE_STANZA } from "types/stanza.type"
import type { TYPE_STANZA_COMPILED } from "types/validated.type"
import { ENUM_REGULAR_EXPRESSIONS } from "@enums/regex.enum"

import { GetStanzaType } from "@product-building/get-stanza-type"
import { DebugTimer } from "@classes/debug-timer"

interface VALIDATE_OPTIONS { 
    Stanza: TYPE_STANZA
}

export const ExecuteStanzaIngestion = ({ Stanza }: VALIDATE_OPTIONS): TYPE_STANZA_COMPILED => {
    using _ = new DebugTimer(`ExecuteStanzaIngestion`);
    
    const { children, attrs } = Stanza?.getChild(`x`) as TYPE_STANZA ?? {};
    if (!children || !attrs?.awipsid) return null;

    const cAttributes = attrs;
    const cMessage = unescape(children?.[0]);
    const cCAPSignature = cMessage.includes(`<?xml`) && cMessage.includes(`<areaDesc>`);
    const cVTECSignature = cMessage.match(ENUM_REGULAR_EXPRESSIONS.VTEC) != null;
    const cUGCSignature = cMessage.match(ENUM_REGULAR_EXPRESSIONS.UGC_PT1) != null;
    const { LegacyAWIPS, Product, ID, Discovered } = GetStanzaType({ Attributes: cAttributes });

    if (!Product) return null;

    return { 
        Message: cMessage,
        Attributes: cAttributes,
        Metadata: { CAP: cCAPSignature, VTEC: cVTECSignature, UGC: cUGCSignature, Wire: true },
        StanzaInformation: { LegacyAWIPS, Product, ID, Discovered }
    }
}