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
import { CreateFetchRequest } from "@utilities/create-fetch-request"
import { IngestStanza } from "@product-managers/ingest-stanza"
import { SetTimeoutAction } from "@utilities/set-timeout-action"

import { Cron } from "croner"

export class NWSAPI { 
    public pService: string = `https://api.weather.gov/alerts/active`

    public constructor() {
        this.RequestGeoJSON();
        new Cron(`30 * * * * *`, async () => this.RequestGeoJSON())
    }

    public async RequestGeoJSON(): Promise<void> { 
        const { EnableWorkers } = Bootstrap.Settings.DeveloperSettings;

        const cTimeout = SetTimeoutAction({ Identifier: `HTTP-NWS-API`, AddTime: true, Max: 1, Interval: 30 })
        if (cTimeout) return;
        
        const { Error, StatusCode, Body } = await CreateFetchRequest({
            Destination: this.pService,
            Timeout: 5e3,
            Headers: {
                "Accept": "application/geo+json",
                "User-Agent": `@atmosx/evvent-product-parser-${Bootstrap.Version} (https://github.com/atmosphericx/event-product-parser)`
            }
        })
        if (Error) { 
            Logger({ Type: `ERROR`, Message: ENUM_STRINGS.SERVICE.HTTP_NWS_API_FAILED.replace(/%d/g, String(StatusCode)) })
            return;
        }
        
        EnableWorkers ? Bootstrap.Workers.IngestStanzaWorker.run({ 
            Message: Body,
            Attributes: {},
            Metadata: { Wire: false, CAP: false, VTEC: false, UGC: false },
        }) : IngestStanza({
            Stanza: { 
                Message: Body,
                Attributes: {},
                Metadata: { Wire: false, CAP: false, VTEC: false, UGC: false },
            }
        });
    }
}