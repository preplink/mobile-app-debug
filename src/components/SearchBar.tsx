interface SearchBarProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

function SearchBar({ searchQuery, setSearchQuery }: SearchBarProps) {
  return (
    <div className="search-bar">
      <input
        type="text"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        placeholder="Search notes..."
      />
      {searchQuery && (
        <button onClick={() => setSearchQuery("")} className="clear-btn">
          Clear
        </button>
      )}
    </div>
  );
}

export default SearchBar;
