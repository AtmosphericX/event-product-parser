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

import Piscina from "piscina";

Bootstrap.Workers.NodeTrackingWorker = new Piscina({
    filename: require.resolve("@atmosx/event-product-parser/dist/workers/node-tracking.worker.cjs"),
    maxThreads: 4,
    minThreads: 2,
    concurrentTasksPerWorker: 1
})

Bootstrap.Workers.NodeTrackingWorker.on(`message`, (message: { type: string; payload: any }) => {
    if (message?.type === `main:thread:logger`) {
        const { Type, Message, Event, Metadata, Limited, Hidden } = message.payload;
        Logger({ Type, Message, Event, Metadata, Limited, Hidden })
    }
    if (message?.type === `main:thread:tracking-update`) {
        const product = message.payload;
    }
})

Bootstrap.Workers.NodeTrackingWorker.on(`error`, (error: Error) => {
    Logger({ Type: `ERROR`, Message: `${error.message}`, Event: `onWorkerThreadError`, Metadata: { error } })
})



