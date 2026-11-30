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

import { TYPE_HVTEC } from "Types.Components/HyrdrolicValidTimeEventCode"
import { ENUM_REGULAR_EXPRESSIONS } from "@Enums/RegularExpressions"
import { ENUM_FLOOD_SEVERITY } from "@Enums.Flooding/FloodSeverity"
import { ENUM_FLOOD_CAUSES } from "@Enums.Flooding/FloodCauses"
import { ENUM_FLOOD_RECORDS } from "@Enums.Flooding/FloodRecords"
import { ConstructClassTimer } from "@Components.Utilities/ConstructClassTimer";

interface GET_OPTIONS { 
    Message?: string 
    ReturnOne?: boolean
}

export class HydrolicValidTimeCodeParsing { 
    private pMessage: string;
    
    public constructor({ Message }: GET_OPTIONS) {
        this.pMessage = Message;
        return this;
    }

    @ConstructClassTimer
    public GetReferences({ Message = this.pMessage, ReturnOne = false }: GET_OPTIONS): TYPE_HVTEC[] | TYPE_HVTEC | null {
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