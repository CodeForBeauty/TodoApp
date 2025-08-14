import { FlatList, Pressable, Text, View, Switch, Image } from "react-native";
import { TaskData } from "./TaskData";
import { SortType, statusString } from "./utils";
import { Link } from "react-router-native";
import { formatDate } from "./utils";
import { SelectList } from "react-native-dropdown-select-list";

const TaskElem = ({
  data,
  onDelete,
}: {
  data: TaskData;
  onDelete: (index: number) => void;
}) => {
  return (
    <Link to={`/${data.id}`}>
      <View>
        <Text>{data.title}</Text>
        <Text>{formatDate(data.execDate)}</Text>
        <Text>{statusString(data.status)}</Text>
        <Pressable onPress={() => onDelete(data.id)}>
          <Text>delete</Text>
        </Pressable>
      </View>
    </Link>
  );
};

const TaskList = ({
  tasks,
  sortType,
  isAsc,
  onDelete,
  onChangeSortType,
  onToggleSortAsc,
}: {
  tasks: TaskData[];
  sortType: SortType;
  isAsc: boolean;
  onDelete: (index: number) => void;
  onChangeSortType: (type: SortType) => void;
  onToggleSortAsc: () => void;
}) => {
  const sortTypes = ["Created Date", "Execution Date", "Status"];
  const sortTypeFromString = (type: string): SortType => {
    switch (type) {
      case "Created Date":
        return SortType.createdDate;
      case "Execution Date":
        return SortType.createdDate;
      case "Status":
        return SortType.status;
      default:
        return SortType.createdDate;
    }
  };

  const sortOrder = isAsc ? 1 : -1;
  let tasksSorted = tasks;
  switch (sortType) {
    case SortType.createdDate:
      tasksSorted = tasks.toSorted((a, b) =>
        a.createdDate <= b.createdDate ? sortOrder : -sortOrder
      );
      break;
    case SortType.execDate:
      tasksSorted = tasks.toSorted((a, b) =>
        a.execDate <= b.execDate ? sortOrder : -sortOrder
      );
      break;
    case SortType.status:
      tasksSorted = tasks.toSorted((a, b) =>
        a.status <= b.status ? -sortOrder : sortOrder
      );
      break;
  }

  return (
    <>
      <Link to="/add">
        <Text>add task</Text>
      </Link>
      <SelectList
        setSelected={(val: string) => onChangeSortType(sortTypeFromString(val))}
        data={sortTypes}
        placeholder={sortTypes[sortType]}
        search={false}
      />
      <Pressable onPress={onToggleSortAsc}>
        <Image
          source={
            isAsc
              ? require("../assets/ArrowUp.png")
              : require("../assets/ArrowDown.png")
          }
        />
      </Pressable>
      <FlatList
        data={tasksSorted}
        renderItem={({ item, index }) => (
          <TaskElem data={item} onDelete={onDelete} />
        )}
        keyExtractor={(item) => item.id.toString()}
      />
    </>
  );
};

export default TaskList;
