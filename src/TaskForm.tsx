import { TextInput, Pressable, Text, View } from "react-native";
import DatePicker from "react-native-date-picker";
import { Link } from "react-router-native";
import { useFormik } from "formik";
import * as yup from "yup";

import { TaskData, Status } from "./TaskData";
import InputField from "./InputField";
import styles from "./styles";

const initialValues: TaskData = {
  id: 0,
  title: "New task",
  description: "",
  createdDate: new Date(),
  execDate: new Date(),
  location: "",
  status: Status.InProgress,
};

const validationSchema = yup.object().shape({
  title: yup.string().required("Title is required"),
  description: yup.string().optional(),
  execDate: yup.date().required("Execution Date is required"),
  location: yup.string().required("Location is required"),
});

const TaskForm = ({ onSubmit }: { onSubmit: (values: TaskData) => void }) => {
  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit,
  });

  return (
    <View style={styles.container}>
      {formik.touched.title && formik.errors.title && (
        <Text style={styles.requireText}>{formik.errors.title}</Text>
      )}
      <InputField
        label="Title"
        value={formik.values.title}
        onChange={formik.handleChange("title")}
      />

      <InputField
        label="Description"
        value={formik.values.description}
        onChange={formik.handleChange("description")}
      />
      <View>
        <Text style={styles.text}>Execution time</Text>
        <DatePicker
          date={formik.values.execDate}
          onDateChange={(date) => formik.setFieldValue("execTime", date)}
        />
      </View>

      {formik.touched.location && formik.errors.location && (
        <Text style={{ ...styles.text, ...styles.requireText }}>
          {formik.errors.location}
        </Text>
      )}
      <InputField
        label="Location"
        value={formik.values.location}
        onChange={formik.handleChange("location")}
      />

      <View style={styles.containerH}>
        <Link to="/" style={{ ...styles.text, ...styles.button }}>
          <Text style={{ ...styles.text, ...styles.buttonText }}>Cancel</Text>
        </Link>
        <Pressable
          onPress={() => formik.submitForm()}
          style={{ ...styles.text, ...styles.button }}
        >
          <Text style={{ ...styles.text, ...styles.buttonText }}>Create</Text>
        </Pressable>
      </View>
    </View>
  );
};

export default TaskForm;
