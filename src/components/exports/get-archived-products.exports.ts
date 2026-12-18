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

import { CreateFetchRequest } from "@utilities/create-fetch-request"
import { DebugTimer } from "@classes/debug-timer"

interface ARCHIVED_PRODUCTS {
    PIL: string[]
    Limit?: number
}

interface ARCHIVED_PRODUCTS_RESPONSE {
    TTAAII: string
    Products: string[]
}

export const GetArchivedProducts = async ({ PIL, Limit = 1 }: ARCHIVED_PRODUCTS): Promise<ARCHIVED_PRODUCTS_RESPONSE[]> => {
    using _ = new DebugTimer(`GetArchivedProducts:${PIL.join(',')}:${Limit}`);
    
    const cStorage: ARCHIVED_PRODUCTS_RESPONSE[] = [];
    for (const cPil of PIL) {
        const { ErrorOccured, Body } = await CreateFetchRequest({ 
            Destination: `https://mesonet.agron.iastate.edu/cgi-bin/afos/retrieve.py?fmt=text&pil=${cPil}&limit=${Limit}`,
            Timeout: 5e3
        })
        if (!ErrorOccured) {
            const cProducts = Body
                ?.split(/(?=\$\$)/g)
                ?.map(lMsg => lMsg.trim())
                ?.filter(lMsg => lMsg && lMsg !== "$$")
                ?.filter(lMsg => lMsg.length > 25)
            cStorage.push({ TTAAII: cPil, Products: cProducts });
        }
    }
    return cStorage
}