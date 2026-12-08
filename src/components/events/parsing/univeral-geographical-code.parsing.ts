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

import type { TYPE_UGC } from "types/univeral-geographical-code.type"
import { ENUM_STRINGS } from "@enums/strings.enum";
import { ENUM_REGULAR_EXPRESSIONS } from "@enums/regex.enum";

import { Bootstrap } from "@bootstrap";
import { ConstructClassTimer } from "@utilities/construct-class-timer";
import { ExecuteQuery } from "@database/execute-query";
import { GetUnionedPolygon } from "@geometry/get-unioned-polygon";
import { GetSha256 } from "@utilities/get-sha256";
import { deserialize } from 'node:v8';

interface GET_OPTIONS { 
    Message?: string 
}

interface GET_POLYGON_OPTIONS { 
    Zones: string[]
    Union: boolean 
}

interface GET_HEADER_OPTIONS { 
    Header: string 
}

interface GET_ZONES_OPTIONS { 
    Zones: string[] 
}

interface CACHED_ZONE_OPTIONS { 
    Zone: string
    Location: string[] 
}

interface GET_LOCATION_METADATA_OPTIONS {
    Zones: string[],
    UGC?: TYPE_UGC
}

interface GET_LOCATION_METADATA_RESPONSE { 
    locations: string[]
    states: string[]
}

type TYPE_ROW = { ID: string, Location: string, Geometry: string }

export class GeographicalCodeParsing { 
    private message: string;

    public constructor({ Message }: GET_OPTIONS) {
        this.message = Message;
        return this;
    }

    @ConstructClassTimer
    public GetReferences({ Message = this.message }: GET_OPTIONS): TYPE_UGC | null {
        if (!Message) return null;
        const cExpires = this.GetExpiry({ Message });
        const cHeader = this.GetHeader({ Message });
        const cZones = this.GetZones({ Header: cHeader ?? `` });
        const cLocations = this.GetZoneLocations({ Zones: cZones ?? [] });
        if (!cHeader || cZones?.length == 0) return null;
        return {
            Zones: cZones,
            Locations: cLocations,
            Expires: cExpires
        }
    }

    @ConstructClassTimer
    public GetZoneLocations({ Zones }: GET_ZONES_OPTIONS): string[] | null {
        const cUnique = Array.from(new Set(Zones));
        const cDiscoveredZones: string[] = [];
        if (cUnique.length > 0) { 
            const cRows = ExecuteQuery({
                Query: ENUM_STRINGS.DB_STRINGS.QUERIES.LOCATION_LOOKUP.replace(/%s/, cUnique.map(() => `?`).join(`,`)),
                Parameters: cUnique
            }) as TYPE_ROW[];
            cRows.forEach((cRow) => {
                cDiscoveredZones.push(cRow.Location); 
            });
        }
        return Array.from(new Set(cDiscoveredZones));
    }

    @ConstructClassTimer
    public GetZones({ Header }: GET_HEADER_OPTIONS): string[] | null {
        const cZones: string[] = [];
        const [cFirstPart, ...cParts] = Header.split('-');
        let lState = cFirstPart.substring(0, 2);
        let lFormat = cFirstPart.substring(2, 3);
        const cFirstZone = cFirstPart.substring(3);
        const cAddZones = (cStart: string, cEnd?: string): void => {
            const cStartNumber = Number(cStart);
            const cEndNumber = Number(cEnd ?? cStart);
            if (!Number.isInteger(cStartNumber) || !Number.isInteger(cEndNumber)) return;
            for (let i = cStartNumber; i <= cEndNumber; i++) {
                cZones.push(`${lState}${lFormat}${String(i).padStart(3, '0')}`);
            }
        };
        const [cFirstStart, cFirstEnd] = cFirstZone.split('>');
        if (cFirstStart) cAddZones(cFirstStart, cFirstEnd);
        for (const cPart of cParts) {
            const cHasState = /^[A-Z]{2}[A-Z]/.test(cPart);
            const cCleanPart = cHasState ? (lState = cPart.substring(0, 2), lFormat = cPart.substring(2, 3), cPart.substring(3)) : cPart;
            if (cCleanPart.includes('>')) {
                const [cStart, cEnd] = cCleanPart.split('>').map(Number);
                cAddZones(String(cStart), String(cEnd));
            } else {
                const cDigits = cCleanPart.replace(/^\D+/, '');
                cZones.push(cDigits === cCleanPart ? `${lState}${lFormat}${cCleanPart.padStart(3, '0')}` : cPart);
            }
        }
        return Array.from(new Set(cZones));
    }

    @ConstructClassTimer
    public GetHeader({ Message = this.message }: GET_OPTIONS): string | null {
        const cStart = Message.search(ENUM_REGULAR_EXPRESSIONS.UGC_PT1);
        const cSub = Message.substring(cStart);
        const cEnd = cSub.search(ENUM_REGULAR_EXPRESSIONS.UGC_PT2);
        const cFinal = cSub.substring(0, cEnd)
            .replace(/\s+/g, '')
            .slice(0, -1);
        return cFinal ?? null;
    }

    @ConstructClassTimer
    public GetExpiry({ Message = this.message }: GET_OPTIONS): Date | null {
        const cRegex = Message.match(ENUM_REGULAR_EXPRESSIONS.UGC_PT3);
        if (!cRegex) return null;
        const [, cExpiry] = cRegex;
        const cTimestamp = new Date();
        const cDay = Number(cExpiry.slice(0, 2));
        const dHour = Number(cExpiry.slice(2, 4));
        const cMinute = Number(cExpiry.slice(4, 6));
        const cExpires = new Date(Date.UTC(cTimestamp.getUTCFullYear(), cTimestamp.getUTCMonth(), cDay, dHour, cMinute));
        return cExpires;
    }

    @ConstructClassTimer
    public GetPolygon({ Zones, Union }: GET_POLYGON_OPTIONS): GeoJSON.MultiPolygon | GeoJSON.Polygon | null {
        let cPolygons: number[][][][] = [];

        const cUniqueZones = [...new Set(Zones.map(z => z.trim()))].filter(z => z !== 'XX000');
        const cPlaceholders = cUniqueZones.map(() => `?`).join(`,`);
        
        const cQuery = ExecuteQuery({
            Query: ENUM_STRINGS.DB_STRINGS.QUERIES.ZONE_LOOKUP.replace(/%s/, cPlaceholders),
            Parameters: cUniqueZones
        }) as TYPE_ROW[];

        for (const cRow of cQuery) {
            const { Geometry } = cRow;
            const cJSON = deserialize(Buffer.from(Geometry, 'base64')) as GeoJSON.Polygon | GeoJSON.MultiPolygon;
            const { type, coordinates } = cJSON;
            if (type == `Polygon`) { cPolygons.push(coordinates); }
            if (type == `MultiPolygon`) { cPolygons.push(...coordinates); }
        }
        if (cPolygons.length == 0) return null;
        if (Union) { 
            return GetUnionedPolygon({ Polygons: cPolygons });
        } else { 
            return { type: `MultiPolygon`, coordinates: cPolygons };
        }
    }

    @ConstructClassTimer
    public GetPolygon2({ Zones, Union }: GET_POLYGON_OPTIONS): GeoJSON.MultiPolygon | GeoJSON.Polygon | null {
        const cPolygons: number[][][][] = [];
        const cGeometryHashes: Set<string> = new Set();
        const cUnique = [...new Set(Zones.map(z => z.trim()))]
            .filter(z => z === 'XX000' ? false : true);
        const cPlaceholders = cUnique.map(() => `?`).join(`,`);
        const cRows = ExecuteQuery({
            Query: ENUM_STRINGS.DB_STRINGS.QUERIES.ZONE_LOOKUP.replace(/%s/, cPlaceholders),
            Parameters: cUnique
        }) as TYPE_ROW[];
        for (const cRow of cRows) {
            const { Geometry } = cRow;
            if (!Geometry) continue;
            const cHash = GetSha256({ Input: Geometry });
            if (cGeometryHashes.has(cHash)) continue;
            cGeometryHashes.add(cHash);
            const cGetometry = JSON.parse(Geometry);
            const { type, coordinates } = cGetometry;
            if (type == `Polygon`) { 
                cPolygons.push(coordinates);
            }
            if (type == `MultiPolygon`) {
                for (const cPolygon of coordinates) {
                    cPolygons.push(cPolygon);
                }
            }
        }
        if (cPolygons.length == 0) return null;
        if (Union) { 
            return GetUnionedPolygon({ Polygons: cPolygons });
        } else { 
            const cMultiPolygon: number[][][][] = [];
            for (const cPoly of cPolygons) { 
                if (Array.isArray(cPoly) && Array.isArray(cPoly[0])) {
                    cMultiPolygon.push(cPoly);
                }
            }
            if (cMultiPolygon.length == 0) return null;
            return { type: `MultiPolygon`, coordinates: cMultiPolygon };
        }
    }

    @ConstructClassTimer
    public GetLocationMetadata({ Zones, UGC }: GET_LOCATION_METADATA_OPTIONS): GET_LOCATION_METADATA_RESPONSE {
        const locations = UGC ? UGC?.Locations : this.GetZoneLocations({ Zones: Zones })
        return { 
            locations: locations,
            states: [...new Set(
                Zones
                ?.map((lLocation: string) => lLocation.match(/^([A-Z]{2})[CZ](\d{3})$/)?.[1])
                ?.filter(Boolean) ?? []
            )]
        }
    }
}