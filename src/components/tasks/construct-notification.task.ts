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

import type { TYPE_EVENT } from "types/product.type"

import { Bootstrap } from "@bootstrap"
import { CreateFetchRequest } from "@utilities/create-fetch-request"
import { Logger } from "@utilities/logger"
import { DebugTimer } from "@classes/debug-timer"

interface CONSTRUCT_NOTIFICATION_OPTIONS { 
    Product: TYPE_EVENT
    Message: string
    Topic: string
}

export const ConstructNotification = async ({ Product, Message, Topic}: CONSTRUCT_NOTIFICATION_OPTIONS): Promise<void> => {
    using _ = new DebugTimer(`ConstructNotification:${Topic}`);
    
    const { NTFY } = Bootstrap.Settings.Integrations;
    const { MediaDirectories, Credentials, DefaultServer, Enabled } = NTFY;
    const { Username, Password } = Credentials;
    
    if (!Enabled) return Logger({ 
        Type: `ERROR`, 
        Message: `NTFY integration is not enabled, please enable it in the configuration file to use this feature.` 
    });

    const { properties, geometry } = Product;
    const { event, status, parameters, components, attachments, tracking } = properties;
    const { tags } = parameters;

    const cTimestamp = new Date().getTime();
    const cFileStructure = `${event}_${components?.tracking}`;
    const cGeneratedImages = MediaDirectories.Graphics ? { link: `${MediaDirectories.Graphics}/${cFileStructure}.png` } : undefined;
    const cSPCGraphics = attachments?.find(lAttachment => lAttachment.name.includes(`Image: `))
    const cNodeNames = tracking?.nodes?.map(lNode => lNode.inside && lNode.id ? String(lNode.id) : null).filter(Boolean);
    const cTopics = [Product ? `GLOBAL` : null, Topic, ...(tracking?.filtered ? [`${Topic}-LOCAL`, ...cNodeNames.map(lNodeName => `${Topic}-LOCAL-${lNodeName.toUpperCase().replace(/\s+/g, "_")}`)] : [])].filter(Boolean);
    
    const cActions = [
        ...(MediaDirectories.Audio ? [{
            action: `view`,
            label: `Play Content`,
            url: `${MediaDirectories.Audio}/${cFileStructure}.wav?unix=${cTimestamp}`
        }] : []),
        ...(MediaDirectories.Products ? [{
            action: `view`,
            label: `View Product`,
            url: `${MediaDirectories.Products}/${cFileStructure}.txt?unix=${cTimestamp}`
        }] : []),
        ...(cSPCGraphics ? [{
            action: `view`,
            label: `View Graphic`,
            url: `${cSPCGraphics.link}?unix=${cTimestamp}`
        }] : []),
        ...[{
            action: `copy`,
            label: `Copy Product`,
            value: `${event} (${status})\n\n${Message}\nTags: ${tags?.join(",") ?? "---"}`
        }]
    ]
    

    const cHeaders = { 
        Title: `${event} (${status})`,
        Tags: tags?.join(",") ?? `---`,
        Priority: "5",
        ...(cGeneratedImages && geometry && { Attach: `${cGeneratedImages.link}?unix=${cTimestamp}` }),
        ...(cActions.length > 0 && { Actions: JSON.stringify(cActions) })
    }
    const cAuthentication = Username && Password ? { Username, Password } : null;
    
    const cCallPush = async (lTopic: string) => {
        const { ErrorOccured, StatusCode } = await CreateFetchRequest({
            Destination: `${DefaultServer.replace(/\/$/, "")}/${lTopic}`,
            Timeout: 5e3,
            Method: `POST`,
            Headers: cHeaders,
            Body: Message,
            ...(cAuthentication && { Authentication: cAuthentication })
        })
        if (ErrorOccured) { 
            Logger({ 
                Type: `ERROR`, 
                Message: `Failed to send notification to topic '${lTopic}' (Status: ${StatusCode})`
            })
        }
    }

    await Promise.all([...new Set(cTopics)].map(cCallPush));
}