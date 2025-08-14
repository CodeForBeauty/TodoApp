import { FlatList, Pressable, Text, View, Image } from "react-native";
import { Link } from "react-router-native";
import { SelectList } from "react-native-dropdown-select-list";

import { TaskData } from "./TaskData";
import { SortType, statusString } from "./utils";
import { formatDate } from "./utils";
import styles from "./styles";
import theme from "./theme";

const TaskElem = ({
  data,
  onDelete,
}: {
  data: TaskData;
  onDelete: (index: number) => void;
}) => {
  return (
    <Link to={`/${data.id}`}>
      <View
        style={{ ...styles.outlined, backgroundColor: theme.colors.secondary }}
      >
        <View style={styles.containerH}>
          <Text style={{ ...styles.text, ...styles.buttonText }}>
            {data.title}
          </Text>
          <Text style={{ ...styles.text, ...styles.buttonText }}>
            {statusString(data.status)}
          </Text>
        </View>
        <Text style={{ ...styles.text, ...styles.buttonText }}>
          Execution: {formatDate(data.execDate)}
        </Text>
        <Pressable
          onPress={() => onDelete(data.id)}
          style={{ ...styles.button, marginLeft: "auto" }}
        >
          <Text style={{ ...styles.text, ...styles.buttonText }}>delete</Text>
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
  let tasksSorted = [...tasks];
  
  switch (sortType) {
    case SortType.createdDate:
      tasksSorted.sort((a, b) =>
        a.createdDate <= b.createdDate ? sortOrder : -sortOrder
    );
    break;
    case SortType.execDate:
      tasksSorted.sort((a, b) =>
        a.execDate <= b.execDate ? sortOrder : -sortOrder
    );
    break;
    case SortType.status:
      tasksSorted.sort((a, b) =>
        a.status <= b.status ? -sortOrder : sortOrder
    );
    break;
  }

  return (
    <>
      <View style={{ ...styles.containerH, justifyContent: "flex-start" }}>
        <SelectList
          setSelected={(val: string) =>
            onChangeSortType(sortTypeFromString(val))
          }
          data={sortTypes}
          placeholder={sortTypes[sortType]}
          search={false}
          boxStyles={{ ...styles.textInput, marginBottom: 0 }}
          dropdownStyles={{ ...styles.textInput, marginTop: 0 }}
          inputStyles={{ ...styles.text, ...styles.buttonText }}
          dropdownTextStyles={{ ...styles.text, ...styles.buttonText }}
        />
        <Pressable onPress={onToggleSortAsc}>
          <Image
            source={
              isAsc
                ? require("../assets/ArrowUp.png")
                : require("../assets/ArrowDown.png")
            }
            style={{ height: 40, width: 30, resizeMode: "stretch", margin: 4 }}
          />
        </Pressable>
      </View>
      <Link
        to="/add"
        style={{
          ...styles.text,
          ...styles.button,
          marginLeft: "auto",
          marginRight: "auto",
        }}
      >
        <Text style={{ ...styles.text, ...styles.buttonText }}>add task</Text>
      </Link>
      <FlatList
        data={tasksSorted}
        renderItem={({ item, index }) => (
          <TaskElem data={item} onDelete={onDelete} />
        )}
        keyExtractor={(item) => item.id.toString()}
        style={{ ...styles.outlined, margin: 0, padding: 8 }}
      />
    </>
  );
};

export default TaskList;
