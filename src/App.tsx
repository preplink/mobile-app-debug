import { useEffect, useState } from "react";
import { Note } from "./types";
import NoteList from "./components/NoteList";
import AddNote from "./components/AddNote";
import { loadNotes, saveNotes } from "./utils/storage";
import SearchBar from "./components/SearchBar";
import { Capacitor } from "@capacitor/core";

function App() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    loadNotes().then(setNotes);
  }, []);

  useEffect(() => {
    saveNotes(notes);
  }, [notes]);

  const deleteNote = (id: string) => {
    setNotes((prev) => prev.filter((note) => note.id !== id));
  };

  const filteredNotes = notes.filter((note) =>
    note.text.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const isMobile =
    Capacitor.getPlatform() === "ios" || Capacitor.getPlatform() === "android";

  return (
    <div className="app">
      <h1 className={`${isMobile ? "header-text" : ""}`}>Quick Notes</h1>

      <AddNote notes={notes} setNotes={setNotes} />
      <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
      <NoteList notes={filteredNotes} onDelete={deleteNote} />
    </div>
  );
}

export default App;
