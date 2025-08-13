import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View } from "react-native";
import TaskList from "./src/TaskList";
import TaskForm from "./src/TaskForm";
import { TaskData } from "./src/TaskData";
import { useEffect, useState } from "react";
import storage from "./src/storage";

export default function App() {
  const [tasks, setTasks] = useState(new Array<TaskData>());

  useEffect(() => {
    storage.getTasks().then((tasksList) => setTasks(tasksList));
  }, []);

  const handleAddTask = (task: TaskData) => {
    setTasks(tasks.concat(task));
    console.log(tasks);
  };

  return (
    <View style={styles.container}>
      <TaskList tasks={tasks}></TaskList>
      <TaskForm onSubmit={handleAddTask} />
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
});
