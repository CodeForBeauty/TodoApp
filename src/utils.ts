import { Status } from "./TaskData";

export const formatDate = (date: Date): string => {
  return `${date.getFullYear()}/${
    date.getMonth() + 1
  }/${date.getDay()} ${date.getHours()}:${date.getMinutes()}`;
};

export enum SortType {
  createdDate,
  execDate,
  status,
}

export const statusString = (status: Status): string => {
  switch (status) {
    case Status.InProgress:
      return "In Progress";
    case Status.Completed:
      return "Completed";
    case Status.Cancelled:
      return "Cancelled";
    default:
      return "";
  }
};

export const statusFromString = (status: string): Status => {
  switch (status) {
    case "In Progress":
      return Status.InProgress;
    case "Completed":
      return Status.Completed;
    case "Cancelled":
      return Status.Cancelled;
    default:
      return Status.InProgress;
  }
};
