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

import { Logger } from "@utilities/logger"

export class DebugTimer { 
    public tick: number;
    public message: string;

    public constructor(title: string = `Unknown Debug Timer`) {
        this.tick = performance.now();
        this.message = title;
    }

    public async onDebuggingFinish(): Promise<void> {
        await Promise.resolve(
            Logger({ 
                Type: `DEBUG`, 
                Message: `[${(Math.round((performance.now() - this.tick) * 100) / 100).toFixed(1)}ms] ${this.message}` 
            })
        );
    }

    public [Symbol.dispose](): void { 
        void this.onDebuggingFinish();
    }

    public static wrap<TArgs extends any[], TReturn>(Title: string, fn: (...args: TArgs) => Promise<TReturn> | TReturn): (...args: TArgs) => Promise<TReturn> {
        return async (...args: TArgs): Promise<TReturn> => {
            const cTimer = new DebugTimer(Title);
            try {
                return await fn(...args);
            } finally {
                await cTimer.onDebuggingFinish();
            }
        };
    }
}