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

export type QUEUE_TASK = () => Promise<void>;

export interface QUEUE_MANAGER_OPTIONS {
    Concurrency?: number;
    Error?: (error: unknown) => void;
}

export class QueueManager {
    private readonly prQueue: QUEUE_TASK[] = [];
    private concurrency: number;
    private running = 0;
    private draining = false;

    public constructor({ Concurrency }: QUEUE_MANAGER_OPTIONS = {}) {
        this.concurrency = Concurrency ?? 1;
    }

    public Enqueue(task: QUEUE_TASK): void {
        this.prQueue.push(task);
        this.DrainTask();
    }

    public SetConcurrency(concurrency: number): void {
        this.concurrency = concurrency;
        this.DrainTask();
    }

    private DrainTask(): void {
        if (this.draining) { return; }
        this.draining = true;
        while (this.running < this.concurrency && this.prQueue.length > 0) {
            const task = this.prQueue.shift();
            if (!task) { continue; }
            this.running++;
            void this.ExecuteTask(task);
        }
        this.draining = false;
    }

    private async ExecuteTask(task: QUEUE_TASK): Promise<void> {
        try {
            await task();
        } catch (_) {
        } finally {
            this.running--;
            this.DrainTask();
        }
    }
}