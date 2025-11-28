import { Note } from "../types";
import { Capacitor } from "@capacitor/core";
import { Storage } from "@capacitor/storage";

const isMobile =
  Capacitor.getPlatform() === "ios" || Capacitor.getPlatform() === "android";

export async function saveNotes(notes: any[]) {
  if (isMobile) {
    await Storage.set({ key: "notes", value: JSON.stringify(notes) });
  } else {
    localStorage.setItem("notes", JSON.stringify(notes));
  }
}

export async function loadNotes(): Promise<Note[]> {
  if (isMobile) {
    const result = await Storage.get({ key: "notes" });
    if (!result.value) return [];

    const parsedNotes = JSON.parse(result.value) as Note[];
    return parsedNotes.map((note) => ({
      ...note,
      createdAt: new Date(note.createdAt),
    }));
  } else {
    const stored = localStorage.getItem("notes");
    if (!stored) return [];

    const parsedNotes = JSON.parse(stored) as Note[];
    return parsedNotes.map((note) => ({
      ...note,
      createdAt: new Date(note.createdAt),
    }));
  }
}
