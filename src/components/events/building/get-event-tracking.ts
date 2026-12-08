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
import type { TYPE_PROPERTIES } from "types/product-properties.type"
import type { TYPE_VTEC } from "types/valid-time-event.type"

import { GetSha256 } from "@utilities/get-sha256"
import { DebugTimer } from "@classes/debug-timer"

interface GET_EVENT_TRACKING_OPTIONS {
    Type: `CAP` | `VTEC` | `TEXT`
    Stanza?: TYPE_STANZA_COMPILED
    Properties?: TYPE_PROPERTIES
    Office?: string
    VTEC?: TYPE_VTEC
    ID?: string
    WMO?: string
}

export const GetEventTracking = ({ Type, Stanza, Properties, WMO, VTEC, ID }: GET_EVENT_TRACKING_OPTIONS): string => {
    using _ = new DebugTimer(`GetEventTracking`);
    
    const cVTEC = Array.isArray(VTEC) ? VTEC?.[0]?.Tracking : VTEC?.Tracking;
    const cWMO = Array.isArray(WMO) ? WMO?.[0] : WMO;
    
    if (Type === `CAP`) { 
        if (VTEC) { 
            return cVTEC;
        }
        const cAbbreviation = cWMO?.match(/([A-Z]{4}\d{2})\s+([A-Z]{4})/)?.[2] ?? `---`;
        const cHash = GetSha256({ Input: JSON.stringify(Stanza ?? Properties)});
        return `${cAbbreviation}.CAP.${ID?.match(/([a-f0-9]{40})/)?.[1] ?? cHash?.slice(0, 8)}`;
    }
    if (Type == `TEXT`) { 
        const { number } = Properties?.watch_parameters;
        const { abbreviation } = Properties?.geography?.office;
        const { ttaaii, id } = Stanza?.Attributes;
        const { ID } = Stanza?.StanzaInformation;
        if (number) { 
            return `${abbreviation}.${ID}.A.${number}`;
        }
        return `${abbreviation}.${ttaaii}.${id.slice(-4).replace(`.`, ``) ?? '0'}`;
    }
    if (Type == `VTEC`) {
        return cVTEC;
    }

}
    