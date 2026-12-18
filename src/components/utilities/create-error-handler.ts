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

import { ENUM_ERROR_MESSAGES, ENUM_IGNORED_ERRORS } from "@enums/errors.enum"

import { Logger } from "@utilities/logger"

export const CreateErrorHandler = (): void => {
    process.on('uncaughtException', (error: { code?: string }) => {
        let lMessage = error instanceof Error ? error.stack ?? error.message : String(error);
        let lErrorCode = error?.code ?? `UNKNOWN_ERROR`
        const cStackTraceLines = lMessage
            .split('\n')
            .map((lLine) => lLine.replace(/.*(?:dist[\\/]+)((?:[^\\/]+[\\/])*[^\\/]+\.cjs):(\d+:\d+)/, (_match, lPath, lLocation) => `dist/${lPath.replace(/[\\/]/g, '/')}:${lLocation}`))
            .filter((lLine) => lLine.includes('dist/') && /\.cjs:\d+:\d+/.test(lLine))
            .map((lLine) => lLine.replace(/\)?$/, ''));
        
        if (ENUM_IGNORED_ERRORS.includes(lErrorCode) || ENUM_IGNORED_ERRORS.some((lError) => lMessage.includes(lError))) {
            return 
        }

        for (const [lKey, lValue] of Object.entries(ENUM_ERROR_MESSAGES)) {
            if (lMessage.includes(lKey)) {
                lErrorCode = `CUSTOM_ERROR`
                lMessage = lValue
                break
            }
        }

        console.log(`\n`.repeat(10));
        Logger({
            Type: `ERROR`,
            Message: `An uncaught exception occurred, please report this issue to the development team via GitHub (https://github.com/AtmosphericX/event-product-parser/issues)\n\nTraces: ${cStackTraceLines.length > 0 ? cStackTraceLines.join(', ') : 'No stack trace available'}\n\n[${lErrorCode}]: ${lMessage}`
        });
    });
}