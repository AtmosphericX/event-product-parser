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

import type { TYPE_EVENT } from "types/product.type"
import type { TYPE_TASK } from "types/task-settings.type"

import { Bootstrap } from "@bootstrap"
import { GetWildcard } from "@utilities/get-wildcard"
import { ConstructFile } from "@tasks/construct-file.task"
import { ConstructNotification } from "@tasks/construct-notification.task"
import { ConstructWebhook } from "@tasks/construct-webhook.task"
import { ConstructAudioMessage } from "@tasks-deployments/construct-audio-message.task"
import { DebugTimer } from "@classes/debug-timer"


interface INGEST_TASKS_OPTIONS { 
    Products: TYPE_EVENT[]
}

export const IngestTasks = async ({ Products }: INGEST_TASKS_OPTIONS): Promise<void> => {
    using _ = new DebugTimer(`IngestTasks`);

    const { Tasks, Integrations, GlobalSettings } = Bootstrap.Settings;
    const { NTFY } = Integrations;
    const { Generation } = GlobalSettings;

    const cTasks = Tasks as TYPE_TASK[];

    for (const cProduct of Products) { 
        const { event } = cProduct.properties;

        const cTaskFilter = cTasks.filter((lTask) => {
            const { Filtered } = lTask;
            return Filtered.length === 0 || GetWildcard({ Wildcards: Filtered, Reference: event})
        });

        if (cTaskFilter.length == 0) {
            continue;
        }

        for (const cTask of cTaskFilter) {
            const { Integrations: cIntegrations } = cTask;
            const { DiscordWebhook, PostNotifications, Generation: cGeneration } = cIntegrations ?? {};
            const { Product: cGenerateProduct, Audio: cGenerateAudio, GeoJSON: cGenerateGeoJSON, Graphics: cGenerateGraphics } = cGeneration ?? {};

        }
    }
}
