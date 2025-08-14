import AsyncStorage from "@react-native-async-storage/async-storage";
import { TaskData } from "./TaskData";

const getTasks = async (): Promise<TaskData[]> => {
  try {
    const value = await AsyncStorage.getItem("tasks");
    if (value == null) {
      return [];
    }
    const tasks: TaskData[] = JSON.parse(value);
    return tasks.map<TaskData>((task, index) => {
      return {
        ...task,
        id: index,
        execDate: new Date(task.execDate),
        createdDate: new Date(task.createdDate),
      };
    });
  } catch (error) {
    console.error("getTasks failed with error: ", error);
    return [];
  }
};

// Returns false if error has been thrown
const setTasks = async (tasks: TaskData[]): Promise<boolean> => {
  try {
    await AsyncStorage.setItem("tasks", JSON.stringify(tasks));
    return true;
  } catch (error) {
    console.error("setTasks failed with error: ", error);
    return false;
  }
};

const clearTasks = async (): Promise<boolean> => {
  try {
    await AsyncStorage.removeItem("tasks");
    return true;
  } catch (error) {
    console.error("clearTasks failed with error: ", error);
    return false;
  }
};

export default { getTasks, setTasks, clearTasks };
