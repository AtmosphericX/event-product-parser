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

import { ENUM_STRINGS } from "@Enums/Strings"
import { Bootstrap } from "@Bootstrap"
import { SetLog } from "@Components.Utilities/SetLog"
import { ExecuteQuery } from "@Components.Database/ExecuteQuery"
import { ConstructProduct } from "@Components.Exports/ConstructProduct"


export const ServeCachedProducts = async (): Promise<void> => {
    const dbgTickA = performance.now();
    const { Enabled, MaxStartupStanzas } = Bootstrap.Settings.WeatherWireServiceSettings.CacheControl;
    if (!Enabled) return;
    
    const cCache = await ExecuteQuery({ Query: ENUM_STRINGS.DB_STRINGS.QUERIES.GET_STANZAS, Parameters: [MaxStartupStanzas] });
    for (const cStanza of cCache) {
        const { Stanza } = cStanza;
        const { Message, Attributes } = JSON.parse(Stanza);
        ConstructProduct({ Message, Attributes });
    }
    SetLog({ Type: `DEBUG`, Message: `[${(Math.round((performance.now() - dbgTickA) * 100) / 100).toFixed(1)}ms] ServedCachedProducts` })
}


