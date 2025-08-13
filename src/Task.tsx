import { TaskData } from "./TaskData";
import { Text } from "react-native";

const Task = ({ data }: { data: TaskData }) => {
  return (
    <div>
      <Text>{data.title}</Text>
      <Text>{data.description}</Text>
      <Text>{data.execTime.toString()}</Text>
      <Text>{data.location}</Text>
    </div>
  );
};

export default Task;
