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

import type { TYPE_SETTINGS } from "types/settings.type"
import { ENUM_STRINGS } from "@enums/strings.enum"

import { Bootstrap } from "@bootstrap"
import { CreateErrorHandler } from "@utilities/create-error-handler"
import { Logger } from "@utilities/logger"
import { SetSettings } from "@utilities/set-settings"
import { InitializeDatabase } from "@database/initialize-database"
import { CreatePopulatedDatabase } from "@database/create-populated-database"
import { ConstructDebugConsole } from "@utilities/debug-console"
import { ConstructClassTimer } from "@utilities/construct-class-timer";
import { ManageTrackingNode } from "@exports/manage-tracking-node.exports"
import { GetCachedStanzas } from "@database/queries/get-cached-stanzas"
import { NWWSOI } from "@classes/nwws-oi-service"
import { NWSAPI } from "@classes/nws-api-service"

import { Cron } from "croner"
import { Piscina } from "piscina";

export class Manager { 
    public constructor(settings: TYPE_SETTINGS) { 
        CreateErrorHandler();
        SetSettings(settings);
        this.CreateWorkers();
        this.initialize();
    }

    public CreateWorkers(): void {
        Bootstrap.Workers = {
            IngestStanzaWorker: new Piscina({
                filename: require.resolve("@atmosx/event-product-parser/workers/ingest-stanza.worker.cjs"), 
                workerData: { Settings: Bootstrap.Settings },
            }),
            IngestCachedStanzaWorker: new Piscina({
                filename: require.resolve("@atmosx/event-product-parser/workers/ingest-cached-stanzas.worker.cjs"), 
                workerData: { Settings: Bootstrap.Settings },
            })
        }

        Bootstrap.Workers.IngestStanzaWorker.on(`message`, (message: { type: string; payload: any }) => {
            if (message?.type === `main:thread:logger`) {
                const { Type, Message, Event, Metadata, Limited, Hidden } = message.payload;
                Logger({ Type, Message: `[worker:thread] ${Message}`, Event, Metadata, Limited, Hidden })
            }
            if (message?.type === `main:thread:ingestion`) {
                // TODO: message.payload contains the ingested products.
            }
        })
    }

    @ConstructClassTimer
    public async start(): Promise<void> { 
        const { WeatherWireService, DeveloperSettings} = Bootstrap.Settings;
        const { DisableEvents } = DeveloperSettings
        if (Bootstrap.ServiceReady) {
            return Logger({ Message: ENUM_STRINGS.SERVICE.ALREADY_STARTED });
        }

        while (Bootstrap.ServiceMigration) {
            await new Promise(resolve => setTimeout(resolve, 1e3));
        }

        Bootstrap.ServiceReady = true;
        await Promise.all([
            WeatherWireService && !DisableEvents ? await GetCachedStanzas() : null,
            WeatherWireService && !DisableEvents ? new NWWSOI() : null,
            !WeatherWireService && !DisableEvents ? new NWSAPI() : null,
        ])

    }

    @ConstructClassTimer
    public async stop(): Promise<void> {
        if (!Bootstrap.ServiceReady) {
            return Logger({ Message: ENUM_STRINGS.SERVICE.NOT_STARTED });
        }
        Bootstrap.ServiceReady = false;
        if (Bootstrap.Scheduler) { 
            Bootstrap.Scheduler = null;
        }
    }

    @ConstructClassTimer
    public async initialize(): Promise<void> {
        Logger({ Type: `DEBUG`, Message: `@atmosx/event-product-parser: ${this.version()}` });
        await Promise.all([
            await ConstructDebugConsole(),
            await InitializeDatabase(),
            await CreatePopulatedDatabase(),
            this.setup(),
            Bootstrap.ServiceMigration = false,
            Bootstrap.Scheduler = new Cron(`* * * * * *`, async () => {}) // Event Polygon / Node Updater
        ])
    }

    public setup(): void { 
        const { DefinedNodes } = Bootstrap.Settings.GlobalSettings.Nodes;
        for (const cNode of DefinedNodes) {
            const { Name, Coordinates } = cNode;
            const { Latitude, Longitude } = Coordinates;
            ManageTrackingNode({ Identifier: Name, Coordinates: { Latitude, Longitude } });
        }
    }

    public on(Event: string, Callback: () => void) {
        Bootstrap.Listener.on(Event, Callback)
        return () => { void Bootstrap.Listener.off(Event, Callback) };
    }

    public version(): string { 
        return Bootstrap.Version;
    }
}

export default Manager;
export * from "@external"


