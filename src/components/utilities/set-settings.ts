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

import { Bootstrap } from "@bootstrap"
import { Logger } from "@utilities/logger";
import { DebugTimer } from "@classes/debug-timer"

export const SetSettings = (settings: TYPE_SETTINGS): TYPE_SETTINGS => {
    using _ = new DebugTimer(`SetSettings`);
    
    const callAssign = (TargetConfiguration: Record<string, unknown>, SourceConfiguration: Record<string, unknown>): void => {
        for (const cKey in SourceConfiguration) {
            const cSetting = cKey as keyof typeof TargetConfiguration;
            if (!Object.prototype.hasOwnProperty.call(TargetConfiguration, cSetting)) {
                Logger({ 
                    Type: `ERROR`, 
                    Message: `This configuration '${cSetting}' ${Bootstrap.Colors.Red}DOES NOT${Bootstrap.Colors.Reset} exist. Please check the documentation for valid configuration options.` 
                });
                continue;
            }
            const cNewValue = SourceConfiguration[cKey];
            const cCurrentValue = TargetConfiguration[cSetting];
            if (cNewValue !== null && typeof cNewValue === "object" && !Array.isArray(cNewValue)) {
                const nextTarget = cCurrentValue && typeof cCurrentValue === "object" && !Array.isArray(cCurrentValue)
                    ? (cCurrentValue as Record<string, unknown>)
                    : {};
                TargetConfiguration[cSetting] = nextTarget as never;
                callAssign(nextTarget, cNewValue as Record<string, unknown>);
            } else {
                TargetConfiguration[cSetting] = cNewValue as never;
            }
        }
    };
    callAssign(Bootstrap.Settings as Record<string, unknown>, settings as Record<string, unknown>);
    return Bootstrap.Settings;
}

