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

type TYPE_CAP_KEYS = {
    Keys: string[]
    Path: string
    Array?: boolean
}

export const ENUM_CAP_KEYS: TYPE_CAP_KEYS[] = [
    { Keys: ["identifier"], Path: "temp.id" },
    { Keys: ["VTEC"], Path: "temp.vtec" },
    { Keys: ["polygon"], Path: "temp.polygon" },
    { Keys: ["areadesc"], Path: "temp.locations" },
    { Keys: ["UGC"], Path: "properties.geography.zones", Array: true },
    { Keys: ["wmoidentifier"], Path: "properties.geography.wmo" },
    { Keys: ["expires"], Path: "properties.expires" },
    { Keys: ["sent"], Path: "properties.issued" },
    { Keys: ["msgtype", "messagetype"], Path: "properties.status" },
    { Keys: ["description", "instruction"], Path: "properties.description" },
    { Keys: ["event"], Path: "properties.event" },
    { Keys: ["sendername"], Path: "properties.geography.office.name" },
    { Keys: ["tornadodetection", "waterspoutdetection"], Path: "properties.parameters.tornado_indicator" },
    { Keys: ["maxhailsize"], Path: "properties.parameters.hail_size" },
    { Keys: ["maxwindgust"], Path: "properties.parameters.wind_gusts" },
    { Keys: ["windthreat"], Path: "properties.parameters.wind_indicator" },
    { Keys: ["hailthreat"], Path: "properties.parameters.hail_indicator" },
    { Keys: ["thunderstormdamagethreat", "tornadodamagethreat", "snowsquallimpact"], Path: "properties.parameters.damage_indicator" },
    { Keys: ["snowsqualldetection"], Path: "properties.parameters.snow_squall_indicator" },
    { Keys: ["flashflooddetection", "flooddetection"], Path: "properties.parameters.flood_indicator" }
]