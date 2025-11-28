# Solution Summary

## Bug 1: State Location - Input State Causing Unnecessary Re-renders  
**Issue:** Input state for adding notes was stored in parent component, triggering re-renders on every input change.  
**Fix:** Moved input state inside the `AddNote` component so that typing doesn’t cause parent or `NoteList` re-renders.  
**Alternative:** Could also optimize with `useCallback` for handlers or split components further, but moving input state was simplest.

---

## Bug 2: Type mismatch - interface expects string
**Issue:** Notes saved to storage had `createdAt` as a string, but the TypeScript interface expected a `Date`. This caused type errors and broken date formatting. 
**Fix:** Updated the `loadNotes` function to parse the stored JSON and convert each `createdAt` string back into a `Date` object.
**Alternative:** Could switch the interface to accept `string | Date`, but normalizing to `Date` keeps the rest of the app cleaner.

---

## Bug 3: UI Bug - Using 100vh breaks on mobile  
**Issue:** Using `min-height: 100vh` caused layout glitches on mobile (especially Android and iOS), where the browser UI affected viewport height and led to content being cut off.
**Fix:** Removed `100vh` and replaced it with a flexible container (`flex: 1`), allowing the layout to adapt naturally on all screen sizes.  
**Alternative:** Could use CSS environment variables like `100dvh`, but broad device support is inconsistent, and removing `vh` entirely was the most reliable option.

---

## Bug 4: State Management - Wrong deletion logic  
**Issue:** Deletion logic was deleting notes by index instead of by unique `id`, causing wrong notes to be removed.  
**Fix:** Updated `deleteNote` function to filter notes by their `id` instead of index.  
**Alternative:** Could have used immutable data structures or libraries like Immer to manage updates more safely.

---

## Bug 5: Storage - Not actually persisting to localStorage  
**Issue:** Although a `saveNotes` function existed, it was never called, so changes were not saved to localStorage.  
**Fix:** Added a `useEffect` hook to call `saveNotes` whenever the `notes` state changes.  
**Alternative:** Could save after each add/delete action explicitly, but `useEffect` provides cleaner centralized persistence.

---

# Additional Notes

- For mobile builds, used Capacitor’s Storage plugin to persist data instead of `localStorage`, falling back to `localStorage` on web.
- To detect mobile platform, used Capacitor’s `getPlatform()` to apply mobile-specific styling.
