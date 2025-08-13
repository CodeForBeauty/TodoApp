export enum Status {
  InProgress,
  Completed,
  Cancelled,
}

export type TaskData = {
  title: string;
  description: string;
  createdTime: Date;
  execTime: Date;
  location: string;
  status: Status;
};
