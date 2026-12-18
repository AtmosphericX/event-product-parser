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

import { Bootstrap } from "@bootstrap"
import { Logger } from "@utilities/logger"
import { ExecuteQuery } from "@database/execute-query"
import { BuildShapefilesTable } from "@database-building/build-shapefile-table"
import { BuildPopulationTable } from "@database-building/build-population-table"
import { BuildConusTable } from "@database-building/build-conus-table"
import { BuildBroadcastifyTable } from "@database-building/build-broadcastify-table"
import { DebugTimer } from "@classes/debug-timer"

type TYPE_DATABASE_CREATE = { name: string }[];

export const CreatePopulatedDatabase = async (): Promise<void> => {
    using _ = new DebugTimer(`CreatePopulatedDatabase`);
    
    const [stanzas, shapefiles, conus, population, active, feeds] = await Promise.all([
        await ExecuteQuery({ Query: `SELECT name FROM sqlite_master WHERE type='table' AND name='Stanzas';` }) as TYPE_DATABASE_CREATE,
        await ExecuteQuery({ Query: `SELECT name FROM sqlite_master WHERE type='table' AND name='Shapefiles';` }) as TYPE_DATABASE_CREATE,
        await ExecuteQuery({ Query: `SELECT name FROM sqlite_master WHERE type='table' AND name='Conus';` }) as TYPE_DATABASE_CREATE,
        await ExecuteQuery({ Query: `SELECT name FROM sqlite_master WHERE type='table' AND name='Population';` }) as TYPE_DATABASE_CREATE,
        await ExecuteQuery({ Query: `SELECT name FROM sqlite_master WHERE type='table' AND name='Active';` }) as TYPE_DATABASE_CREATE,
        await ExecuteQuery({ Query: `SELECT name FROM sqlite_master WHERE type='table' AND name='BroadcastifyFeeds';` }) as TYPE_DATABASE_CREATE,
    ])

    const cTables = [stanzas, shapefiles, conus, population, active, feeds];
    const cMissingTables = cTables.some(table => table.length === 0);

    if (cMissingTables) { 
        Logger({ Message: `The required database tables are missing, the parsing is currently rebuilding them and this may take a few seconds. Please ${Bootstrap.Colors.Red}DO NOT${Bootstrap.Colors.Reset} exit the parser while this is happening.`});
        await Promise.all([
            await ExecuteQuery({ Query: `CREATE TABLE IF NOT EXISTS Stanzas (ID INTEGER PRIMARY KEY AUTOINCREMENT, Product TEXT, Issuance TEXT, Stanza TEXT)` }),
            await ExecuteQuery({ Query: `CREATE TABLE IF NOT EXISTS Shapefiles (ID, Location TEXT, Source TEXT, Geometry TEXT )` }),
            await ExecuteQuery({ Query: `CREATE TABLE IF NOT EXISTS Conus (ID TEXT PRIMARY KEY, Type TEXT NOT NULL, State TEXT, Name TEXT, Geometry TEXT NOT NULL)` }),
            await ExecuteQuery({ Query: `CREATE TABLE IF NOT EXISTS Population (ID TEXT PRIMARY KEY, Name TEXT, State TEXT, County TEXT, Population TEXT, Latitude REAL NOT NULL, Longitude REAL NOT NULL)` }),
            await ExecuteQuery({ Query: `CREATE TABLE IF NOT EXISTS Active (Tracking TEXT PRIMARY KEY, Event TEXT, GeoJSON TEXT, Geometry TEXT, Zones TEXT, Hashes TEXT, Issued TIMESTAMP, Expires TIMESTAMP, Updated TIMESTAMP)` }),
            await ExecuteQuery({ Query: `CREATE TABLE IF NOT EXISTS BroadcastifyFeeds (State TEXT, County TEXT, Feed TEXT, Type TEXT, Link TEXT)` }),
            await ExecuteQuery({ Query: `CREATE INDEX IF NOT EXISTS IDX_ACTIVE_EVENTS_TRACKING ON Active (Tracking)` }),
            await ExecuteQuery({ Query: `CREATE INDEX IF NOT EXISTS IDX_SHAPEFILES_ID ON Shapefiles (ID)` }),
        ])
    }
    
    await Promise.all([
        await BuildShapefilesTable(),
        await BuildPopulationTable(),
        await BuildConusTable(),
        await BuildBroadcastifyTable(),
    ])

    if (cMissingTables) {
        Logger({ Message: `Database building complete. The required tables have been successfully created and populated. You can now continue using the parser.` });
    }
}


