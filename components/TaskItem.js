import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function TaskItem({ task, onDelete, onEdit, onToggle }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedText, setEditedText] = useState(task.text);

  const handleSave = () => {
    onEdit(task.id, editedText);
    setIsEditing(false);
  };

  return (
    <View style={styles.row}>
      <TouchableOpacity onPress={onToggle}>
        <Ionicons
          name={task.done ? "checkbox" : "square-outline"}
          size={24}
          color={task.done ? "green" : "gray"}
        />
      </TouchableOpacity>

      {isEditing ? (
        <TextInput
          style={styles.input}
          value={editedText}
          onChangeText={setEditedText}
          onBlur={handleSave}
          autoFocus
        />
      ) : (
        <Text
          style={[
            styles.text,
            task.done && { textDecorationLine: "line-through", color: "gray" },
          ]}
        >
          {task.text}
        </Text>
      )}

      <TouchableOpacity onPress={() => setIsEditing(!isEditing)}>
        <Ionicons name="pencil" size={20} color="orange" />
      </TouchableOpacity>

      <TouchableOpacity onPress={onDelete}>
        <Ionicons name="trash" size={20} color="red" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    width: "100%",
    paddingVertical: 8,
    paddingHorizontal: 10,
  },
  text: { flex: 1, marginHorizontal: 10, fontSize: 16 },
  input: {
    flex: 1,
    borderBottomWidth: 1,
    borderColor: "#aaa",
    marginHorizontal: 10,
    fontSize: 16,
  },
});
