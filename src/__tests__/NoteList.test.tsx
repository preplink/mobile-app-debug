import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import NoteList from "../components/NoteList";

describe("NoteList Component", () => {
  test("should show empty state when no notes", () => {
    const mockOnDelete = jest.fn();

    render(<NoteList notes={[]} onDelete={mockOnDelete} />);

    expect(
      screen.getByText("No notes yet. Add one above!")
    ).toBeInTheDocument();
  });

  test("should display all notes", () => {
    const mockOnDelete = jest.fn();
    const notes = [
      { id: "1", text: "First note", createdAt: new Date() },
      { id: "2", text: "Second note", createdAt: new Date() },
    ];

    render(<NoteList notes={notes} onDelete={mockOnDelete} />);

    expect(screen.getByText("First note")).toBeInTheDocument();
    expect(screen.getByText("Second note")).toBeInTheDocument();
  });

  test("should call onDelete with correct id when delete button clicked", async () => {
    const mockOnDelete = jest.fn();
    const notes = [
      { id: "note-123", text: "Delete me", createdAt: new Date() },
    ];

    render(<NoteList notes={notes} onDelete={mockOnDelete} />);

    const deleteButton = screen.getByText("Delete");
    await userEvent.click(deleteButton);

    expect(mockOnDelete).toHaveBeenCalledWith("note-123");
  });
});
