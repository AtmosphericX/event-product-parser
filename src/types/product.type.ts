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

import type { TYPE_PROPERTIES } from "types/product-properties.type"
import type { TYPE_ATTRIBUTES } from "types/attributes.type"
import type { TYPE_VTEC } from "types/valid-time-event.type"

export type TYPE_EVENT = {
    type?: string
    geometry?: GeoJSON.Polygon | GeoJSON.MultiPolygon | null
    properties: {
        event?: string
        parent?: string
        status?: string
        issued?: string
        expires?: string
        theme?: string
        source?: string
        status_parameters?: {
            issued?: boolean
            updated?: boolean
            expired?: boolean
            test?: boolean
            statement?: boolean
        }
        components?: {
            attributes?: TYPE_ATTRIBUTES
            vtec?: TYPE_VTEC
            ugc?: string
            hvtec?: string
            tracking?: string
            header?: string
            event_hash?: string
        }
        tracking?: {
            nodes?: {
                id?: string | number
                coordinates?: [number, number]
                nearest?: [number, number]
                miles?: number | null
                kilometers?: number | null
                inside?: boolean
                max_distance?: number | null
            }[]
            filtered?: boolean
            updated?: Date
        }
        history?: {
            message?: string
            issuance?: string
            status?: string
        }[]
        attachments?: { name?: string; link?: string }[]
    } & TYPE_PROPERTIES
}