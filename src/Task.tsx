import { Status, TaskData } from "./TaskData";
import { statusString, statusFromString } from "./utils";
import { Text, View, Pressable } from "react-native";
import { Link } from "react-router-native";
import { SelectList } from "react-native-dropdown-select-list";
import { formatDate } from "./utils";

const Task = ({
  data,
  onDelete,
  onStatusChange,
}: {
  data: TaskData;
  onDelete: (index: number) => void;
  onStatusChange: (status: Status, index: number) => void;
}) => {
  const statusList = [
    "In Progress",
    "Completed",
    "Cancelled"
  ]
  return (
    <View>
      <Text>{data.title}</Text>
      <Text>{data.description}</Text>
      <Text>{formatDate(data.createdDate)}</Text>
      <Text>{formatDate(data.execDate)}</Text>
      <Text>{data.location}</Text>
      <SelectList
        setSelected={(val: string) => onStatusChange(statusFromString(val), data.id)}
        placeholder={statusString(data.status)}
        data={statusList}
        search={false}
      />
      <Pressable onPress={() => onDelete(data.id)}>
        <Text>delete</Text>
      </Pressable>
      <Link to="/">
        <Text>back</Text>
      </Link>
    </View>
  );
};

export default Task;
