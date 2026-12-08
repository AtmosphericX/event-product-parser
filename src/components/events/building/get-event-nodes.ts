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

import type { TYPE_EVENT } from "types/product.type"

import { Bootstrap } from "@bootstrap"
import { GetNearestPoint } from "@geometry/get-nearest-point"
import { DebugTimer } from "@classes/debug-timer"
import { GetNormalizedGeometry } from "@geometry/get-normalized-geometry"

import { polygonToLine } from '@turf/turf';

interface GET_EVENT_NODES_OPTIONS {
    Product: TYPE_EVENT
}

interface GET_EVENT_NODES_RESPONSE {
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

export const GetEventNodes = ({ Product }: GET_EVENT_NODES_OPTIONS): GET_EVENT_NODES_RESPONSE => {
    using _ = new DebugTimer(`GetEventNodes`);
    
    let lTrackingNodes: GET_EVENT_NODES_RESPONSE = { filtered: false, updated: new Date(), nodes: [] };
    let lFiltered: boolean = false;
   
    const { Nodes } = Bootstrap.CacheControl.Manager;
    const { geometry } = Product;

    if (!Nodes?.features?.length || !geometry || !geometry?.coordinates?.length) {
        return { filtered: false, updated: new Date(), nodes: [] }
    }

    const cNormalized = GetNormalizedGeometry({ Geometry: geometry });
    const cBoundary = polygonToLine(cNormalized as GeoJSON.MultiPolygon);
    const cLines = cBoundary.type === 'FeatureCollection' ? cBoundary.features : [cBoundary];

    for (const cNode of Nodes.features) {
        const { geometry: cNodeGeometry } = cNode ?? {};
        const { max_distance } = cNode?.properties ?? {};
        const cNearestPoint = GetNearestPoint({ Geometry: geometry, Point: cNodeGeometry, Normalized: cNormalized, Lines: cLines });
        lTrackingNodes.nodes.push({
            id: cNode.properties.identifier,
            ...cNearestPoint,
            max_distance: max_distance ?? null
        });
        if (cNearestPoint.inside === true || (typeof max_distance === 'number' && cNearestPoint.miles <= max_distance)) {
            lFiltered = true;
        }
    }

    lTrackingNodes.filtered = lFiltered;
    lTrackingNodes.updated = new Date();
    return lTrackingNodes;
}