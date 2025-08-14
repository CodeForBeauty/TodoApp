export enum Status {
  InProgress,
  Completed,
  Cancelled,
}

export type TaskData = {
  id: number,
  title: string;
  description: string;
  createdDate: Date;
  execDate: Date;
  location: string;
  status: Status;
};
