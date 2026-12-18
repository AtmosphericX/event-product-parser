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

import { Bootstrap } from "@bootstrap"
import { Logger } from "@utilities/logger"
import { SetSleep } from "@utilities/set-sleep"
import { ExecuteStanzaIngestion } from "@product-managers/execute-stanza-ingestion"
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
    private service: string = `xmpp://nwws-oi.weather.gov`;
    private domain = `nwws-oi.weather.gov`;
    private session: ReturnType<typeof client>;
    private authentication: TYPE_AUTHENTICATION;
    private recovery: Promise<void> | null = null;
    private last_reconnect_attempt = 0;
    private temp_connection_attempts = 0;

    public constructor() {
        this.authentication = Bootstrap.Settings.WeatherWireServiceSettings.Credentials;
        this.authentication.Nickname ??= `atmosx@event-product-parser-${Bootstrap.Version}-${Math.floor(Math.random() * 1e4)}`;
        this.DeploySession();
    }

    private async StartSession(): Promise<void> {
        if (this.session) {
            await this.session.start().catch(() => { this.onError() });
        }
    }
    
    private async KillSession(): Promise<void> {
        Bootstrap.CacheControl.Session.Reconnecting = true;
        Bootstrap.CacheControl.Session.Connected = false;
        if (this.session) {
            await this.session.stop().catch(() => {});
        }
    }

    private async RecoverSession(): Promise<void> {
        if (this.recovery) {
            return this.recovery;
        }
        this.recovery = (async () => {
            const Session = Bootstrap.CacheControl.Session;
            const cFallback = this.FallbackSession();
            Session.Reconnecting = true;
            Session.Connected = false;
            Session.ReconnectAttempts++;
            this.last_reconnect_attempt = Date.now();
            await this.KillSession();
            if (cFallback) { 
                return new NWSAPI().RequestGeoJSON();
            }
            await SetSleep({ Timeout: 5e3 });
            await this.StartSession();
        })().finally(() => {
            this.recovery = null;
        });
        return this.recovery;
    }

    public async ReconnectSessionCheck(): Promise<void> { 
        let { ReconnectionPeriod } = Bootstrap.Settings.WeatherWireServiceSettings;
        let { LastStanzaReported, Reconnecting, ReconnectAttempts, Connected, HaultConnection } = Bootstrap.CacheControl.Session;
        const cReportedLastStanza = Date.now() - LastStanzaReported;
        if ((!Connected && !HaultConnection) || !this.session) {
            return;
        }
        if (ReconnectionPeriod < 15) {
            Bootstrap.Settings.WeatherWireServiceSettings.ReconnectionPeriod = 15;
            Logger({
                Type: "ERROR",
                Message: `The reconnection interval is set to ${String(ReconnectionPeriod)} seconds, which is below the recommended minimum of 15 seconds. Please increase the reconnection interval to avoid potential issues.`
            })
        }
        if (cReportedLastStanza > ReconnectionPeriod * 1e3 && !Reconnecting && !this.recovery
            && Date.now() - this.last_reconnect_attempt >= 5e3) {
            Logger({
                Type: `ERROR`,
                Message: `Attempting to reconnect (Reconnect Attempts: ${String(ReconnectAttempts)})`,
                Metadata: { Status: `reconnecting` },
                Event: `onServiceStatus`
            });
            await this.RecoverSession();
        }
    }

    private DeploySession(): void { 
        this.session = Bootstrap.Session = client({
            service: this.service,
            domain: this.domain,
            username: this.authentication.Username,
            password: this.authentication.Password
        })
        this.StartSession();
        this.session.on(`online`, () => this.onOnline());
        this.session.on(`stanza`, (stanza: TYPE_STANZA) => this.onStanza(stanza));
        this.session.on(`error`, () => this.onError());
        process.on('SIGINT', async () => {
            await this.KillSession();
        });
        new Cron(`* * * * * *`, async () => this.ReconnectSessionCheck());
    }

    private FallbackSession(): boolean {
        if (this.temp_connection_attempts >= 5) {
            Logger({ 
                Type: `ERROR`, 
                Message: `The service has failed to connect to the NOAA Weather Wire Service Open-Interface. The parser will now fallback to using the National Weather Service API for the next 15 seconds.`,
                Metadata: { Status: `fallback` },
                Event: `onServiceStatus` 
            })
            setTimeout(async () => { this.temp_connection_attempts = 0; await this.StartSession(); }, 30e3);
            return true;
        }
        return false;
    }

    private onOnline(): void {
        const { ReconnectAttempts } = Bootstrap.CacheControl.Session;

        const cNickname = `${this.authentication.Nickname} (x${ReconnectAttempts})`;

        Bootstrap.CacheControl.Session.Connected = true;
        Bootstrap.CacheControl.Session.Reconnecting = false;
        Bootstrap.CacheControl.Session.HaultConnection = false;
        Bootstrap.CacheControl.Session.LastStanzaReported = Date.now();

        this.session.send(xml('presence', {
            to: `nwws@conference.nwws-oi.weather.gov/${cNickname}`,
            xmlns: 'http://jabber.org/protocol/muc',
        }))
        Logger({
            Message: `Successfully connected to NOAA Weather Wire Service Open-Interface as '${cNickname}'`,
            Metadata: { Status: `online` },
            Event: `onServiceStatus`
        })
    }

    private async onError(): Promise<void> { 
        if (this.recovery) {
            return;
        }
        Bootstrap.CacheControl.Session.Connected = true;
        Bootstrap.CacheControl.Session.HaultConnection = true;
        this.temp_connection_attempts++;
        Logger({
            Type: `ERROR`,
            Message: `Incorrect credentials or the server is not reachable for NOAA Weather Wire Service Open-Interface. (Attempts: ${String(this.temp_connection_attempts)})`,
            Metadata: { Status: `offline` },
            Event: `onServiceStatus`
        })
        await this.RecoverSession();
    }

    private async onStanza(Stanza: TYPE_STANZA): Promise<void> {
        const { Settings } = Bootstrap;
        const { Nodes } = Bootstrap.CacheControl.Manager;
        const { Username, Nickname} = this.authentication;
        const cMsgFrom = Stanza?.attrs?.from ?? ``
        const cMsgType = Stanza?.attrs?.type ?? ``

        Stanza.attrs.to = Stanza.attrs.to?.replace(Username, Nickname ?? "****");
        Bootstrap.CacheControl.Session.LastStanzaReported = Date.now();
    
        if (Stanza.is(`presence`) && cMsgFrom.startsWith('nwws@conference.nwws-oi.weather.gov/')) {
            const cOccupant = cMsgFrom.split(`/`).slice(1).join(`/`);
            const cAvailability = cMsgType === `unavailable`
            Logger({
                Hidden: true,
                Message: `Occupant ${cOccupant} has ${cAvailability ? `left` : `joined`} the NOAA Weather Wire Service Open-Interface.`,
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
            Bootstrap.Workers.IngestStanzaWorker.run({ Stanza: JSON.parse(JSON.stringify(cValidate)), Settings, Nodes });
        }
    }
}