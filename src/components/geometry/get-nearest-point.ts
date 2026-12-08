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

import { GetNormalizedGeometry } from "@geometry/get-normalized-geometry"
import { DebugTimer } from "@classes/debug-timer";

import { booleanPointInPolygon, nearestPointOnLine, polygonToLine } from '@turf/turf';

interface GET_NEAREST_POINT_OPTIONS { 
    Geometry: GeoJSON.Polygon | GeoJSON.MultiPolygon
    Point: GeoJSON.Point
    Normalized?: GeoJSON.Polygon | GeoJSON.MultiPolygon
    Lines?: GeoJSON.Feature<GeoJSON.LineString | GeoJSON.MultiLineString>[]
}

interface GET_NEAREST_POINT_RESPONSE { 
    coordinates: [number, number]
    nearest: [number, number]
    miles: number | null
    kilometers: number | null
    inside: boolean
}

export const GetNearestPoint = ({ Geometry, Point, Normalized, Lines }: GET_NEAREST_POINT_OPTIONS): GET_NEAREST_POINT_RESPONSE => {
    using _ = new DebugTimer(`GetNearestPoint`);
    
    const cNormalized = Normalized ?? GetNormalizedGeometry({ Geometry });
    const cInsidePolygon = booleanPointInPolygon(Point, cNormalized);

    if (cInsidePolygon) {
        return {
            coordinates: [Point.coordinates[0], Point.coordinates[1]],
            nearest: [Point.coordinates[0], Point.coordinates[1]],
            miles: 0,
            kilometers: 0,
            inside: true
        }
    }

    const cLines = Lines ?? (() => {
        const cBoundary = polygonToLine(cNormalized as GeoJSON.MultiPolygon);
        return cBoundary.type === 'FeatureCollection' ? cBoundary.features : [cBoundary];
    })();
    const [px, py] = Point.coordinates;
    const cosLat = Math.max(0.1, Math.cos((py * Math.PI) / 180));
    const getDistance = (candidate: ReturnType<typeof nearestPointOnLine>): number => {
        const properties = candidate.properties as { distance?: number; dist?: number };
        return properties.distance ?? properties.dist ?? Infinity;
    };
    const isRingFartherThan = (line: typeof cLines[number], bestKm: number): boolean => {
        if (!Number.isFinite(bestKm)) return false;
        const coords = line.geometry.type === 'MultiLineString' ? line.geometry.coordinates.flat() : line.geometry.coordinates;
        let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
        for (let j = 0; j < coords.length; j++) {
            const x = coords[j][0], y = coords[j][1];
            if (x < minX) minX = x;
            if (y < minY) minY = y;
            if (x > maxX) maxX = x;
            if (y > maxY) maxY = y;
        }
        const dxKm = (px < minX ? minX - px : px > maxX ? px - maxX : 0) * 111.32 * cosLat;
        const dyKm = (py < minY ? minY - py : py > maxY ? py - maxY : 0) * 110.574;
        return Math.hypot(dxKm, dyKm) > bestKm;
    };

    let lClosestPoint = nearestPointOnLine(cLines[0], Point, { units: 'kilometers' });
    let lClosestDistance = getDistance(lClosestPoint);

    for (let i = 1; i < cLines.length; i++) {
        if (isRingFartherThan(cLines[i], lClosestDistance)) continue;
        const candidate = nearestPointOnLine(cLines[i], Point, { units: 'kilometers' });
        const candidateDistance = getDistance(candidate);
        if (candidateDistance < lClosestDistance) {
            lClosestPoint = candidate;
            lClosestDistance = candidateDistance;
        }
    }

    return {
        inside: false,
        coordinates: [Point.coordinates[0], Point.coordinates[1]],
        nearest: [lClosestPoint.geometry.coordinates[0], lClosestPoint.geometry.coordinates[1]],
        miles: lClosestDistance * 0.621371,
        kilometers: lClosestDistance
    };
}

