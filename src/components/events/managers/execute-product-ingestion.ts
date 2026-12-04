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
import { GetProductFiltered } from "@product-filters/get-product-filtered"
import { Logger } from "@utilities/logger"
import { ConstructAudioMessage } from "@tasks-deployments/construct-audio-message.task"


import { isMainThread, parentPort } from 'worker_threads';

interface FILTER_PRODUCTS_OPTIONS {
    Products?: TYPE_EVENT[]
}

export const ExecuteProductIngestion = async ({ Products = Bootstrap.CacheControl.Manager.Cache }: FILTER_PRODUCTS_OPTIONS): Promise<TYPE_EVENT[] | void> => {
    const dbgTickA = performance.now();
    const cIngestedProducts: TYPE_EVENT[] = [];
    const cAwaitingIngestion: TYPE_EVENT[] = Products;

    if (cAwaitingIngestion?.length === 0) return;

    for (const Product of cAwaitingIngestion) {
        const dbgTickB = performance.now();
        const cProductFiltered = GetProductFiltered({ Product: Product });
        if (cProductFiltered) cIngestedProducts.push(Product);
        Logger({ Type: `DEBUG`, Message: `[${(Math.round((performance.now() - dbgTickB) * 100) / 100).toFixed(1)}ms] (${cIngestedProducts.length}/${cAwaitingIngestion.length}) Products Ingested (Ongoing)` })
    }

    Logger({ Type: `DEBUG`, Message: `[${(Math.round((performance.now() - dbgTickA) * 100) / 100).toFixed(1)}ms] (${cIngestedProducts.length}/${cAwaitingIngestion.length}) Products Ingested (Finalized)` })
    return !isMainThread ? parentPort?.postMessage({ type: `main:thread:ingestion`, payload: cIngestedProducts }) : cIngestedProducts;
}
