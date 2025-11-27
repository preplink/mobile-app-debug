import { useEffect, useState } from "react";
import { Note } from "./types";
import NoteList from "./components/NoteList";
import AddNote from "./components/AddNote";
import { loadNotes } from "./utils/storage";

function App() {
  const [notes, setNotes] = useState<Note[]>(loadNotes);

  useEffect(() => {
    saveNotes();
  }, [notes]);

  /* BUG 4: State Management - Wrong deletion logic */
  const deleteNote = (id: string) => {
    // 🐛 This deletes by index, not by id!
    setNotes((prev) => prev.filter((note) => note.id !== id));
  };

  /* BUG 5: Storage - Not actually persisting to localStorage */
  const saveNotes = () => {
    // 🐛 This function is never called!
    localStorage.setItem("notes", JSON.stringify(notes));
  };

  return (
    <div className="app">
      <h1>Quick Notes</h1>

      <AddNote notes={notes} setNotes={setNotes} />

      {/* BUG 1: Performance - NoteList re-renders on every input change */}
      <NoteList notes={notes} onDelete={deleteNote} />
    </div>
  );
}

export default App;
