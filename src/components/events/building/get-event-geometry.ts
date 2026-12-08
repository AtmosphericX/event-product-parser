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
import { GeographicalCodeParsing } from "@product-parsers/univeral-geographical-code.parsing"
import { GetBase64 } from "@utilities/get-base64"
import { DebugTimer } from "@classes/debug-timer"

interface GET_EVENT_GEOMETRY_OPTIONS {
    Product: TYPE_EVENT,
    Union?: boolean
}

export const GetEventGeometry = ({ Product, Union = false }: GET_EVENT_GEOMETRY_OPTIONS): GeoJSON.Polygon | GeoJSON.MultiPolygon | null => {
    using _ = new DebugTimer(`GetEventGeometry`);
    
    const { GeometryShapefileFallback } = Bootstrap.Settings.GlobalSettings;
    const { properties } = Product;
    const { polygon_hash, zones } = properties?.geography;

    let lGeometry: GeoJSON.Polygon | GeoJSON.MultiPolygon | null = { 
        type: `Polygon`,
        coordinates: polygon_hash != null ? JSON.parse(GetBase64({ Input: polygon_hash, Encoded: false })) : []
    }

    if (GeometryShapefileFallback && polygon_hash == null && zones?.length > 0) {
        const cGeometry = new GeographicalCodeParsing({}).GetPolygon({ Zones: zones, Union: Union });
        if (cGeometry?.type === `Polygon` || cGeometry?.type === `MultiPolygon`) {
            lGeometry = cGeometry;
        }
    }
    
    return lGeometry;
}