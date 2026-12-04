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

import { Bootstrap } from "@bootstrap"
import { InitializeDatabase } from "@database/initialize-database"
import { IngestStanza } from "@product-managers/ingest-stanza"
import { workerData } from 'worker_threads';

Bootstrap.Settings = workerData.Settings;

export default async function (Stanza: TYPE_STANZA_COMPILED | TYPE_STANZA_COMPILED[]): Promise<void> {
    await InitializeDatabase();
    await IngestStanza({Stanza});
}