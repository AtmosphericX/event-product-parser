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

import { Bootstrap } from "@bootstrap"
import { Logger } from "@utilities/logger"
import { IngestStanza } from "@product-managers/ingest-stanza"

export const GetCachedStanzas = async (): Promise<void> => {
    const dbgTickA = performance.now();
    const { EnableWorkers } = Bootstrap.Settings.DeveloperSettings;
    const { Enabled, MaxStartupStanzas } = Bootstrap.Settings.WeatherWireServiceSettings.CacheControl;
    if (!Enabled) return;
    const cStanzas = await Bootstrap.Workers.IngestCachedStanzaWorker.run({ MaxStartupStanzas: MaxStartupStanzas })
    EnableWorkers ? Bootstrap.Workers.IngestStanzaWorker.run(cStanzas)
            : IngestStanza({ Stanza: cStanzas });
    Logger({ Type: `DEBUG`, Message: `[${(Math.round((performance.now() - dbgTickA) * 100) / 100).toFixed(1)}ms] ServedCachedProducts` })
}


