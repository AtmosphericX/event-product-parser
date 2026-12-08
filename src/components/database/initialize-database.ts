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

import { ENUM_STRINGS } from "@enums/strings.enum"

import { Bootstrap } from "@bootstrap"
import { Logger } from "@utilities/logger"
import { DebugTimer } from "@classes/debug-timer"

import { existsSync, mkdirSync } from "node:fs"
import { dirname } from "node:path"
import sqlite3 from "better-sqlite3"

export const InitializeDatabase = async (): Promise<void> => {
    using _ = new DebugTimer(`InitializeDatabase`);
    
    const { Database } = Bootstrap.Settings;
    if (!existsSync(Database)) { 
        mkdirSync(dirname(Database), { recursive: true });
        Logger({ Message: ENUM_STRINGS.DATABASE.CREATED + ` -> ${Database}` });
    }
    Bootstrap.Database = new sqlite3(Database);
    Bootstrap.Database.pragma('journal_mode = WAL');
    Bootstrap.Database.pragma('synchronous = NORMAL');
    Bootstrap.Database.pragma('cache_size = -20000');
    Bootstrap.Database.pragma('busy_timeout = 5000');
    Logger({ Message: ENUM_STRINGS.DATABASE.CONNECTED + ` -> ${Database}` })
}

