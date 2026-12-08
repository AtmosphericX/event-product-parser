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

import { ENUM_EVENT_TYPES } from "@enum-post-processing/better-product-names.enum"

import { DebugTimer } from "@classes/debug-timer"

interface GET_UPGRADED_EVENT_NAME_OPTIONS {
    Product: string
    Description: string
    DamageThreat?: string
    SnowSquallThreat?: string
    TornadoThreat?: string
}
    
export const GetBestEventName = ({Product, Description, DamageThreat, SnowSquallThreat, TornadoThreat}: GET_UPGRADED_EVENT_NAME_OPTIONS): string => {
    using _ = new DebugTimer(`GetBestEventName:${DamageThreat}:${SnowSquallThreat}:${TornadoThreat}`);
    
    const cHooks = ENUM_EVENT_TYPES[Product];
    if (!cHooks) return Product;

    let cBestLabel = Product;
    let cHighestScore = 0;

    for (const lHook of cHooks) {
        if (lHook.DamageMatch && (!DamageThreat || !new RegExp(lHook.DamageMatch, "i").test(DamageThreat))) continue;
        if (lHook.SnowSquallMatch && (!SnowSquallThreat || !new RegExp(lHook.SnowSquallMatch, "i").test(SnowSquallThreat))) continue;
        if (lHook.TornadoMatch && (!TornadoThreat || !new RegExp(lHook.TornadoMatch, "i").test(TornadoThreat))) continue;
        if (lHook.Match && (!Description || !lHook.Match.test(Description))) continue;

        let lScore = lHook.Default ? 1 : 0;
        if (lHook.DamageMatch) lScore += 2;
        if (lHook.SnowSquallMatch) lScore += 2;
        if (lHook.TornadoMatch) lScore += 2;
        if (lHook.Match) lScore += 3;

        if (lScore > cHighestScore) {
            cHighestScore = lScore;
            cBestLabel = lHook.Label;
        }
    }

    return cBestLabel;
}