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

import { ENUM_STRINGS } from "@enums/strings.enum"

import { Bootstrap } from "@bootstrap"
import { Logger } from "@utilities/logger"
import { DebugTimer } from "@classes/debug-timer"

export const GetCachedStanzas = async (): Promise<void> => {
    using _ = new DebugTimer(`GetCachedStanzas`);

    const { Nodes } = Bootstrap.CacheControl.Manager;
    const { Settings } = Bootstrap;

    const { Enabled, MaxStartupStanzas } = Settings.WeatherWireServiceSettings.CacheControl;

    if (!Enabled || MaxStartupStanzas <= 0) { return } 

    Logger({ Message: ENUM_STRINGS.CALLBACKS.CACHE_STARTING.replace(/%d/g, String(MaxStartupStanzas)) })
    const cStanzas = await Bootstrap.Workers.IngestCachedStanzaWorker.run({ MaxStartupStanzas: MaxStartupStanzas, Settings })
    Bootstrap.Workers.IngestStanzaWorker.run({ Stanza: cStanzas, Settings, Nodes }) 
    Logger({ Message: ENUM_STRINGS.CALLBACKS.CACHE_COMPLETE })
}


