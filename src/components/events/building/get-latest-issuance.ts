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

import { DebugTimer } from "@classes/debug-timer";

export const GetLatestIssuance = (): string => {
    using _ = new DebugTimer(`GetLatestIssuance`);
    
    const cTimestamp = new Date();
    const cCurrent = cTimestamp.getUTCHours() * 100 + cTimestamp.getUTCMinutes();
    const cEnums = [100, 600, 1300, 1630, 2000];
    let lLatest = cEnums[0];
    for (const cIssuance of cEnums) {
        if (cCurrent >= cIssuance) {
            lLatest = cIssuance;
        }
    }
    return lLatest.toString().padStart(4, "0");
}