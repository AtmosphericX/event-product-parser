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

import { TYPE_EVENT } from "Types.Event/Event"
import { Bootstrap } from "@Bootstrap"
import { GeographicalCodeParsing } from "@Components.Events.Parsing/GeographicalCode"
import { GetBase64 } from "@Components.Utilities/GetBase64"

interface GET_EVENT_GEOMETRY_OPTIONS {
    Product: TYPE_EVENT,
    Union?: boolean
}
    
export const GetEventGeometry = ({ Product, Union = false }: GET_EVENT_GEOMETRY_OPTIONS): GeoJSON.Polygon | GeoJSON.MultiPolygon | null => {
    const { GeometryShapefileFallback } = Bootstrap.Settings.GlobalSettings;
    const { properties } = Product;
    const { polygon_hash, zones } = properties?.geography;

    let lGeometry: GeoJSON.Polygon | GeoJSON.MultiPolygon | null = { 
        type: `Polygon`,
        coordinates: polygon_hash != null ? JSON.parse(GetBase64({ Input: polygon_hash, Encoded: false })) : []
    }

    if (GeometryShapefileFallback && polygon_hash == null && zones?.length > 0) {
        const cGeoParsing = new GeographicalCodeParsing({});
        const cFallback = cGeoParsing.GetPolygon({ Zones: zones, Union: Union });
        if (cFallback?.type === `Polygon` || cFallback?.type === `MultiPolygon`) {
            lGeometry = cFallback;
        }
    }

    return lGeometry;
}