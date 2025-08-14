import { View, Text, TextInput } from "react-native";
import styles from "./styles";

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

export default InputField;
