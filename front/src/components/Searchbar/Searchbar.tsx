"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

const Searchbar = () => {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState<string>("");

  const cleanSearchQuery = (query: string) => {
    return decodeURIComponent(query)
      .replace(/[^a-zA-Z0-9\s]/g, "")
      .trim();
  };

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (searchQuery.length) {
      const cleanedQuery = cleanSearchQuery(searchQuery);

      if (cleanedQuery.length) {
        router.push(`/products/${cleanedQuery}`);
      } else {
        alert("Nada por buscar");
      }
    }
    setSearchQuery("");
  };

  return (
    <form
      className="flex flex-row gap-2 items-center justify-center outline-black border-2 p-2 bg-neutral-200 rounded-2xl"
      onSubmit={handleSearch}
    >
      <input
        className="outline-none"
        placeholder="Buscar por nombre..."
        onChange={(e) => setSearchQuery(e.target.value)}
        value={searchQuery}
      ></input>
      <button type="submit">
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M21 21L15 15M17 10C17 13.866 13.866 17 10 17C6.13401 17 3 13.866 3 10C3 6.13401 6.13401 3 10 3C13.866 3 17 6.13401 17 10Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
    </form>
  );
};

export default Searchbar;
