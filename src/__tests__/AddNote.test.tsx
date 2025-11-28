import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import AddNote from "../components/AddNote";

describe("AddNote Component", () => {
  test("should not add empty notes", async () => {
    const mockSetNotes = jest.fn();
    const notes: any[] = [];

    render(<AddNote notes={notes} setNotes={mockSetNotes} />);

    const addButton = screen.getByText("Add Note");
    await userEvent.click(addButton);

    expect(mockSetNotes).not.toHaveBeenCalled();
  });

  test("should add a note when input has text", async () => {
    const mockSetNotes = jest.fn();
    const notes: any[] = [];

    render(<AddNote notes={notes} setNotes={mockSetNotes} />);

    const input = screen.getByPlaceholderText("Type a note...");
    const addButton = screen.getByText("Add Note");

    await userEvent.type(input, "My test note");
    await userEvent.click(addButton);

    expect(mockSetNotes).toHaveBeenCalledTimes(1);

    // Check that the function was called with an array containing our note
    const calledWith = mockSetNotes.mock.calls[0][0];
    expect(calledWith).toHaveLength(1);
    expect(calledWith[0].text).toBe("My test note");
  });

  test("should clear input after adding note", async () => {
    const mockSetNotes = jest.fn();
    const notes: any[] = [];

    render(<AddNote notes={notes} setNotes={mockSetNotes} />);

    const input = screen.getByPlaceholderText("Type a note...");
    const addButton = screen.getByText("Add Note");

    await userEvent.type(input, "Clear me");
    await userEvent.click(addButton);

    expect(input).toHaveValue("");
  });
});
