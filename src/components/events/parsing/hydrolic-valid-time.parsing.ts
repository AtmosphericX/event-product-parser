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

import type { TYPE_HVTEC } from "types/hydrolic-valid-time-event.type"
import { ENUM_REGULAR_EXPRESSIONS } from "@enums/regex.enum"
import { ENUM_FLOOD_SEVERITY } from "@enum-hydrologic-time-event/serverity.enum"
import { ENUM_FLOOD_CAUSES } from "@enum-hydrologic-time-event/causes.enum"
import { ENUM_FLOOD_RECORDS } from "@enum-hydrologic-time-event/records.enum"

import { ConstructClassTimer } from "@utilities/construct-class-timer";

interface GET_OPTIONS { 
    Message?: string 
    ReturnOne?: boolean
}

export class HydrolicValidTimeCodeParsing { 
    private message: string;
    private return_one: boolean;
    
    public constructor({ Message, ReturnOne = false }: GET_OPTIONS) {
        this.message = Message;
        this.return_one = ReturnOne;
        return this;
    }

    @ConstructClassTimer
    public GetReferences({ Message = this.message, ReturnOne = this.return_one }: GET_OPTIONS): TYPE_HVTEC[] | TYPE_HVTEC | null {
        if (!Message) return null;
        const cCollection: TYPE_HVTEC[] = []
        const cRegex = Message.match(ENUM_REGULAR_EXPRESSIONS.HVTEC) ?? [];
        for (const cHVTEC of cRegex) { 
            const [_, cSeverity, cCause, __, ___, ____, cRecord] = cHVTEC.split(`.`); 
            cCollection.push({
                Raw: cHVTEC,
                Severity: ENUM_FLOOD_SEVERITY[cSeverity] ?? `Unknown Severity`,
                Cause: ENUM_FLOOD_CAUSES[cCause] ?? `Unknown Cause`,
                Record: ENUM_FLOOD_RECORDS[cRecord] ?? `Unknown Record`
            });
        }
        if (ReturnOne) {
            return cCollection.length > 0 ? cCollection[0] : null;
        }
        return cCollection;
    }
}