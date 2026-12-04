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

import type { TYPE_STANZA } from "types/stanza.type"
import { ENUM_STRINGS } from "@enums/strings.enum"

import { Bootstrap } from "@bootstrap"
import { Logger } from "@utilities/logger"
import { SetSleep } from "@utilities/set-sleep"
import { ExecuteStanzaIngestion } from "@product-managers/execute-stanza-ingestion"
import { IngestStanza } from "@product-managers/ingest-stanza"
import { CreateStanzaRow } from "@database/queries/create-stanza-row"
import { NWSAPI } from "@classes/nws-api-service"

import { client, xml } from "@xmpp/client"
import { Cron } from "croner"

type TYPE_AUTHENTICATION = {
    Username: string
    Password: string
    Nickname: string
}

export class NWWSOI { 
    private pService: string = `xmpp://nwws-oi.weather.gov`;
    private pDomain = `nwws-oi.weather.gov`;
    private pSession: ReturnType<typeof client>;
    private pAuthentication: TYPE_AUTHENTICATION;
    private pRecovery: Promise<void> | null = null;
    private pLastReconnectAttempt = 0;
    private pTempConnectionAttempts = 0;

    public constructor() {
        this.pAuthentication = Bootstrap.Settings.WeatherWireServiceSettings.Credentials;
        this.pAuthentication.Nickname ??= `atmosx@event-product-parser-${Bootstrap.Version}-${Math.floor(Math.random() * 1e4)}`;
        this.DeploySession();
    }

    private async StartSession(): Promise<void> {
        if (this.pSession) {
            await this.pSession.start().catch(() => { this.onError() });
        }
    }
    
    private async KillSession(): Promise<void> {
        Bootstrap.CacheControl.Session.Reconnecting = true;
        Bootstrap.CacheControl.Session.Connected = false;
        if (this.pSession) {
            await this.pSession.stop().catch(() => {});
        }
    }

    private async RecoverSession(): Promise<void> {
        if (this.pRecovery) {
            return this.pRecovery;
        }
        this.pRecovery = (async () => {
            const Session = Bootstrap.CacheControl.Session;
            const cFallback = this.FallbackSession();
            Session.Reconnecting = true;
            Session.Connected = false;
            Session.ReconnectAttempts++;
            this.pLastReconnectAttempt = Date.now();
            await this.KillSession();
            if (cFallback) { 
                return new NWSAPI().RequestGeoJSON();
            }
            await SetSleep({ Timeout: 5e3 });
            await this.StartSession();
        })().finally(() => {
            this.pRecovery = null;
        });
        return this.pRecovery;
    }

    public async ReconnectSessionCheck(): Promise<void> { 
        let { ReconnectionPeriod } = Bootstrap.Settings.WeatherWireServiceSettings;
        let { LastStanzaReported, Reconnecting, ReconnectAttempts, Connected, HaultConnection } = Bootstrap.CacheControl.Session;
        const cReportedLastStanza = Date.now() - LastStanzaReported;
        if ((!Connected && !HaultConnection) || !this.pSession) {
            return;
        }
        if (ReconnectionPeriod < 15) {
            Bootstrap.Settings.WeatherWireServiceSettings.ReconnectionPeriod = 15;
            Logger({
                Type: "ERROR",
                Message: ENUM_STRINGS.SERVICE.RECONNECT_INTERVAL_SMALL.replace(`%s`, ReconnectionPeriod.toString()),
            })
        }
        if (cReportedLastStanza > ReconnectionPeriod * 1e3 && !Reconnecting && !this.pRecovery
            && Date.now() - this.pLastReconnectAttempt >= 5e3) {
            Logger({
                Type: `ERROR`,
                Message: ENUM_STRINGS.SERVICE.RECONNECTING.replace(`%s`, ReconnectAttempts.toString()),
                Metadata: { Status: `reconnecting` },
                Event: `onServiceStatus`
            });
            await this.RecoverSession();
        }
    }

    private DeploySession(): void { 
        this.pSession = Bootstrap.Session = client({
            service: this.pService,
            domain: this.pDomain,
            username: this.pAuthentication.Username,
            password: this.pAuthentication.Password
        })
        this.StartSession();
        this.pSession.on(`online`, () => this.onOnline());
        this.pSession.on(`stanza`, (stanza: TYPE_STANZA) => this.onStanza(stanza));
        this.pSession.on(`error`, () => this.onError());
        process.on('SIGINT', async () => {
            await this.KillSession();
            process.exit(0);
        });
        new Cron(`* * * * * *`, async () => this.ReconnectSessionCheck());
    }

    private FallbackSession(): boolean {
        if (this.pTempConnectionAttempts >= 5) {
            Logger({ 
                Type: `ERROR`, 
                Message: ENUM_STRINGS.SERVICE.FALLBACK, 
                Metadata: { Status: `fallback` },
                Event: `onServiceStatus` 
            })
            setTimeout(async () => { this.pTempConnectionAttempts = 0; await this.StartSession(); }, 15 * 1000);
            return true;
        }
        return false;
    }

    private onOnline(): void {
        const { ReconnectAttempts } = Bootstrap.CacheControl.Session;
        const cNickname = `${this.pAuthentication.Nickname} (x${ReconnectAttempts})`;

        Bootstrap.CacheControl.Session.Connected = true;
        Bootstrap.CacheControl.Session.Reconnecting = false;
        Bootstrap.CacheControl.Session.HaultConnection = false;
        Bootstrap.CacheControl.Session.LastStanzaReported = Date.now();

        this.pSession.send(xml('presence', {
            to: `nwws@conference.nwws-oi.weather.gov/${cNickname}`,
            xmlns: 'http://jabber.org/protocol/muc',
        }))
        Logger({
            Message: ENUM_STRINGS.SERVICE.CONNECTED.replace(`%s`, cNickname),
            Metadata: { Status: `online` },
            Event: `onServiceStatus`
        })
    }

    private async onError(): Promise<void> { 
        if (this.pRecovery) {
            return;
        }
        Bootstrap.CacheControl.Session.Connected = true;
        Bootstrap.CacheControl.Session.HaultConnection = true;
        this.pTempConnectionAttempts++;
        Logger({
            Type: `ERROR`,
            Message: ENUM_STRINGS.SERVICE.DISCONNECTED.replace(/%d/g, String(this.pTempConnectionAttempts)),
            Metadata: { Status: `offline` },
            Event: `onServiceStatus`
        })
        await this.RecoverSession();
    }

    private async onStanza(Stanza: TYPE_STANZA): Promise<void> {
        const { EnableWorkers } = Bootstrap.Settings.DeveloperSettings; 
        const { Username, Nickname} = this.pAuthentication;
        const cMsgFrom = Stanza?.attrs?.from ?? ``
        const cMsgType = Stanza?.attrs?.type ?? ``

        Stanza.attrs.to = Stanza.attrs.to?.replace(Username, Nickname ?? "****");
        Bootstrap.CacheControl.Session.LastStanzaReported = Date.now();
    
        if (Stanza.is(`presence`) && cMsgFrom.startsWith('nwws@conference.nwws-oi.weather.gov/')) {
            const cOccupant = cMsgFrom.split(`/`).slice(1).join(`/`);
            const cAvailability = cMsgType === `unavailable`
            Logger({
                Hidden: true,
                Message: ENUM_STRINGS.SERVICE.OCCUPANT.replace(`%s`, cOccupant).replace(`%d`, cAvailability ? `left` : `joined`),
                Metadata: { Status: `occupant`, Occupant: cOccupant, Availability: cAvailability ? `left` : `joined` },
                Event: `onPresenceMessage`
            })
        }

        if (Stanza.is(`message`)) {
            const cValidate = ExecuteStanzaIngestion({ Stanza });
            if (!cValidate) { return; }
            Logger({
                Hidden: true,
                Message: Stanza,
                Metadata: { Status: `stanza`, From: cMsgFrom, Type: cMsgType },
                Event: `onStanzaMessage`
            })
            CreateStanzaRow({ Stanza: JSON.parse(JSON.stringify(cValidate)) });
            EnableWorkers ? Bootstrap.Workers.IngestStanzaWorker.run(JSON.parse(JSON.stringify(cValidate))) 
                : IngestStanza({ Stanza: JSON.parse(JSON.stringify(cValidate)) });
        }
    }
}