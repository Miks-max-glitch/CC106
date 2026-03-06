import React from "react";
import { FlatList, Pressable, SafeAreaView, Text, TextInput, View } from "react-native";

import Header from "../../components/DashboardHeader";
import NoteItem from "../../components/ui/NoteItem";
import { useNotes } from "../../hooks/useNotes";
import styles from "../../styles/IndexStyle";

export default function App() {
  const {
    text,
    setText,
    notes,
    doneCount,
    addNote,
    toggleNote,
    deleteNote,
  } = useNotes();

  return (
    <SafeAreaView style={styles.page}>
      <Header total={notes.length} done={doneCount} />

      <View style={styles.inputRow}>
        <TextInput
          value={text}
          onChangeText={setText}
          placeholder="Type a note..."
          style={styles.input}
        />

        <Pressable style={styles.addBtn} onPress={addNote}>
          <Text style={styles.addBtnText}>ADD</Text>
        </Pressable>
      </View>

      <FlatList
        data={notes}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 30 }}
        renderItem={({ item }) => (
          <NoteItem item={item} onToggle={toggleNote} onDelete={deleteNote} />
        )}
        ListEmptyComponent={
          <Text style={{ marginTop: 16, color: "#555" }}>
            No notes yet. Add one above.
          </Text>
        }
      />
    </SafeAreaView>
  );
}