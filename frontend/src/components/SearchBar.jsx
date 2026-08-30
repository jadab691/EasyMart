import { Search, X } from "lucide-react";
import { useState } from "react";

export default function SearchBar() {
  const [search, setSearch] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();

    if (!search.trim()) return;

    console.log("Searching for:", search);
  };

  return (
    <form
      onSubmit={handleSearch}
      className="flex w-full max-w-xl items-center"
    >
      <div className="flex h-11 w-full items-center rounded-full border border-gray-200 bg-gray-50 px-4 transition focus-within:border-[#6086EC] focus-within:bg-white focus-within:ring-2 focus-within:ring-[#6086EC]/20">

        <Search
          size={19}
          className="shrink-0 text-gray-400"
        />

        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search products, brands and categories..."
          className="ml-3 w-full bg-transparent text-sm text-[#1F1A1B] outline-none placeholder:text-gray-400"
        />

        {search && (
          <button
            type="button"
            onClick={() => setSearch("")}
            className="mr-2 text-gray-400 transition hover:text-[#1F1A1B]"
          >
            <X size={17} />
          </button>
        )}

        <button
          type="submit"
          className="hidden rounded-full bg-[#1F1A1B] px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-[#6086EC] sm:block"
        >
          Search
        </button>
      </div>
    </form>
  );
}

