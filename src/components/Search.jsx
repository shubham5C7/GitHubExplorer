import React, { useEffect, useState } from "react";
import { useTheme } from "../App";
import { BsSearch } from "react-icons/bs";
import { UserResult } from "./UserResult";
import { RepoList } from "./RepoList";

const STORED_PER_PAGE = 4;

export const Search = () => {
  const { dark } = useTheme();

  const [query, setQuery] = useState("");
  const [debouncing, setDebouncing] = useState(false);

  const [storedUsers, setStoredUsers] = useState([]);
  const [storedPage, setStoredPage] = useState(1);

  const [selectedUser, setSelectedUser] = useState(null);
  const [repos, setRepos] = useState([]);

  const [repoLoading, setRepoLoading] = useState(false);
  const [repoError, setRepoError] = useState(null);

  const storedTotalPages = Math.ceil(storedUsers.length / STORED_PER_PAGE);

  const pagedStored = storedUsers.slice(
    (storedPage - 1) * STORED_PER_PAGE,
    storedPage * STORED_PER_PAGE
  );

  // FETCH USERS 
  const fetchUsers = async (searchQuery) => {
    try {
      const res = await fetch(
        `https://api.github.com/search/users?q=${searchQuery}&per_page=100`
      );

      if (res.status === 403) {
        console.warn("Rate limit hit");
        return;
      }

      if (!res.ok) throw new Error("Failed to fetch users");

      const data = await res.json();
      const fetched = data.items || [];

      console.log(fetched,"fetched")
      setStoredUsers(fetched);
      setStoredPage(1);
    } catch (err) {
      console.error(err);
    }
  };


  useEffect(() => {
    if (!query.trim()) {
      setDebouncing(false);
      return;
    }

    setDebouncing(true);

    const timer = setTimeout(() => {
      setDebouncing(false);
      fetchUsers(query);
    }, 500);

    return () => clearTimeout(timer);
  }, [query]);

  
  const handleSelectUser = async (user) => {
    setSelectedUser(user);
    setRepos([]);
    setRepoError(null);
    setRepoLoading(true);

    try {
      const res = await fetch(
        `https://api.github.com/users/${user.login}/repos?per_page=100`
      );

      if (!res.ok) throw new Error("Failed to fetch repositories");

      const data = await res.json();
      console.log(data,"data repo")
      setRepos(data);
    } catch (err) {
      setRepoError(err.message);
    } finally {
      setRepoLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-8 flex flex-col gap-2">
      {/* SEARCH BOX */}
      <div
        className={`flex items-center gap-3 px-4 py-3 rounded-xl border shadow-2xl ${
          dark
            ? "bg-[#2e2e30] border-[#333538] text-white"
            : "bg-white border-[#d0d7de] text-black"
        }`}
      >
        <BsSearch className="text-[#8b949e]" size={16} />

        <input
          className="bg-transparent outline-none flex-1 text-sm"
          placeholder="Search GitHub users..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      {debouncing && (
        <span className="text-xs text-[#8b949e] ml-1">Searching...</span>
      )}

      {/* USERS LIST */}
      {!selectedUser && storedUsers.length > 0 && (
        <div className="mt-6">
          <div className="flex justify-between items-center mb-2">
            <span className="text-xl font-bold">Search Results</span>
            <span className="text-xs text-gray-500">
              {storedUsers.length} users
            </span>
          </div>

          <UserResult users={pagedStored} onSelect={handleSelectUser} />

          {/* PAGINATION */}
          {storedTotalPages > 1 && (
            <div className="flex gap-2 justify-center mt-4 flex-wrap">
              <button
                disabled={storedPage === 1}
                onClick={() => setStoredPage((p) => p - 1)}
                className="px-3 py-1 bg-blue-700 text-white rounded disabled:opacity-40"
              >
                Prev
              </button>

              {[...Array(storedTotalPages)].map((_, i) => (
                <button
                  key={i}
                  onClick={() => setStoredPage(i + 1)}
                  className={`px-3 py-1 rounded ${
                    storedPage === i + 1
                      ? "bg-blue-600 text-black"
                      : "bg-gray-300"
                  }`}
                >
                  {i + 1}
                </button>
              ))}

              <button
                disabled={storedPage === storedTotalPages}
                onClick={() => setStoredPage((p) => p + 1)}
                className="px-3 py-1 bg-blue-700 text-white rounded disabled:opacity-40"
              >
                Next
              </button>
            </div>
          )}
        </div>
      )}

      {/* REPOS */}
      {selectedUser && (
        <RepoList
          user={selectedUser}
          repos={repos}
          loading={repoLoading}
          error={repoError}
          onBack={() => {
            setSelectedUser(null);
            setRepos([]);
            setRepoError(null);
          }}
        />
      )}
    </div>
  );
};