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
import type { TYPE_SETTINGS } from "types/settings.type"
import type { TYPE_NODE } from "types/tracking-node.type"

import { Bootstrap } from "@bootstrap"
import { InitializeDatabase } from "@database/initialize-database"
import { IngestStanza } from "@product-managers/ingest-stanza"
import { DebugTimer } from "@classes/debug-timer"
import { CreateErrorHandler } from "@utilities/create-error-handler"

interface WORKER_OPTIONS {
    Stanza: TYPE_STANZA_COMPILED | TYPE_STANZA_COMPILED[]
    Settings: TYPE_SETTINGS
    Nodes: {type: string, features: TYPE_NODE[]},
}

export default async function ({ Stanza, Settings, Nodes }: WORKER_OPTIONS): Promise<void> {
    process.env.WORKER_NAME = `worker:thread:${Math.floor(Math.random() * 100000)}`;
    using _ = new DebugTimer(`ParentWorker:IngestStanza`);

    Settings ? Bootstrap.Settings = Settings : null;
    Nodes ? Bootstrap.CacheControl.Manager.Nodes = Nodes : null;
    
    try { 
        await InitializeDatabase();
        await IngestStanza({Stanza});
    } finally {
        setTimeout(() => process.exit(0), 10).unref();
    }
}