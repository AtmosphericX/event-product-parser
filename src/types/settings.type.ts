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

import type { TYPE_TASK } from "types/task-settings.type"

type TYPE_TIMEZONES = string | "CST" | "CDT" | "MDT" | "MST" | "EST" | "EDT" | "HST" | "HDT" | "PDT" | "UTC"

export type TYPE_SETTINGS = {
    Timezone: TYPE_TIMEZONES
    Database: string
    DeveloperSettings: {
        ConsoleMessages: boolean
        DisableEvents: boolean
        DebugSettings: {
            DebugConsole: boolean
            DebugMessages: boolean
            DebugWorkerThreads: boolean
            DebugFilter: string[]
            DebugArguments: boolean
            DebugMinimumTime: number
        }
    }
    WeatherWireService: boolean
    WeatherWireServiceSettings: {
        EnableCAP: boolean
        Credentials: { 
            Username: string | null
            Password: string | null
            Nickname: string | null
        }
        CacheControl: {
            Enabled: boolean
            MaxStanzas: number
            MaxStartupStanzas: number
        }
        ReconnectionPeriod: number
    }
    Integrations: {
        Broadcastify: {
            Attachments: boolean
            FilteredTags: string[]
            Download: string
        }
        GIS: {
            ConusDownload: string
            PopulationDownload: string
        },
        NTFY: {
            Enabled: boolean
            DefaultServer: string
            MediaDirectories: { 
                Audio: string | null
                Products: string | null
                GeoJSON: string | null
                Graphics: string | null
            }
            Credentials: {
                Username: string | null
                Password: string | null
            }
        }
    }
    Tasks: TYPE_TASK[]
    GlobalSettings: { 
        ProductGeometryParsing: boolean
        GeometryShapefileFallback: boolean
        CityPopulationAttachments: boolean
        Nodes: { 
            AlertNodeTTL: number
            DefinedNodes: {
                Name: string
                MaxDistance?: number
                Coordinates: {
                    Latitude: number
                    Longitude: number
                }
            }[]
        }
        AlertFiltering: {
            ListeningProducts: string[]
            ListeningOffice: string[]
            ListeningUGC: string[]
            ListeningStates: string[]
            IgnoredOffice: string[]
            IgnoredStates: string[]
            IgnoredUGC: string[]
            TestProducts: boolean
            ExpiredProducts: boolean
            Nodes: boolean
        }
        StanzaFiltering: {
            ListeningLegacyAWIPS: string[]
            ListeningLegacyProducts: string[]
            IgnoredLegacyAWIPS: string[]
            IgnoredLegacyProducts: string[]
        }
        Themes: { Event: string; RGB: string }[]
        Generation: {
            FileTTL: number
            Graphics: string
            GeoJSON: string
            Audio: string
            Products: string
            GraphicGeneration: {
                Logo: string | null
                MaxWidth: number
                MaxHeight: number
            }
            AudioGeneration: {
                SampleRate: number
                Toneout: string | null
            }
        }
    }
}