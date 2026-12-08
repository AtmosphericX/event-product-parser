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

type TYPE_STRINGS = {
    DEFAULT_PREFIX: string
    DEBUG_PREFIX: string
    ERROR_PREFIX: string
    PRODUCT_TYPES: {
        API: string
        CAP: string
        TEXT: string
        UGC: string
        VTEC: string
    }
    API: {
        NWS_EVENTS: string
        ARCHIVED_PRODUCTS: string
    }
    CALLBACKS: {
        SETTINGS_INVALID_KEY: string
        HTTP_REQUEST_FAILED: string
        TRACKING_NODE_DELETED: string
        TRACKING_NODE_UPDATED: string
        TRACKING_NODE_ADDED: string
        CACHE_STARTING: string
        CACHE_COMPLETE: string
    }
    TASKS: {
        NFTY_NOT_ENABLED: string
        NTFY_FAILED: string
        WEBHOOK_FAILED: string
        AUDIO_GENERATION_NOT_SUPPORTED: string
        AUDIO_GENERATION_TONEOUT_NOT_SUPPORTED: string
    }
    DATABASE: {
        CREATED: string
        CONNECTED: string
        NOT_INITIALIZED: string
        QUERY_FAILED: string
        BUILDING: string
        BUILD_COMPLETE: string
        SHAPEFILE_BUILD: string
        POPULATION_BUILD: string
        CONUS_BUILD: string
        BROADCASTIFY_BUILD: string
    }
    SERVICE: {
        ERROR_OCCURED: string
        ALREADY_STARTED: string
        RECONNECTING: string
        DISCONNECTED: string
        CONNECTED: string
        OCCUPANT: string
        RECONNECT_INTERVAL_SMALL: string
        NOT_STARTED: string
        FALLBACK: string
        HTTP_NWS_API_FAILED: string
    }
    DB_STRINGS?: {
        CREATE: {
            STANZA: string
            SHAPEFILE: string
            CONUS: string
            POPULATION: string
            BROADCASTIFY: string
            ACTIVE: string
            ACTIVE_INDEX: string
            SHAPEFILE_INDEX: string
        }
        IMPORTS: {
            SHAPEFILE: string
            POPULATION: string
            BROADCASTIFY: string
            CONUS: string
            STANZA: string
            PRODUCT: string
        }
        EXISTS: {
            STANZA: string
            SHAPEFILE: string
            CONUS: string
            POPULATION: string
            ACTIVE: string
            BROADCASTIFY: string
        }
        COUNTS: {
            STANZA: string
            SHAPEFILE: string
            CONUS: string
            POPULATION: string
            ACTIVE: string
            BROADCASTIFY: string
        }
        DELETE: {
            STANZA_ALL: string
            STANZA_OLD: string
        }
        QUERIES: {
            GET_STANZAS: string
            NEAREST_CITY_LOOKUP: string
            NEAREST_CITY_LOOKUP_2: string
            ZONE_LOOKUP: string
            LOCATION_LOOKUP: string
            BROADCASTIFY_LOOKUP: string
            GET_ALL_ACTIVE_EVENTS: string
            LOOKUP_TRACKING_BY_PRODUCT: string
            LOOKUP_TRACKING_BY_HASH: string
        }
    }
}

export const ENUM_STRINGS: TYPE_STRINGS = {
    DEFAULT_PREFIX: `${Bootstrap.Colors.Yellow}@atmosx/event-product-parser-${Bootstrap.Version}${Bootstrap.Colors.Reset}`,
    DEBUG_PREFIX: `${Bootstrap.Colors.Cyan}Debug${Bootstrap.Colors.Reset}`,
    ERROR_PREFIX: `${Bootstrap.Colors.Red}Error${Bootstrap.Colors.Reset}`,
    PRODUCT_TYPES: { 
        API: `National Weather Service API`,
        CAP: `Common Alerting Protocol (1.2)`,
        TEXT: `Text Product`,
        UGC: `Universal Geographic Code Product`,
        VTEC: `Valid Time Event Code Product`
    },
    API: {
        NWS_EVENTS: ``,
        ARCHIVED_PRODUCTS: `https://mesonet.agron.iastate.edu/cgi-bin/afos/retrieve.py?fmt=text&pil=%s&limit=%d` 
    },
    CALLBACKS: {
        SETTINGS_INVALID_KEY: `This configuration '%s' ${Bootstrap.Colors.Red}DOES NOT${Bootstrap.Colors.Reset} exist. Please check the documentation for valid configuration options.`,
        HTTP_REQUEST_FAILED: `HTTP Request Failed`,
        CACHE_STARTING: `Retrieved %d cached stanzas from the database.`,
        CACHE_COMPLETE: `Ingestion of cached stanzas complete.`,
        TRACKING_NODE_DELETED: `Tracking node with the identifier '%s' has been deleted.`,
        TRACKING_NODE_UPDATED: `Tracking node with the identifier '%s' has been updated. (%d)`,
        TRACKING_NODE_ADDED: `Tracking node with the identifier '%s' has been added. (%d)`
    },
    TASKS: {
        NFTY_NOT_ENABLED: `NTFY integration is not enabled, please enable it in the configuration file to use this feature.`,
        NTFY_FAILED: `Failed to send notification to topic %s (%d)`,
        WEBHOOK_FAILED: `Failed to send webhook to %s (%d)`,
        AUDIO_GENERATION_TONEOUT_NOT_SUPPORTED: `Audio generation is not supported for the specified toneout file. Please use a supported file format! See documentation for more information.`,
        AUDIO_GENERATION_NOT_SUPPORTED: `Audio generation is not supported on this platform (%s). Please use a supported platform! See documentation for more information.`
    },
    DATABASE: {
        CREATED: `No database found, creating a new database at the specified path.`,
        CONNECTED: `Initialized database (SQlite3)`,
        NOT_INITIALIZED: `Database not initialized, therefore query cannot be executed. Please initialize \`Manager\` first with start()`,
        QUERY_FAILED: `Database query failed, please check the database schema and ensure that the query is valid.`,
        BUILDING: `The required database tables are missing, the parsing is currently rebuilding them and this may take a few seconds. Please ${Bootstrap.Colors.Red}DO NOT${Bootstrap.Colors.Reset} exit the parser while this is happening.`,
        BUILD_COMPLETE: `Database building complete. The required tables have been successfully created and populated. You can now continue using the parser.`,
        SHAPEFILE_BUILD: `Building 'shapefiles' database table with %s and %d features.`,
        POPULATION_BUILD: `Building 'population' database table with %s cities.`,
        CONUS_BUILD: `Building 'conus' database table with %s states and %d counties.`,
        BROADCASTIFY_BUILD: `Building 'broadcastify' database table with %s counties from %d.`,
    },
    SERVICE: {
        ERROR_OCCURED: `An uncaught exception occured, please report this issue to the development team via GitHub (https://github.com/AtmosphericX/event-product-parser/issues)`,
        ALREADY_STARTED: `The service has already been started, Please stop the service before attempting to start it again. (See documentation)`,
        CONNECTED: `Successfully connected to NOAA Weather Wire Service Open-Interface as '%s'`,
        DISCONNECTED: `Incorrrect credentials or the server is not reachable for NOAA Weather Wire Service Open-Interface. (Attempts: %d)`,
        OCCUPANT: `Occupant '%s' has %d the room`,
        RECONNECTING: `Attempting to reconnect (Reconnect attempts: %s)`,
        RECONNECT_INTERVAL_SMALL: `The reconnection interval is set to %s seconds, which is below the recommended minimum of 15 seconds. Please increase the reconnection interval to avoid potential issues.`,
        FALLBACK: `The service has failed to connect to the NOAA Weather Wire Service Open-Interface. The parser will now fallback to using the National Weather Service API for the next 15 seconds.`,
        NOT_STARTED: `The service has not been started, Please start the service before attempting to stop it. (See documentation)`,
        HTTP_NWS_API_FAILED: `HTTP request to the National Weather Service API failed with status code %d. Please check your network connection and try again.`
    },
    DB_STRINGS: {
        CREATE: {
            SHAPEFILE: `CREATE TABLE IF NOT EXISTS Shapefiles (ID, Location TEXT, Source TEXT, Geometry TEXT )`,
            CONUS: `CREATE TABLE IF NOT EXISTS Conus (ID TEXT PRIMARY KEY, Type TEXT NOT NULL, State TEXT, Name TEXT, Geometry TEXT NOT NULL)`,
            POPULATION: `CREATE TABLE IF NOT EXISTS Population (ID TEXT PRIMARY KEY, Name TEXT, State TEXT, County TEXT, Population TEXT, Latitude REAL NOT NULL, Longitude REAL NOT NULL)`,
            BROADCASTIFY: `CREATE TABLE IF NOT EXISTS BroadcastifyFeeds (State TEXT, County TEXT, Feed TEXT, Type TEXT, Link TEXT)`,
            STANZA: `CREATE TABLE IF NOT EXISTS Stanzas (ID INTEGER PRIMARY KEY AUTOINCREMENT, Product TEXT, Issuance TEXT, Stanza TEXT)`,
            ACTIVE: `CREATE TABLE IF NOT EXISTS Active (Tracking TEXT PRIMARY KEY, Event TEXT, GeoJSON TEXT, Geometry TEXT, Zones TEXT, Hashes TEXT, Issued TIMESTAMP, Expires TIMESTAMP, Updated TIMESTAMP)`,
            ACTIVE_INDEX: `CREATE INDEX IF NOT EXISTS IDX_ACTIVE_EVENTS_TRACKING ON Active (Tracking)`,
            SHAPEFILE_INDEX: `CREATE INDEX IF NOT EXISTS IDX_SHAPEFILES_ID ON Shapefiles (ID)`
        },
        IMPORTS: {
            SHAPEFILE: `INSERT INTO Shapefiles (ID, Location, Source, Geometry) VALUES (?, ?, ?, ?)`,
            POPULATION: `INSERT INTO Population (ID, Name, State, County, Population, Latitude, Longitude) VALUES (?, ?, ?, ?, ?, ?, ?)`,
            CONUS: `INSERT INTO Conus (ID, Type, State, Name, Geometry) VALUES (?, ?, ?, ?, ?)`,
            BROADCASTIFY: `INSERT INTO BroadcastifyFeeds (State, County, Feed, Type, Link) VALUES (?, ?, ?, ?, ?)`,
            STANZA: `INSERT INTO Stanzas (Product, Issuance, Stanza) VALUES (?, ?, ?)`,
            PRODUCT: `INSERT INTO Active (Tracking, Event, GeoJSON, Geometry, Zones, Hashes, Issued, Expires) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
        },
        EXISTS: {
            STANZA: `SELECT name FROM sqlite_master WHERE type='table' AND name='Stanzas';`,
            SHAPEFILE: `SELECT name FROM sqlite_master WHERE type='table' AND name='Shapefiles';`,
            CONUS: `SELECT name FROM sqlite_master WHERE type='table' AND name='Conus';`,
            POPULATION: `SELECT name FROM sqlite_master WHERE type='table' AND name='Population';`,
            ACTIVE: `SELECT name FROM sqlite_master WHERE type='table' AND name='Active';`,
            BROADCASTIFY: `SELECT name FROM sqlite_master WHERE type='table' AND name='BroadcastifyFeeds';`
        },
        COUNTS: {
            STANZA: `SELECT COUNT(*) AS count FROM Stanzas`,
            SHAPEFILE: `SELECT COUNT(*) AS count FROM Shapefiles`,
            CONUS: `SELECT COUNT(*) AS count FROM Conus`,
            POPULATION: `SELECT COUNT(*) AS count FROM Population`,
            ACTIVE: `SELECT COUNT(*) AS count FROM Active`,
            BROADCASTIFY: `SELECT COUNT(*) AS count FROM BroadcastifyFeeds`,
        },
        DELETE: {
            STANZA_ALL: `DELETE FROM Stanzas`,
            STANZA_OLD: `DELETE FROM stanzas WHERE id IN (SELECT id FROM stanzas ORDER BY Issuance ASC LIMIT ?)`
        },
        QUERIES: {
            GET_STANZAS: `SELECT * FROM Stanzas ORDER BY ID DESC LIMIT ?`,
            NEAREST_CITY_LOOKUP: `SELECT * FROM Population WHERE Latitude BETWEEN ? AND ? AND Longitude BETWEEN ? AND ? AND Population > 0 ORDER BY ((Latitude - ?) * (Latitude - ?) + (Longitude - ?) * (Longitude - ?)) ASC LIMIT 1`,
            NEAREST_CITY_LOOKUP_2: `SELECT * FROM Population WHERE Latitude BETWEEN ? AND ? AND Longitude BETWEEN ? AND ?`,
            ZONE_LOOKUP: `SELECT Geometry FROM Shapefiles WHERE ID IN (%s)`,
            LOCATION_LOOKUP: `SELECT ID, Location FROM Shapefiles WHERE ID IN (%s)`,
            BROADCASTIFY_LOOKUP: `SELECT * FROM BroadcastifyFeeds WHERE State = ? AND County = ?`,
            GET_ALL_ACTIVE_EVENTS: `SELECT * FROM Active`,
            LOOKUP_TRACKING_BY_PRODUCT: `SELECT * FROM Active WHERE Tracking = ?`,
            LOOKUP_TRACKING_BY_HASH: `SELECT * FROM Active WHERE Tracking = ? AND Hashes LIKE ?`
        }
    }
}