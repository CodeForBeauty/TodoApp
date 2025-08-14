import { Text, View, Pressable } from "react-native";
import { Link } from "react-router-native";
import { SelectList } from "react-native-dropdown-select-list";

import { Status, TaskData } from "./TaskData";
import { statusString, statusFromString } from "./utils";
import { formatDate } from "./utils";
import styles from "./styles";

const Task = ({
  data,
  onDelete,
  onStatusChange,
}: {
  data: TaskData;
  onDelete: (index: number) => void;
  onStatusChange: (status: Status, index: number) => void;
}) => {
  const statusList = ["In Progress", "Completed", "Cancelled"];
  return (
    <View style={styles.container}>
      <View style={styles.outlined}>
        <Text style={{ ...styles.text }}>{data.title}</Text>
        <Text style={{ ...styles.text }}>{data.description}</Text>
        <Text style={{ ...styles.text }}>At: {data.location}</Text>
        <Text style={{ ...styles.text }}>
          Execution: {formatDate(data.execDate)}
        </Text>
        <Text style={{ ...styles.text }}>
          Created: {formatDate(data.createdDate)}
        </Text>
      </View>
      <SelectList
        setSelected={(val: string) =>
          onStatusChange(statusFromString(val), data.id)
        }
        placeholder={statusString(data.status)}
        data={statusList}
        search={false}
        boxStyles={{ ...styles.textInput, marginBottom: 0 }}
        dropdownStyles={{ ...styles.textInput, marginTop: 0 }}
        inputStyles={{ ...styles.text, ...styles.buttonText }}
        dropdownTextStyles={{ ...styles.text, ...styles.buttonText }}
      />
      <View style={styles.containerH}>
        <Link to="/" style={{ ...styles.text, ...styles.button }}>
          <Text style={{ ...styles.text, ...styles.buttonText }}>back</Text>
        </Link>
        <Pressable
          onPress={() => onDelete(data.id)}
          style={{ ...styles.text, ...styles.button }}
        >
          <Text style={{ ...styles.text, ...styles.buttonText }}>delete</Text>
        </Pressable>
      </View>
    </View>
  );
};

export default Task;
