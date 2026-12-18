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

import { Bootstrap } from "@bootstrap"
import { Logger } from "@utilities/logger"
import { DebugTimer } from "@classes/debug-timer"

interface EXECUTE_QUERY_OPTIONS { 
    Query: string
    Parameters?: unknown[]
}

export const ExecuteQuery = ({ Query, Parameters }: EXECUTE_QUERY_OPTIONS): any => {
    using _ = new DebugTimer(`ExecuteQuery:${Query}`);
    
    try { 
        if (!Bootstrap?.Database) {
            Logger({ 
                Type: `ERROR`, 
                Message: `Database not initialized, therefore this query cannot be executed. Please initialize \`Manager\` first with start()` 
            });
            return [];
        }
        const cParameters = Array.isArray(Parameters) ? Parameters : [];
        const cStatement = Bootstrap?.Database?.prepare(Query);
        return /^\s*select/i.test(Query)
            ? cStatement?.all(...cParameters)
            : cStatement?.run(...cParameters);
    } catch (error) {
        throw new Error(`Database query failed, please check the database schema and ensure that the query is valid: ${Query}\n${Parameters}\nError: ${error}`);
    }
}

