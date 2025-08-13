import { FlatList } from "react-native";
import Task from "./Task";
import { Status, TaskData } from "./TaskData";

const tasks: TaskData[] = [
  {
    title: "Test",
    description: "Test Desc",
    createdTime: new Date(),
    execTime: new Date(),
    location: "Test location",
    status: Status.InProgress,
  },
  {
    title: "Test 1",
    description: "Test Desc 1",
    createdTime: new Date(),
    execTime: new Date(),
    location: "Test location 1",
    status: Status.InProgress,
  },
  {
    title: "Test 2",
    description: "Test Desc 2",
    createdTime: new Date(),
    execTime: new Date(),
    location: "Test location 2",
    status: Status.InProgress,
  },
];

const TaskList = ({ tasks }: { tasks: TaskData[] }) => {
  return (
    <FlatList
      data={tasks}
      renderItem={({ item }: { item: TaskData }) => <Task data={item}></Task>}
    />
  );
};

export default TaskList;
