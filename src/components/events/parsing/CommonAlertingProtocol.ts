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

import { ENUM_CAP_KEYS } from "@Enums.Properties/CapKeys"
import { ConstructClassTimer } from "@Components.Utilities/ConstructClassTimer";
import { Parser } from "xml2js"

interface GET_OPTIONS { 
    Message?: string 
}

interface GET_PROPERTY_VALUES_OPTIONS { 
    JSON: unknown
}

export class CommonAlertingProtocolParsing { 
    private pMessage: string;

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
        const cExtracted: Record<string, unknown> = {};
        const callFindValue = (lObject: unknown, lKey: string): unknown[] => {
            if (!lObject || typeof lObject !== 'object') return [];
            const cLowerKey = lKey.toLowerCase();
            const cCurrent = Object.entries(lObject).flatMap(([k, v]) => {
                if (k.toLowerCase() === cLowerKey) return [v];
                if (v && typeof v === 'object' && !Array.isArray(v)) {
                    const cValueObject = v as Record<string, unknown>;
                    if (typeof cValueObject.valueName === 'string' && cValueObject.valueName.toLowerCase() === cLowerKey && cValueObject.value !== undefined) {
                        return [cValueObject.value];
                    }
                }
                return [];
            });
            const cChildren = Object.values(lObject).flatMap(v => callFindValue(v, lKey));
            return [...cCurrent, ...cChildren];
        };
        const cMappings = Array.isArray(ENUM_CAP_KEYS) ? ENUM_CAP_KEYS : Object.entries(ENUM_CAP_KEYS).map(([k, v]) => ({ Keys: [k], Path: v, Array: Array.isArray(v) }));
        for (const { Keys, Path, Array: isArr } of cMappings) {
            if (typeof Path !== 'string' || !Path) continue;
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
            const cParts = Path.split('.').filter(Boolean);
            let lCurrent = cExtracted;
            cParts.slice(0, -1).forEach(p => {
                const cExisting = lCurrent[p];
                if (cExisting && typeof cExisting === 'object' && !Array.isArray(cExisting)) {
                    lCurrent = cExisting as Record<string, unknown>;
                } else {
                    const cNested: Record<string, unknown> = {};
                    lCurrent[p] = cNested;
                    lCurrent = cNested;
                }
            });
            const last = cParts[cParts.length - 1];
            if (last) {
                if (lCurrent[last] === undefined || !isArr) {
                    lCurrent[last] = cValue;
                } else {
                    lCurrent[last] = [...(Array.isArray(lCurrent[last]) ? lCurrent[last] : [lCurrent[last]]), ...cUnique];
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