import { StyleSheet } from "react-native";
import theme from "./theme";

const styles = StyleSheet.create({
  container: {
    width: "100%",
    padding: 15,
    fontSize: theme.font.secondarySize,
    backgroundColor: theme.colors.tertiary,
  },
  text: {
    fontSize: theme.font.secondarySize,
    color: theme.textColors.primary,
    padding: 4,
  },
  textInput: {
    borderColor: theme.colors.primary,
    backgroundColor: theme.colors.secondary,
    borderRadius: 5,
    borderWidth: 2,
    padding: 5,
    color: theme.textColors.inverted,
  },
  requireText: {
    color: "#b10202",
  },
  button: {
    backgroundColor: theme.colors.primary,
    margin: 8,
    padding: 8,
    borderColor: theme.colors.secondary,
    borderWidth: 2,
    borderRadius: 7,
  },
  buttonText: {
    color: theme.textColors.inverted,
  },
  containerH: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  outlined: {
    borderRadius: 5,
    borderColor: theme.colors.primary,
    borderWidth: 2,
    margin: 5,
    padding: 5,
  },
});

export default styles;
