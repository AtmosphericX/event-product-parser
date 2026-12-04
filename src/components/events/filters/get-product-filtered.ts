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
import { Logger } from "@utilities/logger"
import { GetProductWildcardFiltered } from "@product-filters/get-product-wildcard-filtered"
import { GetEventSignature } from "@product-building/get-event-signature"
import { GetBestEventName } from "@product-building/get-best-event-name"
import { GetEventGeometry } from "@product-building/get-event-geometry"
import { GetEventPopulation } from "@product-building/get-event-population"
import { GetEventAttachments } from "@product-building/get-event-attachments"
import { GetSha256 } from "@utilities/get-sha256"

interface GET_PRODUCT_FILTERED_OPTIONS {
    Product: TYPE_EVENT
}

export const GetProductFiltered = ({ Product }: GET_PRODUCT_FILTERED_OPTIONS): boolean => {
    const dbgTickA = performance.now();
    const { GlobalSettings } = Bootstrap.Settings;
    const { ProductGeometryParsing } = GlobalSettings;

    const { description, event, discussion_parameters, watch_parameters, locations } = Product?.properties;
    const { damage_indicator, snow_squall_indicator, tornado_indicator } = Product?.properties?.parameters;
    const cSignature = Product = GetEventSignature({ Product: Product });
    const cFilter = GetProductWildcardFiltered({ Product: cSignature });

    if (!cFilter) {
        const cGeometry = cSignature.geometry = ProductGeometryParsing ? GetEventGeometry({ Product: cSignature }) : null;
        cSignature.properties.geography.population = cGeometry ? GetEventPopulation({ Geometry: cGeometry }) : null;
        cSignature.properties.attachments = GetEventAttachments({ Product: event, DiscussionNumber: discussion_parameters?.number, WatchNumber: watch_parameters?.number, Locations: locations });
        cSignature.properties.event = GetBestEventName({ 
            Product: event, 
            Description: description,
            DamageThreat: damage_indicator, 
            SnowSquallThreat: snow_squall_indicator, 
            TornadoThreat: tornado_indicator 
        })
        cSignature.properties.components.event_hash = GetSha256({ Input: JSON.stringify(cSignature.properties) });
    }
    Logger({ Type: `DEBUG`, Message: `[${(Math.round((performance.now() - dbgTickA) * 100) / 100).toFixed(1)}ms] Product Filtering: ${cSignature.properties.event} (${cSignature.properties.status}) - ${cSignature.properties.components.tracking} | Filtered: ${cFilter}` });
    return !cFilter;
}
