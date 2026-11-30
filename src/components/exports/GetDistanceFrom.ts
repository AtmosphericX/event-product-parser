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

import { ENUM_STRINGS } from "@Enums/Strings"
import { Bootstrap } from "@Bootstrap"
import { SetLog } from "@Components.Utilities/SetLog"
import { ExecuteQuery } from "@Components.Database/ExecuteQuery"

interface GET_DISTANCE_FROM_OPTIONS {
    CoordinatesA: {
        Latitude: number
        Longitude: number
    }
    CoordinatesB: {
        Latitude: number
        Longitude: number
    }
    Units?: 'miles' | 'kilometers'
}




export const GetDistanceFrom = ({ CoordinatesA, CoordinatesB, Units }: GET_DISTANCE_FROM_OPTIONS): number | null => {
    const { Latitude: LatA, Longitude: LonA } = CoordinatesA
    const { Latitude: LatB, Longitude: LonB } = CoordinatesB
    const cRadius = Units === 'kilometers' ? 6371 : 3958.8;
    const cLatDiff = (LatB - LatA) * (Math.PI / 180);
    const cLonDiff = (LonB - LonA) * (Math.PI / 180);
    const cHaversineFormula = Math.sin(cLatDiff / 2) * Math.sin(cLatDiff / 2) +
        Math.cos(LatA * (Math.PI / 180)) * Math.cos(LatB * (Math.PI / 180)) *
        Math.sin(cLonDiff / 2) * Math.sin(cLonDiff / 2);
    const cAngle = 2 * Math.atan2(Math.sqrt(cHaversineFormula), Math.sqrt(1 - cHaversineFormula));
    const cCalculedDistance = cRadius * cAngle;
    return cCalculedDistance;
}