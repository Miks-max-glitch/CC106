import { useEffect, useMemo, useState } from "react";

export type Note = {
  id: string;
  text: string;
  done: boolean;
};

export function useNotes() {
  const [text, setText] = useState("");
  const [notes, setNotes] = useState<Note[]>([
    { id: "1", text: "Learn core RN components", done: false },
    { id: "2", text: "Practice useState + props", done: true },
  ]);

  const doneCount = useMemo(() => {
    return notes.filter((n) => n.done).length;
  }, [notes]);

  useEffect(() => {
    console.log("Notes updated:", notes.length);
  }, [notes]);

  function addNote() {
    const trimmed = text.trim();
    if (!trimmed) return;

    setNotes((prev) => [
      { id: String(Date.now()), text: trimmed, done: false },
      ...prev,
    ]);

    setText("");
  }

  function toggleNote(id: string) {
    setNotes((prev) =>
      prev.map((note) =>
        note.id === id ? { ...note, done: !note.done } : note
      )
    );
  }

  function deleteNote(id: string) {
    setNotes((prev) => prev.filter((note) => note.id !== id));
  }

  return {
    text,
    setText,
    notes,
    doneCount,
    addNote,
    toggleNote,
    deleteNote,
  };
}