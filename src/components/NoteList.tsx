import { Note } from "../types";

interface NoteListProps {
  notes: Note[];
  onDelete: (id: string) => void;
}

function NoteList({ notes, onDelete }: NoteListProps) {
  console.log("NoteList rendered");

  return (
    <div className="note-list">
      {notes.length === 0 ? (
        <p className="empty-state">No notes yet. Add one above!</p>
      ) : (
        notes.map((note) => (
          <div key={note.id} className="note-item">
            <p>{note.text}</p>
            <small>{note.createdAt.toLocaleDateString()}</small>
            <button onClick={() => onDelete(note.id)}>Delete</button>
          </div>
        ))
      )}
    </div>
  );
}

export default NoteList;
