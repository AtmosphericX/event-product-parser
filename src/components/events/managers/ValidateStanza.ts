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

import { TYPE_STANZA } from "Types.Stanza/Stanza"
import { TYPE_STANZA_COMPILED } from "Types.Stanza/StanzaValidated"
import { ENUM_REGULAR_EXPRESSIONS } from "@Enums/RegularExpressions"
import { Bootstrap } from "@Bootstrap"
import { GetStanzaType } from "@Components.Events.Managers/GetStanzaType"
import { FilterProducts } from "@Components.Events.Managers/FilterProducts"

interface VALIDATE_OPTIONS { 
    Stanza: TYPE_STANZA
}

export const ValidateStanza = ({ Stanza }: VALIDATE_OPTIONS): TYPE_STANZA_COMPILED => {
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