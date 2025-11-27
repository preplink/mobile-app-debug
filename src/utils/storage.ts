import { Note } from "../types";

export const loadNotes = (): Note[] => {
  const notes = localStorage.getItem("notes");
  if (!notes) return [];

  try {
    const parsedNotes = JSON.parse(notes) as Note[];

    return parsedNotes.map((note) => ({
      ...note,
      createdAt: new Date(note.createdAt),
    }));
  } catch {
    return [];
  }
};
