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

import { Bootstrap } from "@Bootstrap"

const HB = { 
    Start: performance.now() as number,
    HBInterval: 100 as number,
    NextHB: performance.now() + 100 as number,
    LastHB: performance.now() as number,
    HBMissed: 0 as number,
}

export const ConstructDebugConsole = (): void => {
    const { DebugConsole } = Bootstrap.Settings.DeveloperSettings.DebugSettings
    const { Version } = Bootstrap;
    if (!DebugConsole) { return }

    const callFormatBytes = (bytes: number): string => `${(bytes / 1024 / 1024).toFixed(1)} MB`;
    const callFormatDuration = (duration: number): string => `${(duration / 1000).toFixed(1)}s`;
    const callFormatLine = (content: string): string => `│ ${content.padEnd(panelWidth - 4)} │`;

    const cNow = performance.now();
    const cMissed = Math.floor(Math.max(0, cNow - HB.NextHB) / HB.HBInterval);
    const cMillisecondsMissed = cMissed * HB.HBInterval;
    const cMemory = process.memoryUsage();
    const cStatus = cMissed > 0 ? `${cMillisecondsMissed.toFixed(0)} ms missed` : 'OK';

    HB.HBMissed += cMillisecondsMissed;
    HB.LastHB = cNow;
    HB.NextHB += (cMissed + 1) * HB.HBInterval;

    const panelWidth = 125;
    const nextHeartbeatDelay = Math.max(0, HB.NextHB - performance.now());
    const nextHeartbeat = nextHeartbeatDelay.toFixed(0);
    
    console.clear();
    console.log([
        `┌─ @atmosx/event-product-parser [v${Version}] ${'─'.repeat(panelWidth - 14)}┐`,
        callFormatLine(`STATUS  ${cStatus}`),
        callFormatLine(`UPTIME  ${callFormatDuration(process.uptime() * 1000)}    ELAPSED  ${(cNow - HB.Start).toFixed(0)} ms`),
        callFormatLine(`HEAP    ${callFormatBytes(cMemory.heapUsed)} / ${callFormatBytes(cMemory.heapTotal)}    RSS  ${callFormatBytes(cMemory.rss)}`),
        callFormatLine(`MILLISECONDS MISSED  ${HB.HBMissed.toFixed(0)} ms    NEXT CHECK  ${nextHeartbeat} ms`),
        `└${'─'.repeat(panelWidth - 2)}┘`,
    ].join('\n'));

    setTimeout(ConstructDebugConsole, nextHeartbeatDelay);
}