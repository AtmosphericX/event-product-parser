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
import { ENUM_PRODUCT_TYPES } from "@enums/product-types.enum"

import { Bootstrap } from "@bootstrap"
import { Logger } from "@utilities/logger"
import { GetWildcard } from "@utilities/get-wildcard"
import { DebugTimer } from "@classes/debug-timer"

interface GET_PRODUCT_WILDCARD_FILTERS_OPTIONS {
    Product: TYPE_EVENT
}

export const GetProductWildcardFiltered = ({ Product }: GET_PRODUCT_WILDCARD_FILTERS_OPTIONS): boolean  => {
    using _ = new DebugTimer(`GetProductWildcardFiltered`);
    
    const { GlobalSettings } = Bootstrap.Settings;
    const { ListeningProducts, ListeningOffice, ListeningUGC, ListeningStates, 
        IgnoredOffice, IgnoredUGC, IgnoredStates, TestProducts, ExpiredProducts } = GlobalSettings.AlertFiltering;

    const { properties } = Product;
    const { status_parameters, geography, components, source, status, event, states } = properties;
    const { office, zones } = geography;
    const { abbreviation } = office;
    const { test, expired } = status_parameters;
    const { vtec, tracking } = components;
    const { SPC, NHC, Status } = vtec?.Watch ?? {}

    const cWildcardRules = { 
        ACCEPTED_PRODUCTS: { MinCount: 1, Wildcard: ListeningProducts, Reference: event, FailValue: false },
        ACCEPTED_OFFICE: { MinCount: 1, Wildcard: ListeningOffice, Reference: abbreviation, FailValue: false },
        ACCEPTED_UGC: { MinCount: 1, Wildcard: ListeningUGC, Reference: zones?.join(`,`), FailValue: false },
        ACCEPTED_STATES: { MinCount: 1, Wildcard: ListeningStates, Reference: states?.join(`,`), FailValue: false },
        IGNORED_OFFICE: { MinCount: 1, Wildcard: IgnoredOffice, Reference: abbreviation, FailValue: true },
        IGNORED_STATES: { MinCount: 1, Wildcard: IgnoredStates, Reference: states?.join(`,`), FailValue: true },
        IGNORED_UGC: { MinCount: 1, Wildcard: IgnoredUGC, Reference: zones?.join(`,`), FailValue: true }
    }

    if (test) { 
        Logger({ Hidden: true, Message: `${event} (${status})`, Metadata: { Product }, Event: `onTestProduct` })
        if (!TestProducts) return true;
    }

    if (expired) { 
        Logger({ Hidden: true, Message: `${event} (${status})`, Metadata: { Product }, Event: `onExpiredProduct` })
        if (!ExpiredProducts) return true;
    }

    if ((SPC || NHC) && source != ENUM_PRODUCT_TYPES.API) { 
        const cCenter = SPC ? `KWNS` : NHC ? `KNHC` : `KWNS`
        if (!Status) { 
            const cSplit = tracking.split(`.`)?.[0]
            components.tracking = tracking.replace(cSplit, cCenter);
        }
        Logger({ Hidden: true, Message: `${event} (${status})`, Metadata: { Product }, Event: `onWatchProduct` })
    }

    for (const [rule, { MinCount, Wildcard, Reference, FailValue }] of Object.entries(cWildcardRules)) {
        if (Wildcard.length < MinCount) continue;
        const cResult = GetWildcard({ Wildcards: Wildcard, Reference });
        if (cResult === FailValue) {
            Logger({ Hidden: true, Message: `${event} (${status}) - denied by ${rule}`, Event: `onDeniedProduct`, Metadata: { Product, Rule: rule, Reference, Wildcard } })
            return true;
        }
    }
    Logger({ Hidden: true, Message: `${event} (${status}) - accepted`, Event: `onAcceptedProduct`, Metadata: { Product } })
    return false;
}
