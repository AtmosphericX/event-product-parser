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
import { Logger } from "@utilities/logger"
import { ExecuteQuery } from "@database/execute-query"

type TYPE_COUNT_RESULT = { count: number };
interface CREATE_STANZA_OPTIONS {
    Stanza: TYPE_STANZA_COMPILED
}

export const CreateStanzaRow = ({ Stanza }: CREATE_STANZA_OPTIONS): void => {
    const dbgTickA = performance.now();
    
    const { MaxStanzas } = Bootstrap.Settings.WeatherWireServiceSettings.CacheControl
    const { count } = ExecuteQuery({ Query: ENUM_STRINGS.DB_STRINGS.COUNTS.STANZA })[0] as TYPE_COUNT_RESULT;
    const { Product } = Stanza.StanzaInformation;
    const { issue } = Stanza.Attributes;

    ExecuteQuery({ 
        Query: ENUM_STRINGS.DB_STRINGS.IMPORTS.STANZA,
        Parameters: [Product, issue, JSON.stringify(Stanza)],
    });

    if (count >= MaxStanzas) {
        ExecuteQuery({
            Query: ENUM_STRINGS.DB_STRINGS.DELETE.STANZA_OLD,
            Parameters: [count - MaxStanzas]
        })
    }

    Logger({ Type: `DEBUG`, Message: `[${(Math.round((performance.now() - dbgTickA) * 100) / 100).toFixed(1)}ms] CreateStanzaRow ${Product} (#${count + 1})` })
}

