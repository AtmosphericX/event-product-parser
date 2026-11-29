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

import { ConstructClassTimer } from "@Components.Utilities/ConstructClassTimer";
import { Parser } from "xml2js"


interface GET_OPTIONS { 
    Message?: string 
}

interface GET_PROPERTY_VALUES_OPTIONS { 
    JSON: Record<string, any> 
}

export class CommonAlertingProtocolParsing { 
    private pMessage: string;
    private ENUM_KEYS = [
        { Keys: ["identifier"], Value: "temp.id" },
        { Keys: ["VTEC"], Value: "temp.vtec" },
        { Keys: ["polygon"], Value: "temp.polygon" },
        { Keys: ["areadesc"], Value: "temp.locations" },
        { Keys: ["UGC"], Value: "properties.geography.zones", Array: true },
        { Keys: ["wmoidentifier"], Value: "properties.geography.wmo" },
        { Keys: ["expires"], Value: "properties.expires" },
        { Keys: ["sent"], Value: "properties.issued" },
        { Keys: ["msgtype", "messagetype"], Value: "properties.status" },
        { Keys: ["description", "instruction"], Value: "properties.description" },
        { Keys: ["event"], Value: "properties.event" },
        { Keys: ["sendername"], Value: "properties.geography.office.name" },
        { Keys: ["tornadodetection", "waterspoutdetection"], Value: "properties.parameters.tornado_indicator" },
        { Keys: ["maxhailsize"], Value: "properties.parameters.hail_size" },
        { Keys: ["maxwindgust"], Value: "properties.parameters.wind_gusts" },
        { Keys: ["windthreat"], Value: "properties.parameters.wind_indicator" },
        { Keys: ["hailthreat"], Value: "properties.parameters.hail_indicator" },
        { Keys: ["thunderstormdamagethreat", "tornadodamagethreat", "snowsquallimpact"], Value: "properties.parameters.damage_indicator" },
        { Keys: ["snowsqualldetection"], Value: "properties.parameters.snow_squall_indicator" },
        { Keys: ["flashflooddetection", "flooddetection"], Value: "properties.parameters.flood_indicator" },
    ]

    public constructor({ Message }: GET_OPTIONS) {
        this.pMessage = Message;
        return this;
    }

    @ConstructClassTimer
    public async GetXML2JSON ({ Message = this.pMessage }: GET_OPTIONS): Promise<unknown> { 
        const cParser =  new Parser({ explicitArray: false, mergeAttrs: false, trim: true });
        const cPromise = await cParser.parseStringPromise(Message);
        return cPromise;
    }

    @ConstructClassTimer
    public GetFilteredMessage({ Message = this.pMessage }: GET_OPTIONS): string {
        const cXMLIndex = Message.indexOf(`<?xml version="1.0"`);
        const cXMLLastIndex = Message.lastIndexOf(`>`);
        const cFilter = Message.substring(cXMLIndex, cXMLLastIndex + 1);
        return cFilter;
    }

    @ConstructClassTimer
    public GetPropertyValues({ JSON }: GET_PROPERTY_VALUES_OPTIONS): Record<string, unknown> {
        const cExtracted: Record<string, any> = {};
        const callFindValue = (lObject: any, lKey: string): unknown[] => {
            if (!lObject || typeof lObject !== 'object') return [];
            const cLowerKey = lKey.toLowerCase();
            const cCurrent = Object.entries(lObject).flatMap(([k, v]) => k.toLowerCase() === cLowerKey ? [v] : (v && (v as any).valueName?.toLowerCase() === cLowerKey && (v as any).value !== undefined) ? [(v as any).value] : []);
            const cChildren = Object.values(lObject).flatMap(v => callFindValue(v, lKey));
            return [...cCurrent, ...cChildren];
        };
        const cMappings = Array.isArray(this.ENUM_KEYS) ? this.ENUM_KEYS : Object.entries(this.ENUM_KEYS).map(([k, v]) => ({ Keys: [k], Value: v, Array: Array.isArray(v) }));
        for (const { Keys, Value, Array: isArr } of cMappings) {
            if (typeof Value !== 'string' || !Value) continue;
            const cFound = Keys.flatMap(k => callFindValue(JSON, k));
            const cValues: unknown[] = [];
            const flattenValues = (value: unknown) => {
                if (isArr && Array.isArray(value)) {
                    value.forEach(flattenValues);
                } else {
                    cValues.push(value);
                }
            };
            cFound.forEach(flattenValues);
            const cUnique = [...new Set(cValues)];
            if (!cUnique.length) continue;
            const cValue = isArr ? cUnique : cUnique[0];
            const cParts = Value.split('.').filter(Boolean);
            let lCurrent = cExtracted;
            cParts.slice(0, -1).forEach((p: any) => lCurrent = (lCurrent[p] && typeof lCurrent[p] === 'object' && !Array.isArray(lCurrent[p])) ? lCurrent[p] : (lCurrent[p] = {}));
            const last = cParts[cParts.length - 1];
            if (last) {
                if (lCurrent[last] === undefined || !isArr) {
                    lCurrent[last] = cValue;
                } else {
                    lCurrent[last] = [...(Array.isArray(lCurrent[last]) ? lCurrent[last] : [lCurrent[last]]), ...cValue as unknown[]];
                }
            }
        }
        return cExtracted;
    }

    @ConstructClassTimer
    public GetPolygonGeojson({ Polygon }: { Polygon: string }): { type: string, coordinates: number[][][] } | null {
        if (!Polygon) return null;
        const cCoordinates = Polygon.split(' ')
            .map(lCoordinates => lCoordinates.split(',').map(Number).reverse())
            .filter(lCoordinates => lCoordinates.length === 2 && !lCoordinates.some(isNaN));
        if (cCoordinates.length < 3) return null;
        return {
            type: "Polygon",
            coordinates: [cCoordinates]
        };
    }
}