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
import { GetBase64 } from "@utilities/get-base64"
import { DebugTimer } from "@classes/debug-timer"

interface CREATE_HTTP_OPTIONS { 
    Destination: string
    Headers?: Record<string, string>
    Timeout?: number
    Authentication?: {
        Username: string
        Password: string
    },
    Method?: `GET` | `POST` | `PUT` | `DELETE` | `PATCH`
    Body?: FormData | string | Record<string, unknown>
    Form?: FormData
}

interface CREATE_HTTP_RESPONSE {
    ErrorOccured: boolean
    StatusCode: number
    Body: string
}

export const CreateFetchRequest = async ({Destination, Headers, Timeout, Authentication, Method, Body, Form}: CREATE_HTTP_OPTIONS): Promise<CREATE_HTTP_RESPONSE> => {
    using _ = new DebugTimer(`CreateFetchRequest:${Destination}`);

    const cOptions: RequestInit = {
        method: Method ?? `GET`,
        headers: Headers ?? {
            "User-Agent": `@atmosx/event-product-parser/${Bootstrap.Version}`,
            "Accept": "application/geo+json, text/plain, */*; q=0.9",
            "Accept-Language": "en-US,en;q=0.9",
        },
        signal: AbortSignal.timeout(Timeout ?? 10e3),
        redirect: "follow",
    }

    if (Authentication) { 
        const { Username, Password } = Authentication;
        const cAuthString = `${Username}:${Password}`;
        const cEncoded64 = GetBase64({ Input: cAuthString, Encoded: true });
        cOptions.headers = { 
            ...cOptions.headers, 
            "Authorization": `Basic ${cEncoded64}`
        }
    }

    if (Form) { 
        cOptions.body = Form;
    } else if (Body != undefined) { 
        cOptions.body = Body instanceof FormData ? Body : typeof Body === "string" ? Body : JSON.stringify(Body);
    }

    try {
        const cResponse = await fetch(Destination, cOptions);
        const cBodyText = await cResponse.text();
        _.message = `CreateFetchRequest:${Destination} - Response: ${cResponse.status} - ${cResponse.statusText}`;
        if (!cResponse.ok) {
            return { ErrorOccured: true, StatusCode: cResponse.status, Body: cBodyText };
        }
        return { ErrorOccured: false, StatusCode: cResponse.status, Body: cBodyText };
    } catch (error) {
        _.message = `CreateFetchRequest:${Destination} - Error: ${error}`;
        return { ErrorOccured: true, StatusCode: 0, Body: `${error}` };
    }
}
    
