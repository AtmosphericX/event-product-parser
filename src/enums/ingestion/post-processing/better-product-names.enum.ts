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

type TYPE_UPGRADED_EVENTS = {
    Label: string
    Match?: RegExp
    DamageMatch?: string
    SnowSquallMatch?: string
    TornadoMatch?: string
    Default?: boolean
}

export const ENUM_EVENT_TYPES: Record<string, TYPE_UPGRADED_EVENTS[]> = {
    ["Tornado Warning"]: [
        { Label: "Radar Confirmed Tornado Emergency", Match: /SOURCE\.\.\.RADAR\s+CONFIRMED\s+TORNADO\./i, DamageMatch: `CATASTROPHIC` },
        { Label: "Radar Confirmed PDS Tornado Warning", Match: /SOURCE\.\.\.RADAR\s+CONFIRMED\s+TORNADO\./i, DamageMatch: `CONSIDERABLE` },
        { Label: "Radar Confirmed Tornado Warning", Match: /SOURCE\.\.\.RADAR\s+CONFIRMED\s+TORNADO\./i },
        { Label: "Tornado Emergency", DamageMatch: `CATASTROPHIC`, TornadoMatch: `OBSERVED` },
        { Label: "PDS Tornado Warning", DamageMatch: `CONSIDERABLE`, TornadoMatch: `OBSERVED` },
        { Label: "Confirmed Tornado Warning", TornadoMatch: `OBSERVED` },
        { Label: "Radar Indicated Tornado Warning", Default: true}
    ],
    ['Severe Thunderstorm Warning']: [
        { Label: "Tornadic EDS Severe Thunderstorm Warning", Match: /EXTREMELY\s+DANGEROUS\s+SITUATION/i, TornadoMatch: `POSSIBLE` },
        { Label: "Tornadic Destructive Severe Thunderstorm Warning", DamageMatch: `DESTRUCTIVE`, TornadoMatch: `POSSIBLE` },
        { Label: "Tornadic Considerable Severe Thunderstorm Warning", DamageMatch: `CONSIDERABLE`, TornadoMatch: `POSSIBLE` },
        { Label: "EDS Severe Thunderstorm Warning", Match: /EXTREMELY\s+DANGEROUS\s+SITUATION/i },
        { Label: "Destructive Severe Thunderstorm Warning", DamageMatch: `DESTRUCTIVE` },  
        { Label: "Considerable Severe Thunderstorm Warning", DamageMatch: `CONSIDERABLE` },
        { Label: "Tornadic Severe Thunderstorm Warning", TornadoMatch: `POSSIBLE` }
    ],
    ['Flash Flood Warning']: [
        { Label: "Flash Flood Emergency", Match: /FLASH\s+FLOOD\s+EMERGENCY/i },
        { Label: "Considerable Flash Flood Warning", DamageMatch: `CONSIDERABLE` }
    ],
    ['Snow Squall Warning']: [
        { Label: "Significant Observed Snow Squall Warning", DamageMatch: `SIGNIFICANT`, SnowSquallMatch: `OBSERVED` },
        { Label: "Significant Radar Indicated Snow Squall Warning", DamageMatch: `SIGNIFICANT`, SnowSquallMatch: `RADAR INDICATED` },
    ],
    ['Special Marine Warning']: [
        { Label: "Waterspout Confirmed Special Marine Warning", TornadoMatch: `OBSERVED` },
        { Label: "Waterspout Possible Special Marine Warning", TornadoMatch: `POSSIBLE` }
    ],
    ['Blizzard Warning']: [
        { Label: "PDS Blizzard Warning", Match: /PARTICULARLY\s+DANGEROUS\s+SITUATION/i }
    ],
    ['Ice Storm Warning']: [
        { Label: "PDS Ice Storm Warning", Match: /PARTICULARLY\s+DANGEROUS\s+SITUATION/i }
    ],
    ['Fire Weather Warning']: [
        { Label: "PDS Fire Weather Warning", Match: /PARTICULARLY\s+DANGEROUS\s+SITUATION/i }
    ],
    ['Special Weather Statement']: [
        { Label: "Convective Special Weather Statement", Match: /STRONG\s+THUNDERSTORM/i }
    ],
    ['Severe Thunderstorm Watch']: [
        { Label: "PDS Severe Thunderstorm Watch", Match: /PARTICULARLY\s+DANGEROUS\s+SITUATION/i }
    ],
    ['Tornado Watch']: [
        { Label: "PDS Tornado Watch", Match: /PARTICULARLY\s+DANGEROUS\s+SITUATION/i }
    ],
}