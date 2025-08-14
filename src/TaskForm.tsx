import { TextInput, Pressable, Text, View } from "react-native";
import { useFormik } from "formik";
import { TaskData, Status } from "./TaskData";
import DatePicker from "react-native-date-picker";
import { Link } from "react-router-native";

const initialValues: TaskData = {
  id: 0,
  title: "Title",
  description: "Description",
  createdDate: new Date(),
  execDate: new Date(),
  location: "",
  status: Status.InProgress,
};

const TaskForm = ({ onSubmit }: { onSubmit: (values: TaskData) => void }) => {
  const formik = useFormik({
    initialValues,
    onSubmit,
  });

  return (
    <View>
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
        date={formik.values.execDate}
        onDateChange={(date) => formik.setFieldValue("execTime", date)}
      />
      <TextInput
        placeholder="Location"
        value={formik.values.location}
        onChangeText={formik.handleChange("location")}
      />
      <Pressable onPress={() => formik.submitForm()}>
        <Text>Create</Text>
      </Pressable>
      <Link to="/">
        <Text>back</Text>
      </Link>
    </View>
  );
};

export default TaskForm;
