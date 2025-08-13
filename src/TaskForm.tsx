import { TextInput } from "react-native";
import { useFormik, useFormikContext } from "formik";
import { TaskData, Status } from "./TaskData";
import DatePicker from "react-native-date-picker";

const initialValues: TaskData = {
  title: "Title",
  description: "Description",
  createdTime: new Date(),
  execTime: new Date(),
  location: "",
  status: Status.InProgress,
};

const TaskForm = ({ onSubmit }: { onSubmit: (values: TaskData) => void }) => {
  const formik = useFormik({
    initialValues,
    onSubmit,
  });

  return (
    <div>
      <TextInput
        placeholder="Title"
        value={formik.values.title}
        onChangeText={formik.handleChange("title")}
      />
      <TextInput
        placeholder="Description"
        value={formik.values.description}
        onChangeText={formik.handleChange("description")}
      />
      <DatePicker
        date={formik.values.execTime}
        onDateChange={(date) => formik.setFieldValue("execTime", date)}
      />
      <TextInput
        placeholder="Location"
        value={formik.values.location}
        onChangeText={formik.handleChange("location")}
      />
    </div>
  );
};

export default TaskForm;
