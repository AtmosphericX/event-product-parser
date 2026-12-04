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

import type { TYPE_VTEC } from "types/valid-time-event.type"
import { ENUM_REGULAR_EXPRESSIONS } from "@enums/regex.enum"
import { ENUM_VTEC_PRODUCTS } from "@enum-valid-time-event/products.enum"
import { ENUM_VTEC_STATUS } from "@enum-valid-time-event/status.enum"
import { ENUM_VTEC_ACTIONS } from "@enum-valid-time-event/actions.enum"
import { ENUM_VTEC_TYPES } from "@enum-valid-time-event/types.enum"

import { ConstructClassTimer } from "@utilities/construct-class-timer";

interface GET_OPTIONS { 
    Message?: string 
    ReturnOne?: boolean
}

interface GET_EXPIRY_DATE_OPTIONS { 
    VTEC: string 
}

export class ValidTimeEventCodeParsing { 
    private pMessage: string;
    private pReturnOne: boolean;

    public constructor({ Message, ReturnOne }: GET_OPTIONS) {
        this.pMessage = Message;
        this.pReturnOne = ReturnOne ?? false;
        return this;
    }

    @ConstructClassTimer
    public GetReferences({ Message = this.pMessage, ReturnOne = this.pReturnOne }: GET_OPTIONS): TYPE_VTEC[] | TYPE_VTEC | null {
        if (!Message) return null;
        const cCollection: TYPE_VTEC[] = []
        const cRegex = Message.match(ENUM_REGULAR_EXPRESSIONS.VTEC) ?? [];
        for (const cVTEC of cRegex) { 
            const cExpiryDate = this.GetExpiryDate({ VTEC: cVTEC });
            const [cType, cStatus, cOffice, cProduct, cAction, cCode] = cVTEC.split(`.`);
            cCollection.push({
                Raw: cVTEC,
                Product: ENUM_VTEC_TYPES[cType] ?? `Unknown Product Type`,
                Name: `${ENUM_VTEC_PRODUCTS[cProduct]} ${ENUM_VTEC_ACTIONS[cAction]}`,
                Status: ENUM_VTEC_STATUS[cStatus] ?? `Unknown Status Type`,
                Office: cOffice,
                Expires: new Date(cExpiryDate),
                Watch: {
                    SPC: (cAction == `A` || cAction == `Y`) && (cProduct == `TO` || cProduct == `SV`),
                    NHC: (cAction == `A` || cAction == `Y`) && (cProduct == `HU` || cProduct == `TR`),
                    Status: [`KWNS`, `KNHC`].includes(cOffice)
                },
                Tracking: `${cOffice}.${cProduct}.${cAction}.${cCode}`,
            });
        }
        if (ReturnOne) {
            return cCollection?.[0] ?? null;
        }
        return cCollection;
    }

    @ConstructClassTimer
    public GetExpiryDate({ VTEC }: GET_EXPIRY_DATE_OPTIONS): string {
        const cSub = VTEC.split(`.`);
        const cDates = cSub[6]?.split(`-`);
        const isInvalid = cDates?.[1] == `000000T0000Z`;

        if (isInvalid) return null

        const cGetYear = new Date().getFullYear().toString().substring(0, 2);
        const cGetDayMonth = `${cDates[1].substring(0, 2)}-${cDates[1].substring(2, 4)}-${cDates[1].substring(4, 6)}`;
        const cGetTime = `${cDates[1].substring(7, 9)}:${cDates[1].substring(9, 11)}:00`
        const cGetDate = new Date(`${cGetYear}${cGetDayMonth}T${cGetTime}`);
        const cLocalTime = new Date(new Date(cGetDate).getTime() - 4 * 60 * 60000);
        return [
            `${cLocalTime.getFullYear()}-`,
            `${this.CreatePadding(cLocalTime.getMonth() + 1)}-`,
            `${this.CreatePadding(cLocalTime.getDate())}T`,
            `${this.CreatePadding(cLocalTime.getHours())}:`,
            `${this.CreatePadding(cLocalTime.getMinutes())}:00.000-04:00`
        ].join(``);  
    }

    private CreatePadding(cNumber: number): string { 
        return cNumber.toString().padStart(2, `0`);
    }
}