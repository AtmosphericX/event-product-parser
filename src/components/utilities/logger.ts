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
import { SetTimeoutAction } from "@utilities/set-timeout-action"
import { GetWildcard } from "@utilities/get-wildcard"

import { isMainThread, parentPort } from 'worker_threads';

const ENUM_LOGS_TYPES = {
    DEBUG: {Title: ENUM_STRINGS.DEBUG_PREFIX, Debug: true},
    ERROR: {Title: ENUM_STRINGS.ERROR_PREFIX, Debug: false},
    DEFAULT: {Title: ENUM_STRINGS.DEFAULT_PREFIX, Debug: false}
}

interface SET_LOG_OPTIONS {
    Type?: "DEFAULT" | "DEBUG" | "ERROR"
    Message: string | Record<string, unknown>
    Metadata?: Record<string, unknown>
    Limited?: boolean
    Event?: string
    Hidden?: boolean
}

export const Logger = ({ Type = "DEFAULT", Message, Event, Metadata, Limited, Hidden }: SET_LOG_OPTIONS): void => {
    const { ConsoleMessages } = Bootstrap.Settings.DeveloperSettings;
    const { DebugMessages, DebugWorkerThreads, DebugMinimumTime, DebugFilter } = Bootstrap.Settings.DeveloperSettings.DebugSettings;
    const cType = ENUM_LOGS_TYPES[Type] ?? ENUM_LOGS_TYPES.DEFAULT;
    const cFullMessage = `${Message}`;
    const cCleanMessage = String(Message)?.replace(/\x1b\[[0-9;]*m/g, ``);
    const cEvent = Event ?? (cType.Debug ? `debug` : `log`);

    if (Limited) {
        const cTimeout = SetTimeoutAction({ Identifier: `Logger-${Event}`, AddTime: true, Max: 1, Interval: 1 })
        if (cTimeout) return;
    }
    
    if (!isMainThread) {
        const cThreadName = process.env.WORKER_NAME ?? `worker:thread:0`;
        cType.Debug ? parentPort?.postMessage({ type: `main:thread:logger`, payload: { Type, Message: `[${cThreadName}] ${Message}`, Event, Metadata, Limited, Hidden } }) : null;
        Hidden ? parentPort?.postMessage({ type: `main:thread:logger`, payload: { Type, Message, Event, Metadata, Limited, Hidden } }) : null;
        return;
    }

    if (DebugMessages && cType.Debug) {
        const cDebugMatch = cCleanMessage.match(/\[(\d+(?:\.\d+)?)ms\]/);
        const cDebugWorkerThread = cCleanMessage.match(/\[worker:thread(?:[:\]])/);
        const cWhitelistedDebug = GetWildcard({Reference: cCleanMessage, Wildcards: DebugFilter});
        if (cDebugWorkerThread && !DebugWorkerThreads) { return }
        if (cDebugMatch && parseFloat(cDebugMatch[1]) <= DebugMinimumTime) { return }
        if (!cWhitelistedDebug && DebugFilter.length > 0) { return }
        cDebugWorkerThread ? console.log(`[${cType.Title}] ${cFullMessage}`) : console.log(`[${cType.Title}] [main:thread] ${cFullMessage}`);
        return 
    }

    Bootstrap.Listener.emit(cEvent, { Message: cCleanMessage, Headers: Metadata });
    Bootstrap.Listener.emit(`*`, { Event: cEvent, Message: cCleanMessage, Metadata: Metadata });

    if (!cType.Debug && ConsoleMessages && !Hidden) { 
        // Include milliseconds for precise timestamps.
        const cTime = new Date().toISOString().replace(`T`, ` `).replace(`Z`, ``);
        console.log(`[${cTime}] [${cType.Title}] ${cFullMessage}`);
    }
}