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

import { GetSha256 } from "@utilities/get-sha256"
import { DebugTimer } from "@classes/debug-timer"

interface GET_EVENT_HEADER {
    Tracking: string
}

export const GetEventHeader = ({ Tracking }: GET_EVENT_HEADER): string => {
    using _ = new DebugTimer(`GetEventHeader`);

    return `ZCZC-ATMSX-${Tracking}-ATMSX-${GetSha256({ Input: Tracking })}-ATMSX`.toUpperCase()
}