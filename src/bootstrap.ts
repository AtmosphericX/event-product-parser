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

import type { TYPE_SETTINGS } from "types/settings.type"
import type { TYPE_CACHE } from "types/cache.type"
import type { TYPE_NODE } from "types/tracking-node.type"
import type { TYPE_EVENT } from "types/product.type"
import { ENUM_THEMES } from "@enum-post-processing/themes.enum"

import { client } from "@xmpp/client"
import { Database } from "better-sqlite3"
import { EventEmitter } from "node:events"
import { join } from "node:path"
import { Piscina } from "piscina"

export const Bootstrap = {
    Version: `b3.1-0408-b`,
    ServiceReady: false,
    ServiceMigration: true,
    Listener: new EventEmitter(),
    Scheduler: null as unknown,
    Session: null as ReturnType<typeof client> | null,
    Database: null as Database | null,
    Workers: {
        IngestStanzaWorker: null as unknown as Piscina,
        IngestCachedStanzaWorker: null as unknown as Piscina,
        NodeTrackingWorker: null as unknown as Piscina
    },
    Colors: {
        Red: `\x1b[31m`, Green: `\x1b[32m`, Yellow: `\x1b[33m`,
        Blue: `\x1b[34m`, Magenta: `\x1b[35m`, Cyan: `\x1b[36m`,
        White: `\x1b[37m`, Reset: `\x1b[0m`, Bold: `\x1b[1m`, Dim: `\x1b[2m`, Underline: `\x1b[4m`,
    },
    CacheControl: {
        Limits: {} as Record<string, number[]>,
        Session: {
            Connected: false as boolean,
            HaultConnection: false as boolean,
            LastStanzaReported: Date.now() as number,
            Reconnecting: false as boolean,
            ReconnectAttempts: 0 as number,
        },
        Manager: {
            Nodes: {type: `FeatureCollection`, features: [] as TYPE_NODE[]},
            StanzaProductsCache: [] as TYPE_EVENT[],
            ProductCache: [] as TYPE_CACHE[]
        }
    },
    Settings: {
        Timezone: `UTC`,
        Database: join(process.cwd(), `database/event-product-parser.db`),
        DeveloperSettings: {
            ConsoleMessages: true,
            DisableEvents: false,
            DebugSettings: {
                DebugConsole: false,
                DebugMessages: false,
                DebugWorkerThreads: false,
                DebugFilter: [],
                DebugArguments: false,
                DebugMinimumTime: 10.0,
            },
        },
        WeatherWireService: false,
        WeatherWireServiceSettings: {
            EnableCAP: false,
            Credentials: {
                Username: null,
                Password: null,
                Nickname: null,
            },
            CacheControl: {
                Enabled: false,
                MaxStanzas: 5000,
                MaxStartupStanzas: 125,
            },
            ReconnectionPeriod: 60,
        },
        Integrations: {
            Broadcastify: {
                Attachments: true,
                FilteredTags: [`Ham`, `Air`, `Fire`, `Public Safety`, `Weather`, `EMS`, `Police`, `Rail`],
                Download: `https://scriptkitty.cafe/files/atmosx/dict/broadcastify.json`,
            },
            GIS: {
                ConusDownload: `https://scriptkitty.cafe/files/atmosx/dict/counties.json`,
                PopulationDownload: `https://scriptkitty.cafe/files/atmosx/dict/cities.json`
            },
            NTFY: {
                Enabled: false,
                DefaultServer: `https://ntfy.sh`,
                MediaDirectories: {
                    Audio: null,
                    Products: null,
                    GeoJSON: null,
                    Graphics: null,
                },
                Credentials: {
                    Username: null,
                    Password: null
                }
            }
        },
        Tasks: [],
        GlobalSettings: {
            ProductGeometryParsing: true,
            GeometryShapefileFallback: true,
            CityPopulationAttachments: true,
            Nodes: {
                AlertNodeTTL: 60,
                DefinedNodes: [],
            },
            AlertFiltering: {
                ListeningProducts: [],
                ListeningOffice: [],
                ListeningUGC: [],
                ListeningStates: [],
                IgnoredOffice: [],
                IgnoredStates: [],
                IgnoredUGC: [],
                TestProducts: false,
                ExpiredProducts: false,
                Nodes: false
            },
            StanzaFiltering: {
                ListeningLegacyAWIPS: [],
                ListeningLegacyProducts: [],
                IgnoredLegacyAWIPS: [`TSUSPN`, `TSUSPA`, `TSUSP1`, `TIBSPN`, `TIBSPA`, `TIBSP1`],
                IgnoredLegacyProducts: []
            },
            Themes: ENUM_THEMES,
            Generation: {
                FileTTL: 60,
                Graphics: `bucket/graphics`,
                GeoJSON: `bucket/geojson`,
                Audio: `bucket/audio`,
                Products: `bucket/products`,
                GraphicGeneration: {
                    Logo: null,
                    MaxWidth: 1920,
                    MaxHeight: 1080,
                },
                AudioGeneration: {
                    SampleRate: 8000,
                    Toneout: null
                }
            }
        }
    } as TYPE_SETTINGS
}



