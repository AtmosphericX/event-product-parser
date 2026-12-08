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
import { ENUM_LEGACY_AWIPS } from "@enum-parsing/legacy-awips.enum"

import { DebugTimer } from "@classes/debug-timer"

interface GET_STANZA_TYPE_OPTIONS { 
    Attributes: TYPE_ATTRIBUTES
}

interface GET_STANZA_TYPE_RESPONSE { 
    LegacyAWIPS: string
    ID: string
    Product: string
    Discovered: boolean
}

export const GetStanzaType = ({ Attributes }: GET_STANZA_TYPE_OPTIONS): GET_STANZA_TYPE_RESPONSE => {
    using _ = new DebugTimer(`GetStanzaType`);
    
    if (!Attributes.awipsid) { 
        return {
            LegacyAWIPS: Attributes.awipsid, 
            ID: Attributes.awipsid,
            Product: null, 
            Discovered: false
        }
    }
    for (const [cPrefix, cName] of Object.entries(ENUM_LEGACY_AWIPS)) {
        if (Attributes.awipsid.startsWith(cPrefix)) {
            return { LegacyAWIPS: Attributes.awipsid, Product: cName, ID: cPrefix, Discovered: true }
        }
    }
    return { LegacyAWIPS: Attributes.awipsid, Product: Attributes.awipsid, ID: Attributes.awipsid, Discovered: false }
}
