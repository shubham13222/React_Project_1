export type TaskStatus = 
| "Todo"
| "in-progress"
| "Done";

export interface Task {
    id: number;
    title: string;
    status: string;
}