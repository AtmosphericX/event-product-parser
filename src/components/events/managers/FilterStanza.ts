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

import { Bootstrap } from "@Bootstrap"
import { SetLog } from "@Components.Utilities/SetLog"
import { GetWildcardSet } from "@Components.Utilities/GetWildcardSet"

interface FILTER_PRODUCTS_OPTIONS {
    StanzaProduct?: string
    StanzaID?: string
}

export const FilterStanza = ({ StanzaProduct, StanzaID }: FILTER_PRODUCTS_OPTIONS): boolean => {
    const dbgTickA = performance.now();
    const { IgnoredLegacyAWIPS, IgnoredLegacyProducts, ListeningLegacyAWIPS, ListeningLegacyProducts } = Bootstrap.Settings.GlobalSettings.StanzaFiltering;
    const cWildcardRules = { 
        IGNORED_STANZA_PRODUCTS: { MinCount: 1, Wildcard: IgnoredLegacyProducts, Reference: StanzaProduct, FailValue: true },
        IGNORED_STANZA_AWIPS: { MinCount: 1, Wildcard: IgnoredLegacyAWIPS, Reference: StanzaID, FailValue: true },
        ACCEPTED_STANZA_PRODUCTS: { MinCount: 1, Wildcard: ListeningLegacyProducts, Reference: StanzaProduct, FailValue: false },
        ACCEPTED_STANZA_AWIPS: { MinCount: 1, Wildcard: ListeningLegacyAWIPS, Reference: StanzaID, FailValue: false }
    }
    for (const [rule, { MinCount, Wildcard, Reference, FailValue }] of Object.entries(cWildcardRules)) {
        if (Wildcard.length < MinCount) continue;
        const cResult = GetWildcardSet({ Wildcards: Wildcard, Reference });
        if (cResult === FailValue) {
            SetLog({ Hidden: true, Message: `${StanzaProduct} (${StanzaID})`, Event: `onDeniedStanzaProduct`, Metadata: { Rule: rule, Reference, Wildcard } })
            SetLog({ Type: `DEBUG`, Message: `[${(Math.round((performance.now() - dbgTickA) * 100) / 100).toFixed(1)}ms] FilterStanza` })
            return true;
        }
    }
    SetLog({ Hidden: true, Message: `${StanzaProduct} (${StanzaID})`, Event: `onAcceptedStanzaProduct` })
    SetLog({ Type: `DEBUG`, Message: `[${(Math.round((performance.now() - dbgTickA) * 100) / 100).toFixed(1)}ms] FilterStanza` })
    return false;
}
