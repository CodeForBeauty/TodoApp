import { NativeRouter, useNavigate } from "react-router-native";
import { Routes, Route, Navigate } from "react-router-native";
import { useMatch } from "react-router-native";
import { StyleSheet, View } from "react-native";
import { useEffect, useState } from "react";

import TaskList from "./TaskList";
import TaskForm from "./TaskForm";
import { Status, TaskData } from "./TaskData";
import Task from "./Task";
import storage from "./storage";
import { SortType } from "./utils";

export default function Main() {
  const [isAsc, setIsAsc] = useState(false);
  const [sortType, setSortType] = useState(SortType.createdDate);
  const [tasks, setTasks] = useState(new Array<TaskData>());
  const navigate = useNavigate();
  const match = useMatch("/:id");
  const currIndex = match != null ? Number(match.params.id) : 0;
  const currTask = tasks[currIndex];

  useEffect(() => {
    storage.getTasks().then((tasksList) =>
      setTasks(
        tasksList.map<TaskData>((task, index) => {
          return {
            ...task,
            id: index,
            execDate: new Date(task.execDate),
            createdDate: new Date(task.createdDate),
          };
        })
      )
    );
  }, []);

  const handleAddTask = (task: TaskData) => {
    const newTasks = tasks.concat({ ...task, id: tasks.length });
    setTasks(newTasks);
    storage.setTasks(newTasks);
    navigate("/");
  };

  const handleRemoveTask = (index: number) => {
    const newTasks = tasks
      .filter((task, taskIndex) => taskIndex !== index)
      .map((task, index) => {
        return { ...task, id: index };
      });
    setTasks(newTasks);
    storage.setTasks(newTasks);
    navigate("/");
  };

  const handleChangeStatus = (status: Status, index: number) => {
    const newTasks = tasks.map((task, taskIndex) =>
      taskIndex !== index ? task : { ...task, status }
    );
    setTasks(newTasks);
    storage.setTasks(newTasks);
  };

  return (
    <View style={styles.container}>
      <Routes>
        <Route
          path="/"
          element={
            <TaskList
              tasks={tasks}
              sortType={sortType}
              isAsc={isAsc}
              onDelete={handleRemoveTask}
              onChangeSortType={(type: SortType) => setSortType(type)}
              onToggleSortAsc={() => setIsAsc(!isAsc)}
            />
          }
        />
        <Route path="/add" element={<TaskForm onSubmit={handleAddTask} />} />
        <Route
          path="/:id"
          element={
            <Task
              data={currTask}
              onDelete={handleRemoveTask}
              onStatusChange={handleChangeStatus}
            />
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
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
