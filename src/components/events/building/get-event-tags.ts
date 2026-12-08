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

import { ENUM_TAGS } from "@enum-post-processing/tags.enum"

import { DebugTimer } from "@classes/debug-timer"

interface GET_EVENT_TAGS_OPTIONS {
    Message: string
}

export const GetEventTags = ({ Message }: GET_EVENT_TAGS_OPTIONS): string[] => {
    using _ = new DebugTimer(`GetEventTags`);

    return [...new Set(Object.values(ENUM_TAGS)
        .flat()
        .filter(({ Match }) => Match.test(Message))
        .map(({ Label }) => Label)
    )];
}