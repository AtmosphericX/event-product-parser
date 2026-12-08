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

import type { TYPE_CITIES } from "types/product-properties.type"
import { ENUM_STRINGS } from "@enums/strings.enum"

import { Bootstrap } from "@bootstrap"
import { ExecuteQuery } from "@database/execute-query"
import { DebugTimer } from "@classes/debug-timer"

interface GET_EVENT_POPULATION_OPTIONS {
    Geometry: GeoJSON.Polygon | GeoJSON.MultiPolygon
}

interface GET_EVENT_POPULATION_RESPONSE {
    population: number,
    towns: TYPE_CITIES[]
}

export const GetEventPopulation = ({ Geometry }: GET_EVENT_POPULATION_OPTIONS): GET_EVENT_POPULATION_RESPONSE => {
    using _ = new DebugTimer(`GetEventPopulation`);
    
    const callPoints = (cCoordinates: unknown): void => {
        if (!Array.isArray(cCoordinates)) return;
        if (typeof cCoordinates[0] === `number` && typeof cCoordinates[1] === `number`) {
            cPoints.push(cCoordinates as number[]);
            return;
        }
        cCoordinates.forEach(callPoints);
    };
    
    const cPoints: number[][] = [];
    let lMinimumLatitude = Infinity;
    let lMaximumLatitude = -Infinity;
    let lMinimumLongitude = Infinity;
    let lMaximumLongitude = -Infinity;
    
    const { CityPopulationAttachments } = Bootstrap.Settings.GlobalSettings;
    const { coordinates } = Geometry;

    if (!CityPopulationAttachments || !Array.isArray(coordinates) || coordinates.length === 0) { 
        return { population: 0, towns: [] };
    }

    callPoints(Geometry.coordinates);

    for (const [cLongitude, cLatitude] of cPoints) {
        lMinimumLongitude = Math.min(lMinimumLongitude, cLongitude);
        lMaximumLongitude = Math.max(lMaximumLongitude, cLongitude);
        lMinimumLatitude = Math.min(lMinimumLatitude, cLatitude);
        lMaximumLatitude = Math.max(lMaximumLatitude, cLatitude);
    }

    const cQuery = ExecuteQuery({
        Query: ENUM_STRINGS.DB_STRINGS.QUERIES.NEAREST_CITY_LOOKUP_2,
        Parameters: [
            lMinimumLatitude, lMaximumLatitude,
            lMinimumLongitude, lMaximumLongitude
        ]
    })

    const cPopulation = cQuery.reduce((lAcc: number, lRow: { population: string }) => {
        const cCensus = Number(lRow.population);
        return lAcc + (isNaN(cCensus) ? 0 : cCensus);
    }, 0);
    
    const cCities = cQuery.map((lRow: { name: string; state: string; county: string; population: string }) => ({
        name: lRow.name,
        state: lRow.state,
        county: lRow.county,
        population: lRow.population
    }));

    return { population: cPopulation, towns: cCities };
}
