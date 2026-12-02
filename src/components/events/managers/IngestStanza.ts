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

import { TYPE_STANZA_COMPILED } from "Types.Stanza/StanzaValidated"
import { TYPE_EVENT } from "Types.Event/Event"
import { IngestProduct as CAPProductIngestion } from "@Components.Events.Products/CommonAlertingProtocol"
import { IngestProduct as GeoJSONProductIngestion } from "@Components.Events.Products/GeoJSON"
import { IngestProduct as TextProductIngestion } from "@Components.Events.Products/Text"
import { IngestProduct as ValidTimeProductIngestion } from "@Components.Events.Products/ValidTimeCode"
import { FilterStanza } from "@Components.Events.Managers/FilterStanza"
import { FilterProducts } from "@Components.Events.Managers/FilterProducts"

interface INGEST_STANZA_OPTIONS { 
    Stanza: TYPE_STANZA_COMPILED
}

export const IngestStanza = async ({ Stanza }: INGEST_STANZA_OPTIONS): Promise<void> => {
    let lProducts: TYPE_EVENT[] = [];
    
    const { VTEC, CAP, Wire } = Stanza.Metadata ?? {};
    const { Product, ID } = Stanza.StanzaInformation ?? {};
    const cFilteredStanza = FilterStanza({ StanzaProduct: Product, StanzaID: ID });


    switch (true) { 
        case (cFilteredStanza):
            break;
        case (!Wire):
            lProducts = await GeoJSONProductIngestion(Stanza);
            break;
        case (Wire && CAP):
            lProducts = await CAPProductIngestion(Stanza);
            break;
        case (Wire && VTEC):
            lProducts = await ValidTimeProductIngestion(Stanza);
            break;
        case (Wire):
            lProducts = await TextProductIngestion(Stanza);
            break;
    }

    FilterProducts({ Products: lProducts });
}
