import { useState } from "react";
import { Note } from "../types";

interface AddNoteProps {
  notes: Note[];
  setNotes: React.Dispatch<React.SetStateAction<Note[]>>;
}

function AddNote({ notes, setNotes }: AddNoteProps) {
  const [input, setInput] = useState("");

  const addNote = () => {
    if (!input.trim()) return;

    const newNote: Note = {
      id: Date.now().toString(),
      text: input,
      createdAt: new Date(),
    };

    setNotes([...notes, newNote]);
    setInput("");
  };
  return (
    <div className="add-note">
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && addNote()}
        placeholder="Type a note..."
      />
      <button onClick={addNote}>Add Note</button>
    </div>
  );
}

export default AddNote;
