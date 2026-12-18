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
 
type TYPE_PRODUCT_TYPES = {
    API: string
    CAP: string
    TEXT: string
    UGC: string
    VTEC: string
}

export const ENUM_PRODUCT_TYPES: TYPE_PRODUCT_TYPES = { 
    API: `National Weather Service API`,
    CAP: `Common Alerting Protocol (1.2)`,
    TEXT: `Text Product`,
    UGC: `Universal Geographic Code Product`,
    VTEC: `Valid Time Event Code Product`
}