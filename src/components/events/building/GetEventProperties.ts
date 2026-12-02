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

import { TYPE_ATTRIBUTES } from "Types.Stanza/StanzaAttributes"
import { TYPE_PROPERTIES } from "Types.Event/Properties"
import { TYPE_CAP_PRODUCT_PROPERTIES } from "Types.Components/CapProductProperties"
import { TYPE_UGC } from "Types.Components/UniversalGeographicCode"
import { TYPE_VTEC } from "Types.Components/ValidTimeEventCode"
import { TYPE_HVTEC } from "Types.Components/HyrdrolicValidTimeEventCode"
import { ENUM_FORECAST_OFFICES } from "@Enums.Properties/Offices"
import { ENUM_REGULAR_EXPRESSIONS } from "@Enums/RegularExpressions"
import { TextProductParsing } from "@Components.Events.Parsing/TextProduct"
import { GeographicalCodeParsing } from "@Components.Events.Parsing/GeographicalCode"
import { CommonAlertingProtocolParsing } from "@Components.Events.Parsing/CommonAlertingProtocol"
import { GetEventTags } from "@Components.Events.Building/GetEventTags"
import { GetStormMotion } from "@Components.Events.Building/GetStormMotion"
import { GetEventOffice } from "@Components.Events.Building/GetEventOffice"
import { GetBase64 } from "@Components.Utilities/GetBase64"

interface GET_EVENT_PROPERTIES_OPTIONS {
    Message: string
    Attributes?: TYPE_ATTRIBUTES
    VTEC?: TYPE_VTEC
    HVTEC?: TYPE_HVTEC
    UGC?: TYPE_UGC
    CapPropertyValues?: TYPE_CAP_PRODUCT_PROPERTIES
}
    
export const GetEventProperties = ({ Message, Attributes, VTEC, HVTEC, UGC, CapPropertyValues }: GET_EVENT_PROPERTIES_OPTIONS): TYPE_PROPERTIES => {
    const cTextProductParsing = new TextProductParsing({ Message });
    const cGeoParser = new GeographicalCodeParsing({ Message });
    const cCapParser = new CommonAlertingProtocolParsing({});

    const { temp, properties } = CapPropertyValues ?? {};
    const { polygon } = temp ?? {};
    const { geography, parameters } = properties ?? {};
    const { zones, wmo } = geography ?? {};
    const { hail_size, wind_gusts, damage_indicator, snow_squall_indicator, 
            tornado_indicator, flood_indicator, wind_indicator, hail_indicator } = parameters ?? {};

    const cPolygons = polygon ? cCapParser.GetPolygonGeojson({ Polygon: polygon })?.coordinates : cTextProductParsing.GetPolygon({});
    const cOffice = CapPropertyValues ? GetEventOffice({ WMO: wmo, VTEC: VTEC }).office : VTEC?.Office ?? Attributes?.cccc ?? null;

    const cProperties: TYPE_PROPERTIES = { 
        ...cGeoParser.GetLocationMetadata({ Zones: zones ?? UGC?.Zones ?? [], UGC }),
        description: cTextProductParsing.GetDescription({}),
        geography: {
            office: {
                abbreviation: cOffice,
                name: ENUM_FORECAST_OFFICES[cOffice] ?? null
            },
            wmo: wmo ?? Message.match(ENUM_REGULAR_EXPRESSIONS.OFFICE)?.[0] ?? null,
            zones: zones ?? UGC?.Zones ?? [],
            population: {},
            polygon_hash: cPolygons.length > 0 ? GetBase64({ Input: JSON.stringify(cPolygons), Encoded: true }) : null
        },
        parameters: {
            tags: GetEventTags({ Message }),
            instructions: cTextProductParsing.GetTextReference({ Grep: [`For your protection`, `do not`, `use extreme caution`], Append: `...`, Exclude: [`.`]}) ?? null,
            source: cTextProductParsing.GetTextReference({ Grep: [`SOURCE...`], Exclude: [`.`]}) ?? null,
            hazards: cTextProductParsing.GetTextReference({ Grep: [`HAZARD...`], Exclude: [`.`]}) ?? null,
            impacts: cTextProductParsing.GetTextReference({ Grep: [`IMPACTS...`], Exclude: [`.`]}) ?? null,
            hail_size: hail_size ?? cTextProductParsing.GetTextReference({ Grep: [`MAX HAIL SIZE...`, `HAIL...`], Exclude: [`in`]}) ?? null,
            wind_gusts: wind_gusts ?? cTextProductParsing.GetTextReference({ Grep: [`MAX WIND GUST...`, `WIND...`], Exclude: [`mph`]}) ?? null,
            damage_indicator: damage_indicator ?? snow_squall_indicator ?? cTextProductParsing.GetTextReference({ Grep: [`DAMAGE THREAT...`, `SNOW SQUALL IMPACT...`], Exclude: []}) ?? null,
            snow_squall_indicator: snow_squall_indicator ?? cTextProductParsing.GetTextReference({ Grep: [`SNOW SQUALL...`], Exclude: []}) ?? null,
            tornado_indicator: tornado_indicator ?? cTextProductParsing.GetTextReference({ Grep: [`TORNADO...`, `WATERSPOUT...`], Exclude: []}) ?? null,
            flood_indicator: flood_indicator ?? cTextProductParsing.GetTextReference({ Grep: [`FLASH FLOOD...`], Exclude: []}) ?? null,
            flood_rate: cTextProductParsing.GetTextReference({ Grep: [`EXPECTED RAINFALL RATE...`], Exclude: []}) ?? null,
            wind_indicator: wind_indicator ?? cTextProductParsing.GetTextReference({ Grep: [`WIND THREAT...`], Exclude: []}) ?? null,
            hail_indicator: hail_indicator ?? cTextProductParsing.GetTextReference({ Grep: [`HAIL THREAT...`], Exclude: []}) ?? null,
            storm_motion: GetStormMotion({ Message }) ?? null,
        },
        flood_parameters: {
            severity: HVTEC?.Severity ?? null,
            cause: HVTEC?.Cause ?? null,
            record: HVTEC?.Record ?? null,
        },
        discussion_parameters: {
            number: cTextProductParsing.GetTextReference({ Grep: [`Mesoscale Discussion `], Exclude: [`Mesoscale Discussion`, `Number`, `...`]})?.toString()?.padStart(4, "0") ?? null,
            issuance: cTextProductParsing.GetTextReference({ Grep: [`Probability of Watch Issuance...`], Exclude: [`percent`]}) ?? null,
            concerning: cTextProductParsing.GetTextReference({ Grep: [`Concerning...`], Exclude: []}) ?? null,
            max_tornado: cTextProductParsing.GetTextReference({ Grep: [`MOST PROBABLE PEAK TORNADO INTENSITY...`], Exclude: []}) ?? null,
            max_hail: cTextProductParsing.GetTextReference({ Grep: [`MOST PROBABLE PEAK HAIL SIZE...`], Exclude: []}) ?? null,
            max_gust: cTextProductParsing.GetTextReference({ Grep: [`MOST PROBABLE PEAK WIND GUST...`], Exclude: []}) ?? null,
        },
        earthquake_parameters: {
            magnitude: cTextProductParsing.GetTextReference({ Grep: [`* Magnitude      `, `* MAGNITUDE      `], Exclude: []}) ?? null,
            depth: cTextProductParsing.GetTextReference({ Grep: [`* Depth          `, `* DEPTH          `], Exclude: []}) ?? null,
            coordinates: cTextProductParsing.GetTextReference({ Grep: [`* Coordinates    `, `* COORDINATES    `], Exclude: []}) ?? null,
            location: cTextProductParsing.GetTextReference({ Grep: [`* Location       `, `* LOCATION       `], Exclude: []}) ?? null,
            time: cTextProductParsing.GetTextReference({ Grep: [`* Origin Time    `, `* ORIGIN TIME    `], Exclude: []}) ?? null,
        },
        watch_parameters: {
            number: VTEC?.Watch?.Status ? cTextProductParsing.GetTextReference({ Grep: [`ITIES FOR`, `UPDATE FOR`, `Watch Number `], Exclude: [`%`, `<`, `:`]})?.replace(/(WT|WS|)/g, '')?.toString()?.padStart(4, "0") ?? VTEC?.Tracking?.slice(-4)?.toString()?.padStart(4, "0") ?? null : null,
            type: Message.includes(`TORNADO WATCH`) ? `TORNADO` : Message.includes(`SEVERE THUNDERSTORM WATCH`) ? `SEVERE THUNDERSTORM` : null,
            tornado_probability: cTextProductParsing.GetTextReference({ Grep: [`PROB OF 2 OR MORE TORNADOES`], Exclude: [`%`, `<`, `:`]}) ?? null,
            strong_tornado_probability: cTextProductParsing.GetTextReference({ Grep: [`PROB OF 1 OR MORE STRONG /EF2-EF5/ TORNADOES`], Exclude: [`%`, `<`, `:`]}) ?? null,
            severe_wind_probability: cTextProductParsing.GetTextReference({ Grep: [`PROB OF 10 OR MORE SEVERE WIND EVENTS`], Exclude: [`%`, `<`, `:`]}) ?? null,
            severe_hail_probability: cTextProductParsing.GetTextReference({ Grep: [`PROB OF 10 OR MORE SEVERE HAIL EVENTS`], Exclude: [`%`, `<`, `:`]}) ?? null,
            hail_2in_probability: cTextProductParsing.GetTextReference({ Grep: [`PROB OF 1 OR MORE HAIL EVENTS >= 2 INCHES`], Exclude: [`%`, `<`, `:`]}) ?? null,
            combined_hail_wind_probability: cTextProductParsing.GetTextReference({ Grep: [`PROB OF 6 OR MORE COMBINED SEVERE HAIL/WIND EVENTS`], Exclude: [`%`, `<`, `:`]}) ?? null,
            max_hail_inches: cTextProductParsing.GetTextReference({ Grep: [`MAX HAIL /INCHES/`], Exclude: [`%`, `<`, `:`]}) ?? null,
            max_wind_surface: cTextProductParsing.GetTextReference({ Grep: [`MAX WIND GUSTS SURFACE /KNOTS/`], Exclude: [`%`, `<`, `:`]}) ?? null,
            max_tops_x100feet: cTextProductParsing.GetTextReference({ Grep: [`MAX TOPS /X 100 FEET/`], Exclude: [`%`, `<`, `:`]}) ?? null,
            pds: cTextProductParsing.GetTextReference({ Grep: [`PARTICULARLY DANGEROUS SITUATION`], Exclude: [`%`, `<`, `:`]}) === `YES` ? true : null,
        }
    }

    if (isNaN(Number(cProperties.watch_parameters?.number))) {
        cProperties.watch_parameters.number = null;
    }

    return cProperties;
}