import { View, Text, StyleSheet } from "react-native";

export default function AboutScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Вторая домашка по React Native</Text>
      <Text style={styles.text}>Реализованы 3 экрана:</Text>
      <Text style={styles.text}>1 - полностью рабочий ToDo,</Text>
      <Text style={styles.text}>2 - Приветствие во время ввода имени,</Text>
      <Text style={styles.text}>3 - Описание проекта</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  text: { fontSize: 18, textAlign: "center", paddingHorizontal: 20 },
});
