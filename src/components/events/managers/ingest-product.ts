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

import { Bootstrap } from "@bootstrap"
import { GetProductHashDict } from "@database-products/get-product-hash-dict"
import { SetTimeoutAction } from "@utilities/set-timeout-action"
import { Logger } from "@utilities/logger"
import { IngestTasks } from "@product-managers/ingest-tasks"
import { DebugTimer } from "@classes/debug-timer"


interface INGEST_STANZA_OPTIONS { 
    Products: TYPE_EVENT[]
}

export const IngestProduct = async ({ Products }: INGEST_STANZA_OPTIONS): Promise<void> => {
    using _ = new DebugTimer(`IngestProduct`);

    let lIngestedTasks: TYPE_EVENT[] = [];

    const { Colors } = Bootstrap
    

    for (const cProduct of Products) { 
        const { properties, geometry } = cProduct;
        const { event, status, components, status_parameters, history, locations, tracking: cTrackingNodes } = properties;
        const { issued, expired, updated } = status_parameters;
        const { event_hash, tracking, vtec } = components ?? {};
        
        const cExistingHashedProduct = GetProductHashDict({ Product: cProduct });

        const cClosestNode = cTrackingNodes?.filtered ? (cTrackingNodes?.nodes ?? [])
            .filter((node) => node.miles <= node.max_distance)
            .reduce((prev, curr) => (!prev || curr.miles < prev.miles ? curr : prev), null)
        : null;
        const cClosestID = cClosestNode?.id ?? `---`;
        const cClosestMiles = cClosestNode?.miles != null ? `${Math.round(cClosestNode.miles * 100) / 100} mi` : `---`;
        const cLocal = cClosestNode ? `[${Colors.Cyan}${cClosestID} (${cClosestMiles})${Colors.Reset}] ` : ``;

        const cTrackingLimited = SetTimeoutAction({ Identifier: tracking, AddTime: true, Max: 1, Interval: 1 });
        if (!cTrackingLimited) {
            Logger({
                Message: `${cLocal}${event} (${status}) (${tracking})`,
                Metadata: { Product: cProduct, Created: true },
                Event: `onProductIngestion`
            })
        }
        lIngestedTasks.push(cProduct);
    }
    
    IngestTasks({ Products: lIngestedTasks });
}
