import { saveNotes, loadNotes } from "../utils/storage";

// Clear localStorage before each test
beforeEach(() => {
  localStorage.clear();
});

describe("Storage Utilities - Web Platform", () => {
  test("should save notes to localStorage", async () => {
    const notes = [
      {
        id: "1",
        text: "Test note",
        createdAt: new Date("2024-01-01"),
      },
    ];

    await saveNotes(notes);

    const stored = localStorage.getItem("notes");
    expect(stored).toBeTruthy();

    const parsed = JSON.parse(stored!);
    expect(parsed).toHaveLength(1);
    expect(parsed[0].text).toBe("Test note");
  });

  test("should load notes from localStorage and convert dates", async () => {
    const notesWithStringDates = [
      {
        id: "1",
        text: "Test note",
        createdAt: "2024-01-01T00:00:00.000Z",
      },
    ];

    localStorage.setItem("notes", JSON.stringify(notesWithStringDates));

    const loadedNotes = await loadNotes();

    expect(loadedNotes).toHaveLength(1);
    expect(loadedNotes[0].text).toBe("Test note");
    expect(loadedNotes[0].createdAt).toBeInstanceOf(Date);
  });

  test("should return empty array when nothing is stored", async () => {
    const notes = await loadNotes();
    expect(notes).toEqual([]);
  });
});
