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

import { Bootstrap } from "@bootstrap"
import { Logger } from "@utilities/logger"
import { ExecuteQuery } from "@database/execute-query"
import { DebugTimer } from "@classes/debug-timer"

type TYPE_COUNT_RESULT = { count: number };
interface CREATE_STANZA_OPTIONS {
    Stanza: TYPE_STANZA_COMPILED
}

export const CreateStanzaRow = ({ Stanza }: CREATE_STANZA_OPTIONS): void => { 
    using _ = new DebugTimer(`CreateStanzaRow`);
    
    const { MaxStanzas } = Bootstrap.Settings.WeatherWireServiceSettings.CacheControl
    const { count } = ExecuteQuery({ Query: `SELECT COUNT(*) AS count FROM Stanzas` })[0] as TYPE_COUNT_RESULT;
    const { Product } = Stanza.StanzaInformation;
    const { issue } = Stanza.Attributes;

    _.message = `CreateStanzaRow: x${count} | ${Product} | ${issue}`;

    ExecuteQuery({ 
        Query: `INSERT INTO Stanzas (Product, Issuance, Stanza) VALUES (?, ?, ?)`,
        Parameters: [Product, issue, JSON.stringify(Stanza)],
    });

    if (count >= MaxStanzas) {
        ExecuteQuery({
            Query: `DELETE FROM stanzas WHERE id IN (SELECT id FROM stanzas ORDER BY Issuance ASC LIMIT ?)`,
            Parameters: [count - MaxStanzas]
        })
    }
}

