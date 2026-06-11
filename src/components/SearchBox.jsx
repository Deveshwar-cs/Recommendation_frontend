import {useState} from "react";

const SearchBox = ({onSearch, loading}) => {
  const [query, setQuery] = useState("");

  const handleSubmit = () => {
    if (!query.trim()) return;
    onSearch(query);
  };

  return (
    <div>
      <input
        type="text"
        placeholder="I want a phone under $500"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      <button onClick={handleSubmit} disabled={loading}>
        {loading ? "Searching..." : "Get Recommendations"}
      </button>
    </div>
  );
};

export default SearchBox;
