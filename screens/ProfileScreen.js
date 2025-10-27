import { useState } from "react";
import { View, Text, TextInput, StyleSheet } from "react-native";

export default function ProfileScreen() {
  const [name, setName] = useState("");

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Страница профиля</Text>

      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="Введите ваше имя"
          value={name}
          onChangeText={setName}
        />
      </View>

      {name ? <Text style={styles.greeting}>Привет, {name}!</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    padding: 20,
    marginTop: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },
  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    borderRadius: 10,
  },
  greeting: {
    fontSize: 20,
    marginTop: 10,
    color: "#333",
  },
});
