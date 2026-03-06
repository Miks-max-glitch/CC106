import React from "react";
import { Pressable, Text, View } from "react-native";
import { Note } from "../../hooks/useNotes";
import styles from "../../styles/IndexStyle";

type NoteItemProps = {
  item: Note;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
};

export default function NoteItem({ item, onToggle, onDelete }: NoteItemProps) {
  return (
    <View style={styles.itemRow}>
      <Pressable style={styles.checkbox} onPress={() => onToggle(item.id)}>
        <Text style={{ fontWeight: "800" }}>{item.done ? "✓" : ""}</Text>
      </Pressable>

      <Text style={[styles.itemText, item.done && styles.itemDone]}>
        {item.text}
      </Text>

      <Pressable style={styles.delBtn} onPress={() => onDelete(item.id)}>
        <Text style={{ color: "white", fontWeight: "700" }}>DEL</Text>
      </Pressable>
    </View>
  );
}