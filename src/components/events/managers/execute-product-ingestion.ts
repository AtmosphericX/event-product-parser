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
import { GetProductWildcardFiltered } from "@product-filters/get-product-wildcard-filtered";
import { GetEventSignature } from "@product-building/get-event-signature"
import { GetBestEventName } from "@product-building/get-best-event-name"
import { GetEventGeometry } from "@product-building/get-event-geometry"
import { GetEventPopulation } from "@product-building/get-event-population"
import { GetEventAttachments } from "@product-building/get-event-attachments"
import { GetEventNodes } from "@product-building/get-event-nodes"
import { GetSha256 } from "@utilities/get-sha256"
import { DebugTimer } from "@classes/debug-timer"

import { parentPort } from 'worker_threads';



interface FILTER_PRODUCTS_OPTIONS {
    Products?: TYPE_EVENT[]
}

export const ExecuteProductIngestion = async ({ Products = Bootstrap.CacheControl.Manager.StanzaProductsCache }: FILTER_PRODUCTS_OPTIONS): Promise<TYPE_EVENT[] | void> => {
    using _ = new DebugTimer(`ExecuteProductIngestion`);

    const { GlobalSettings } = Bootstrap.Settings;
    const { ProductGeometryParsing, CityPopulationAttachments } = GlobalSettings;
    
    const cIngestedProducts: TYPE_EVENT[] = [];
    const cAwaitingIngestion: TYPE_EVENT[] = Products;

    if (cAwaitingIngestion?.length === 0) return;

    for (let lProduct of cAwaitingIngestion) {
        using _2 = new DebugTimer(`AwaitingIngestion`);

        const { Nodes } = Bootstrap.Settings.GlobalSettings.AlertFiltering;
        const { description, event, discussion_parameters, watch_parameters, locations } = lProduct?.properties ?? {};
        const { damage_indicator, snow_squall_indicator, tornado_indicator } = lProduct?.properties?.parameters ?? {}

        const cSignature = lProduct = GetEventSignature({ Product: lProduct });
        const cFilteredProduct = GetProductWildcardFiltered({ Product: cSignature });
        
        if (cFilteredProduct) { continue } 

        const cGeometry = cSignature.geometry = ProductGeometryParsing ? GetEventGeometry({ Product: cSignature }) : null;
        cSignature.properties.geography.population = cGeometry && CityPopulationAttachments ? GetEventPopulation({ Geometry: cGeometry }) : null;
        cSignature.properties.attachments = GetEventAttachments({ Product: event, DiscussionNumber: discussion_parameters?.number, WatchNumber: watch_parameters?.number, Locations: locations });
        cSignature.properties.tracking = GetEventNodes({ Product: cSignature });
        cSignature.properties.event = GetBestEventName({ 
            Product: event, 
            Description: description,
            DamageThreat: damage_indicator, 
            SnowSquallThreat: snow_squall_indicator, 
            TornadoThreat: tornado_indicator 
        })
        //scSignature.properties.components.event_hash = GetSha256({ Input: JSON.stringify(cSignature.properties) });

        if (Nodes && !cSignature.properties.tracking.filtered) { continue }

        cIngestedProducts.push(cSignature);
    }

    if (cIngestedProducts.length == 0) return;
    return parentPort?.postMessage({ type: `main:thread:ingestion`, payload: cIngestedProducts });
}
