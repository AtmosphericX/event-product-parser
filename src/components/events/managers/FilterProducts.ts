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

import { TYPE_EVENT } from "Types.Event/Event"
import { ENUM_STRINGS } from "@Enums/Strings"
import { Bootstrap } from "@Bootstrap"
import { SetLog } from "@Components.Utilities/SetLog"
import { GetEventSignature } from "@Components.Events.Building/GetEventSignature"
import { GetUpgradedEventName } from "@Components.Events.Building/GetUpgradedEventName"
import { GetEventGeometry } from "@Components.Events.Building/GetEventGeometry"
import { GetEventPopulation } from "@Components.Events.Building/GetEventPopulation"
import { GetEventAttachments } from "@Components.Events.Building/GetEventAttachments"
import { GetWildcardSet } from "@Components.Utilities/GetWildcardSet"
import { QueueManager } from "@Components.Classes/QueueManager"

interface FILTER_PRODUCTS_OPTIONS {
    Products: TYPE_EVENT[]
}

const PRODUCT_QUEUE = new QueueManager({ })

export const FilterProducts = ({ Products }: FILTER_PRODUCTS_OPTIONS): void  => {
    let lProducts: TYPE_EVENT[] = [];

    const { Manual } = Bootstrap.Settings.DeveloperSettings.FilteringConcurrency;
    const cConcurrency = Number.isFinite(Manual) && Manual >= 1 ? Math.floor(Manual) : 1;

    if (Products.length === 0) { return }

    const cTotalProducts = Products.length;
    const { GlobalSettings } = Bootstrap.Settings;
    const { ProductGeometryParsing } = GlobalSettings;
    const { ListeningProducts, ListeningOffice, ListeningUGC, ListeningStates, 
        IgnoredOffice, IgnoredUGC, IgnoredStates, TestProducts, ExpiredProducts } = GlobalSettings.AlertFiltering;

    const callProductFiltered = (product: TYPE_EVENT): boolean => {
        const { properties } = product;
        const { status_parameters, geography, components, source, event, states } = properties;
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
            SetLog({ Hidden: true, Message: product, Event: `onTestProduct` })
            if (!TestProducts) return true;
        }

        if (expired) { 
            SetLog({ Hidden: true, Message: product, Event: `onExpiredProduct` })
            if (!ExpiredProducts) return true;
        }

        if ((SPC || NHC) && source != ENUM_STRINGS.PRODUCT_TYPES.API) { 
            const cCenter = SPC ? `KWNS` : NHC ? `KNHC` : `KWNS`
            if (!Status) { 
                const cSplit = tracking.split(`.`)?.[0]
                components.tracking = tracking.replace(cSplit, cCenter);
            }
            SetLog({ Hidden: true, Message: product, Event: `onWatchProduct` })
        }

        for (const [rule, { MinCount, Wildcard, Reference, FailValue }] of Object.entries(cWildcardRules)) {
            if (Wildcard.length < MinCount) continue;
            const cResult = GetWildcardSet({ Wildcards: Wildcard, Reference });
            if (cResult === FailValue) {
                SetLog({ Hidden: true, Message: product, Event: `onDeniedProduct`, Metadata: { Rule: rule, Reference, Wildcard } })
                return true;
            }
        }
        SetLog({ Hidden: true, Message: product, Event: `onAcceptedProduct` })
        return false;
    }

    const callIngestFiltered = (cProduct: TYPE_EVENT): boolean => {
        const { description, event, discussion_parameters, watch_parameters, locations } = cProduct?.properties;
        const { damage_indicator, snow_squall_indicator, tornado_indicator } = cProduct?.properties?.parameters;
        const cSignature = cProduct = GetEventSignature({ Product: cProduct });
        const cFilter = callProductFiltered(cSignature);
        if (!cFilter) {
            const cGeometry = cSignature.geometry = ProductGeometryParsing ? GetEventGeometry({ Product: cSignature }) : null;
            cSignature.properties.geography.population = cGeometry ? GetEventPopulation({ Geometry: cGeometry }) : null;
            cSignature.properties.attachments = GetEventAttachments({ Product: event, DiscussionNumber: discussion_parameters?.number, WatchNumber: watch_parameters?.number, Locations: locations });
            cSignature.properties.event = GetUpgradedEventName({ 
                Product: event, 
                Description: description,
                DamageThreat: damage_indicator, 
                SnowSquallThreat: snow_squall_indicator, 
                TornadoThreat: tornado_indicator 
            })
        }
        return !cFilter;
    };

    const callProductBatch = async (cProducts: TYPE_EVENT[]): Promise<void> => {
        const dbgTickA = performance.now();
        await Promise.all(cProducts.map(lProduct => new Promise<void>(resolve => {
            PRODUCT_QUEUE.Enqueue(async () => {
                const dbgTickB = performance.now();
                try {
                    await new Promise<void>(resolveYield => setTimeout(resolveYield, 0));
                    const cFilter = callIngestFiltered(lProduct);
                    if (cFilter) {
                        lProducts.push(lProduct);
                    }
                } catch (error) {
                    SetLog({
                        Type: `ERROR`,
                        Message: error instanceof Error ? error.message : String(error),
                        Event: `onFilterProductError`
                    });
                } finally {
                    SetLog({ Type: `DEBUG`, Message: `[${(Math.round((performance.now() - dbgTickB) * 100) / 100).toFixed(1)}ms] FilterProducts (Segment)` })
                    resolve();
                }
            });
        })));

        SetLog({ Type: `DEBUG`, Message: `[${(Math.round((performance.now() - dbgTickA) * 100) / 100).toFixed(1)}ms] FilterProducts (Batch) (${lProducts.length}/${cTotalProducts} accepted)` })
        const cBatch = Products.splice(0, cConcurrency);
        if (cBatch.length > 0) { 
            await callProductBatch(cBatch); 
        } else {
            // TODO: Include a function to then carry over and ingest the alerts in the database =)
        }
    };

    PRODUCT_QUEUE.SetConcurrency(cConcurrency);
    void callProductBatch(Products.splice(0, cConcurrency));
}
