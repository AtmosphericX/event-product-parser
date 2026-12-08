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
import type { TYPE_CACHE } from "types/cache.type"

import { Bootstrap } from "@bootstrap"

interface CREATE_STANZA_OPTIONS {
    Product: TYPE_EVENT
}

export const GetProductHashDict = ({ Product}: CREATE_STANZA_OPTIONS): boolean => {
    const { ProductCache } = Bootstrap.CacheControl.Manager;
    const { properties } = Product;
    const { components } = properties;
    const { tracking, event_hash } = components ?? {};

    return !ProductCache
        .find((cProduct: TYPE_CACHE) => cProduct.Tracking === tracking && cProduct.Hashes.includes(event_hash));
}

