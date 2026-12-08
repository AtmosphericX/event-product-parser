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
import { ENUM_STATUS_CORRELATIONS } from "@enum-parsing/status-types.enum"
import { ENUM_PRODUCT_CANCELLATION_STRINGS } from "@enum-types/expiry-messages.enum"
import { ENUM_TEST_MESSAGES } from "@enum-types/test-messages.enum"
import { ENUM_VTEC_TYPES } from "@enum-valid-time-event/types.enum"
import { ENUM_HAIL } from "@enum-parsing/hail-severity-enum"

import { DebugTimer } from "@classes/debug-timer"

interface GET_EVENT_SIGNATURE_OPTIONS {
    Product: TYPE_EVENT
}

export const GetEventSignature = ({ Product }: GET_EVENT_SIGNATURE_OPTIONS): TYPE_EVENT => {
    using _ = new DebugTimer(`GetEventSignature`);
    
    const { properties } = Product;
    const { description, status, expires, parameters, components } = properties;
    const { hail_size } = parameters;
    const { vtec } = components;

    const cTestProduct = ENUM_VTEC_TYPES[vtec?.Product] === `Test Product`;
    const cStatus = ENUM_STATUS_CORRELATIONS.find((lColumn: { Type: string }) => lColumn.Type === status);
    const cCancellation = ENUM_PRODUCT_CANCELLATION_STRINGS.find(lColumn => description?.toLowerCase().includes(lColumn));
    
    const cTesting = ENUM_TEST_MESSAGES.some(lColumn => 
        properties.description?.toLowerCase().includes(lColumn.toLowerCase()) ?? 
        properties?.parameters?.instructions?.toLowerCase().includes(lColumn.toLowerCase())
    );

    const statusName = cStatus?.Name ?? status;
    const isCancelled = Boolean(cCancellation);
    const isTest = cTestProduct || cTesting;
    const isExpired = (new Date(expires).getTime() < Date.now()) || Boolean(cStatus?.Cancel);

    properties.status = statusName;
    properties.status_parameters = {
        ...properties.status_parameters,
        issued: cStatus?.Issued,
        updated: cStatus?.Update,
        statement: cStatus?.Statement,
        test: isTest,
        expired: isExpired || isCancelled,
        ...(cStatus?.Cancel && { expired: true })
    };

    if (hail_size) { 
        properties.parameters.hail_size += ` (${ENUM_HAIL[hail_size] ?? '--'})`;
    }

    return Product;
}