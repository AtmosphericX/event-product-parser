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
import { ENUM_STRINGS } from "@enums/strings.enum"

import { Bootstrap } from "@bootstrap"
import { InitializeDatabase } from "@database/initialize-database"
import { ExecuteQuery } from "@database/execute-query"
import { GetStanzaType } from "@product-building/get-stanza-type"
import { workerData } from 'worker_threads';

interface WORKER_OPTIONS { MaxStartupStanzas: number }

Bootstrap.Settings = workerData.Settings;
export default async function ({ MaxStartupStanzas }: WORKER_OPTIONS): Promise<TYPE_STANZA_COMPILED[]> {
    await InitializeDatabase();
    const cStanzas: TYPE_STANZA_COMPILED[] = [];
    const cCache = await ExecuteQuery({ Query: ENUM_STRINGS.DB_STRINGS.QUERIES.GET_STANZAS, Parameters: [MaxStartupStanzas] });
    for (const cStanza of cCache) {
        const { Stanza } = cStanza;
        const { Message, Attributes, Metadata } = JSON.parse(Stanza);
        const StanzaInformation = GetStanzaType({ Attributes: Attributes });
        cStanzas.push({ Message, Attributes, Metadata, StanzaInformation });
    }
    return cStanzas;
}