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

import type { TYPE_STANZA_COMPILED } from "types/validated.type"
import type { TYPE_EVENT } from "types/product.type"

import { IngestProduct as CAPProductIngestion } from "@products/common-alerting-protocol"
import { IngestProduct as TextProductIngestion } from "@products/text-product"
import { IngestProduct as ValidTimeProductIngestion } from "@products/valid-time-event"
import { GetFilteredStanza } from "@product-filters/get-filtered-stanza"
import { ExecuteProductIngestion } from "@product-managers/execute-product-ingestion"
import { DebugTimer } from "@classes/debug-timer"

interface INGEST_STANZA_OPTIONS { 
    Stanza: TYPE_STANZA_COMPILED | TYPE_STANZA_COMPILED[]
}

export const IngestStanza = async ({ Stanza }: INGEST_STANZA_OPTIONS): Promise<void | TYPE_EVENT[]> => {
    using _ = new DebugTimer(`IngestStanza`);

    const cIsArray = Array.isArray(Stanza);
    const cStanzas = cIsArray ? Stanza : [Stanza];
    const cAwaitingProducts: TYPE_EVENT[] = [];

    await cStanzas.forEach(async (cStanza) => {
        const { VTEC, CAP, Wire } = cStanza.Metadata ?? {};
        const { Product, ID, LegacyAWIPS } = cStanza.StanzaInformation ?? {};
        const cFilteredStanza = GetFilteredStanza({ StanzaProduct: Product, StanzaID: ID, RawID: LegacyAWIPS, Cap: CAP });
        switch (true) { 
            case (cFilteredStanza):
                break;
            case (!Wire || CAP):
                cAwaitingProducts.push(...await CAPProductIngestion(cStanza, Wire));
                break;
            case (Wire && VTEC):
                cAwaitingProducts.push(...await ValidTimeProductIngestion(cStanza));
                break;
            case (Wire):
                cAwaitingProducts.push(...await TextProductIngestion(cStanza));
                break;
        }
    })

    await ExecuteProductIngestion({ Products: cAwaitingProducts });
}
