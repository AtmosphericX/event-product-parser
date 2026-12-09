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
import { IngestProduct } from "@product-managers/ingest-product"

import Piscina from "piscina";

Bootstrap.Workers.IngestStanzaWorker = new Piscina({
    filename: require.resolve("@atmosx/event-product-parser/dist/workers/ingest-stanza.worker.cjs"),
    maxThreads: 4,
    minThreads: 2,
    idleTimeout: 1,
    concurrentTasksPerWorker: 1
})

Bootstrap.Workers.IngestStanzaWorker.on(`message`, (message: { type: string; payload: any }) => {
    if (message?.type === `main:thread:logger`) {
        const { Type, Message, Event, Metadata, Limited, Hidden } = message.payload;
        Logger({ Type, Message, Event, Metadata, Limited, Hidden })
    }
    if (message?.type === `main:thread:ingestion`) {
        IngestProduct({ Products: message.payload });
    }
})

Bootstrap.Workers.IngestStanzaWorker.on(`error`, (error: Error) => {
    throw new Error(`IngestStanzaWorker encountered an error: ${error.message}`);
})

Bootstrap.Workers.IngestStanzaWorker.on(`exit`, (code: number) => {
    if (code !== 0) {
        Logger({ Type: `ERROR`, Message: `IngestStanzaWorker exited with code ${code}`, Event: `onWorkerThreadExit`, Metadata: { code } })
    } else {
        Logger({ Message: `IngestStanzaWorker exited successfully`, Event: `onWorkerThreadExit`, Metadata: { code } })
    }
})

