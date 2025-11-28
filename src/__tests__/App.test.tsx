import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "../App";
import * as storage from "../utils/storage";

jest.mock("../utils/storage");
jest.mock("@capacitor/core", () => ({
  Capacitor: {
    getPlatform: jest.fn(() => "web"),
  },
}));

describe("App Component", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    (storage.loadNotes as jest.Mock).mockResolvedValue([]);
    (storage.saveNotes as jest.Mock).mockResolvedValue(undefined);
  });

  // Bug 5: Storage - Not actually persisting to localStorage
  test("should save notes to storage when notes state changes", async () => {
    render(<App />);

    const input = screen.getByPlaceholderText("Type a note...");
    const addButton = screen.getByText("Add Note");

    await userEvent.type(input, "Test note");
    await userEvent.click(addButton);

    await waitFor(() => {
      expect(storage.saveNotes).toHaveBeenCalled();
    });

    const calls = (storage.saveNotes as jest.Mock).mock.calls;
    const savedNotes = calls[calls.length - 1][0];
    expect(savedNotes).toHaveLength(1);
    expect(savedNotes[0].text).toBe("Test note");
  });

  test("should load notes from storage on mount", async () => {
    const mockNotes = [
      {
        id: "1",
        text: "Loaded note",
        createdAt: new Date("2024-01-01"),
      },
    ];

    (storage.loadNotes as jest.Mock).mockResolvedValue(mockNotes);

    render(<App />);

    await waitFor(() => {
      expect(screen.getByText("Loaded note")).toBeInTheDocument();
    });
  });

  // Bug 4: State Management - Wrong deletion logic
  test("should delete note by id, not by index", async () => {
    const mockNotes = [
      { id: "1", text: "Note 1", createdAt: new Date() },
      { id: "2", text: "Note 2", createdAt: new Date() },
      { id: "3", text: "Note 3", createdAt: new Date() },
    ];

    (storage.loadNotes as jest.Mock).mockResolvedValue(mockNotes);

    render(<App />);

    await waitFor(() => {
      expect(screen.getByText("Note 2")).toBeInTheDocument();
    });

    // Delete the middle note (Note 2)
    const deleteButtons = screen.getAllByText("Delete");
    await userEvent.click(deleteButtons[1]);

    // Note 2 should be gone, but Note 1 and Note 3 should remain
    await waitFor(() => {
      expect(screen.queryByText("Note 2")).not.toBeInTheDocument();
      expect(screen.getByText("Note 1")).toBeInTheDocument();
      expect(screen.getByText("Note 3")).toBeInTheDocument();
    });
  });

  test("should maintain correct notes after multiple deletions", async () => {
    const mockNotes = [
      { id: "1", text: "Keep this", createdAt: new Date() },
      { id: "2", text: "Delete this", createdAt: new Date() },
      { id: "3", text: "Also keep", createdAt: new Date() },
    ];

    (storage.loadNotes as jest.Mock).mockResolvedValue(mockNotes);

    render(<App />);

    await waitFor(() => {
      expect(screen.getByText("Delete this")).toBeInTheDocument();
    });

    // Delete note with id '2'
    const deleteButtons = screen.getAllByText("Delete");
    await userEvent.click(deleteButtons[1]);

    await waitFor(() => {
      expect(screen.queryByText("Delete this")).not.toBeInTheDocument();
    });

    // Verify saveNotes was called with correct remaining notes
    const savedNotes = (storage.saveNotes as jest.Mock).mock.calls.slice(
      -1
    )[0][0];
    expect(savedNotes).toHaveLength(2);
    expect(savedNotes.find((n: any) => n.id === "1")).toBeDefined();
    expect(savedNotes.find((n: any) => n.id === "3")).toBeDefined();
    expect(savedNotes.find((n: any) => n.id === "2")).toBeUndefined();
  });
});
