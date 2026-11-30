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

import { ENUM_STRINGS } from "@Enums/Strings"
import { Bootstrap } from "@Bootstrap"
import { SetLog } from "@Components.Utilities/SetLog"
import { CreateFetchRequest } from "@Components.Utilities/CreateFetchRequest"
import { IngestStanza } from "@Components.Events.Managers/IngestStanza"
import { Cron } from "croner"


export class NWSService { 
    public pService: string = `https://api.weather.gov/alerts/active`

    public constructor() {
        this.RequestGeoJSON();
        new Cron(`15 * * * * *`, async () => this.RequestGeoJSON())
    }

    public async RequestGeoJSON(): Promise<void> { 
        const { Error, StatusCode, Body } = await CreateFetchRequest({
            Destination: this.pService,
            Timeout: 5e3,
            Headers: {
                "Accept": "application/geo+json",
                "User-Agent": `@atmosx/evvent-product-parser-${Bootstrap.Version} (https://github.com/atmosphericx/event-product-parser)`
            }
        })
        if (Error) { 
            SetLog({ Type: `ERROR`, Message: ENUM_STRINGS.SERVICE.HTTP_NWS_API_FAILED.replace(/%d/g, String(StatusCode)) })
            return;
        }
        return IngestStanza({
            Stanza: {
                Message: Body, 
                Attributes: {},
                Metadata: { Wire: false, CAP: false, VTEC: false, UGC: false },
                Product: {
                    Raw: Body,
                    Name: `NWS INGESTION SERVICE`,
                    ID: `---`,
                    Discovered: true
                }
            }
        })
    }
}