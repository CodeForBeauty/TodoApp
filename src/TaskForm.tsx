import { TextInput, Pressable, Text, View, StyleSheet } from "react-native";
import { useFormik } from "formik";
import { TaskData, Status } from "./TaskData";
import DatePicker from "react-native-date-picker";
import { Link } from "react-router-native";
import * as yup from "yup";
import theme from "./theme";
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

const InputField = ({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (field: string) => void;
}) => {
  return (
    <View>
      <Text style={styles.text}>{label}</Text>
      <TextInput
        placeholder=""
        value={value}
        onChangeText={onChange}
        style={{ ...styles.text, ...styles.textInput }}
      />
    </View>
  );
};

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
