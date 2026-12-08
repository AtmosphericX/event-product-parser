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
import { Logger } from "@utilities/logger"

export function ConstructClassTimer<This, Args extends unknown[], Result>(
    Target: (this: This, ...args: Args) => Result,
    Context: ClassMethodDecoratorContext<This, (this: This, ...args: Args) => Result>
): (this: This, ...args: Args) => Result {
    return function (this: This, ...args: Args): Result {
        const cStart = performance.now();
        try {
            return Target.apply(this, args);
        } catch (error) {
            throw error;
        } finally {
            const dbgTickA = performance.now() - cStart;
            const { DebugArguments } = Bootstrap.Settings.DeveloperSettings.DebugSettings
            Logger({ Type: `DEBUG`, Message: `[${(Math.round(dbgTickA * 100) / 100).toFixed(1)}ms] ${String(Context.name)} ${DebugArguments ? `(${JSON.stringify(args)})` : ``}` });
        }
    };
}