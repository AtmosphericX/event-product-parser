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

import { ENUM_STATES_FULL_NAMES } from "@enum-maps/us-states.enum"

import { Bootstrap } from "@bootstrap"
import { ExecuteQuery } from "@database/execute-query"
import { Logger } from "@utilities/logger"
import { CreateFetchRequest } from "@utilities/create-fetch-request"
import { DebugTimer } from "@classes/debug-timer"

type TYPE_COUNT_RESULT = { count: number };
type TYPE_CITY_ROW = {
    id: string
    name: string
    state: string
    county: string
    population: number | string
    lat: number | string
    lon: number | string
}

export const BuildPopulationTable = async (): Promise<void> => {
    using _ = new DebugTimer(`BuildPopulationTable`);

    const { Database, Settings } = Bootstrap;
    const { GIS } = Settings.Integrations;
    const { count } = ExecuteQuery({ Query: `SELECT COUNT(*) AS count FROM Population` })[0] as TYPE_COUNT_RESULT;
    
    if (count == 0) { 
        const cResponse = await CreateFetchRequest({
            Destination: GIS.PopulationDownload,
            Timeout: 5e3,
        });

        if (cResponse.ErrorOccured) {
            return Logger({ Type: `ERROR`, Message: `HTTP request failed for population download (Status: ${cResponse.StatusCode})` })
        }

        const cCityRows: TYPE_CITY_ROW[] = [];
        const cDatabase = JSON.parse(cResponse.Body);
        const cStateCodes: Record<string, string> = Object.fromEntries(
            Object.entries(ENUM_STATES_FULL_NAMES).map(([code, name]) => [name, code])
        );
        

        Logger({ Message: `Building 'population' database table with ${String(cDatabase.length)} cities.` })

        for (const cCity of cDatabase) { 
            if (cCity.country != `US`) continue;
            cCityRows.push({
                id: cCity.id,
                name: cCity.name,
                state: cStateCodes[cCity.admin1] ?? null,
                county: cCity.admin2,
                population: cCity.pop ?? null,
                lat: cCity.lat,
                lon: cCity.lon
            })
        }
        const callTransaction = Database.transaction((cEntries: TYPE_CITY_ROW[]) => {
            for (const cEntry of cEntries) {
                ExecuteQuery({
                    Query: `INSERT INTO Population (ID, Name, State, County, Population, Latitude, Longitude) VALUES (?, ?, ?, ?, ?, ?, ?)`,
                    Parameters: [cEntry.id, cEntry.name, cEntry.state, cEntry.county, cEntry.population, cEntry.lat, cEntry.lon]
                })
            }
        })
        callTransaction(cCityRows);
    }  
}

