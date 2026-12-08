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

import { DebugTimer } from "@classes/debug-timer";

interface GET_NORMALIZED_POLYGON_OPTIONS { 
    Geometry: GeoJSON.Polygon | GeoJSON.MultiPolygon
}

export const GetNormalizedGeometry = ({ Geometry }: GET_NORMALIZED_POLYGON_OPTIONS): GeoJSON.Polygon | GeoJSON.MultiPolygon  => {
    using _ = new DebugTimer(`GetNormalizedGeometry`);
    
    return Geometry.type === 'Polygon' && typeof Geometry.coordinates?.[0]?.[0] === 'number'
      ? { ...Geometry, coordinates: [Geometry.coordinates as unknown as number[][]] }
      : Geometry;
}