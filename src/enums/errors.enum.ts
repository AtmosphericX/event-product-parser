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

type TYPE_ERROR_MESSAGES = {
    [key: string]: string
}

export const ENUM_IGNORED_ERRORS: string[] = [
    'ETIMEDOUT', 'ECONNRESET', 'EHOSTUNREACH', 'ENOTFOUND', 'ECONNREFUSED', 
    'EPIPE', 'EADDRINUSE', 'EALREADY', 'EACCES', 'EAGAIN', 
    'EHOSTDOWN', 'STARTTLS_FAILURE', `worker exited with code: 0`
]

export const ENUM_ERROR_MESSAGES: TYPE_ERROR_MESSAGES = {
    "Cannot read properties of null (reading 'run')": `Failed to start workers. This may occur if you are trying to call an export from the package before it has been fully initialized. Consider wrapping your code in an async function and awaiting the initialization of the package before calling any exports.`,
}