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

import { GetDistanceFrom } from "@exports/get-distance-from.exports"
import { ExecuteQuery } from "@database/execute-query"
import { DebugTimer } from "@classes/debug-timer"

interface GET_NEAREST_CITY_OPTIONS {
    Coordinates: {
        Latitude: number
        Longitude: number
    }
    Radius?: number
}

interface GET_NEAREST_CITY_RESPONSE { 
    Distance: number | null
    ID: string
    Name: string
    State: string
    County: string
    Population: number
    Latitude: number
    Longitude: number
}

export const GetNearestCity = ({ Coordinates, Radius }: GET_NEAREST_CITY_OPTIONS): GET_NEAREST_CITY_RESPONSE | null => {
    using _ = new DebugTimer(`ManageTrackingNode`);
    
    const { Latitude, Longitude } = Coordinates
    const cScaleLatMildes = Radius / 69.0;
    const cScaleLonMoiles = Radius / (69.0 * Math.cos(Latitude * (Math.PI / 180)));

    const cQuery = ExecuteQuery({
        Query: `SELECT * FROM Population WHERE Latitude BETWEEN ? AND ? AND Longitude BETWEEN ? AND ? AND Population > 0 ORDER BY ((Latitude - ?) * (Latitude - ?) + (Longitude - ?) * (Longitude - ?)) ASC LIMIT 1`,
        Parameters: [
            Latitude - (cScaleLatMildes), Latitude + (cScaleLatMildes),
            Longitude - (cScaleLonMoiles), Longitude + (cScaleLonMoiles),
            Latitude, Latitude, Longitude, Longitude
        ]
    })

    const cDistanceFrom = GetDistanceFrom({
        CoordinatesA: { Latitude, Longitude },
        CoordinatesB: { Latitude: cQuery?.[0]?.Latitude ?? 0, Longitude: cQuery?.[0]?.Longitude ?? 0 },
        Units: 'miles'
    })

    return { 
        Distance: cDistanceFrom ?? null,
        ...cQuery?.[0] ?? null
    }
}