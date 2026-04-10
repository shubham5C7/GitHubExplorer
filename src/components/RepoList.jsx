import React, { useMemo, useState } from "react";
import { useTheme } from "../App";
import { AiOutlineStar } from "react-icons/ai";
import { BiGitRepoForked } from "react-icons/bi";

export const RepoList = ({ user, repos, loading, error, onBack }) => {
  const { dark } = useTheme();
  const [sortBy, setSortBy] = useState("stars");
  const [filterLang, setFilterLang] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const perPage = 4;

  const allLanguages = useMemo(() => {
    const langs = repos.map((r) => r.language).filter(Boolean);
    return ["All", ...new Set(langs)];
  }, [repos]);

  const displayRepos = useMemo(() => {
    let result = [...repos];

    if (filterLang !== "All") {
      result = result.filter((r) => r.language === filterLang);
    }

    if (sortBy === "stars") {
      result.sort((a, b) => b.stargazers_count - a.stargazers_count);
    } else {
      result.sort((a, b) => b.forks_count - a.forks_count);
    }

    return result;
  }, [repos, filterLang, sortBy]);

  const totalPages = Math.ceil(displayRepos.length / perPage);
  const currentRepos = displayRepos.slice(
    (currentPage - 1) * perPage,
    currentPage * perPage,
  );

  const selectStyle = dark
    ? "bg-[#2e2e30] text-white border-[#444]"
    : "bg-white text-black border-gray-300";

  return (
    <div className="mt-6 flex flex-col gap-4">
      {/* header */}
      <div className="flex items-center gap-3">
        <button
          onClick={onBack}
          className="text-blue-500 hover:underline h-8 px-3 rounded-xl border border-blue-400 text-sm"
        >
           Back
        </button>
        <h2
          className={`text-xl font-bold ${dark ? "text-white" : "text-black"}`}
        >
          {user.full_name}
        </h2>
        <p>{user.description}</p> 
      </div>

      {/* loading */}
      {loading && (
        <p className="text-gray-500 text-sm animate-pulse">Loading repos...</p>
      )}

      {/* error */}
      {error && <p className="text-red-500 text-sm">⚠️ {error}</p>}

      {/* empty */}
      {!loading && !error && repos.length === 0 && (
        <p className="text-gray-500 text-sm">
          This user has no public repositories.
        </p>
      )}

      {/* main content */}
      {!loading && !error && repos.length > 0 && (
        <>
          {/* filter and sort */}
          <div className="flex gap-3 flex-wrap">
            <select
              value={filterLang}
              onChange={(e) => {
                setFilterLang(e.target.value);
                setCurrentPage(1);
              }}
              className={`text-sm px-3 py-2 border rounded-lg outline-none ${selectStyle}`}
            >
              {allLanguages.map((lang) => (
                <option key={lang} value={lang}>
                  {lang}
                </option>
              ))}
            </select>

            <select
              value={sortBy}
              onChange={(e) => {
                setSortBy(e.target.value);
                setCurrentPage(1);
              }}
              className={`text-sm px-3 py-2 border rounded-lg outline-none ${selectStyle}`}
            >
              <option value="stars">Sort by Stars</option>
              <option value="forks">Sort by Forks</option>
            </select>
          </div>

          {/* no match after filter */}
          {currentRepos.length === 0 && (
            <p className="text-gray-500 text-sm">
              No repositories found for "{filterLang}".
            </p>
          )}

          {/* repo cards */}
          {currentRepos.map((repo) => (
            <a
              href={repo.html_url}
              target="_blank"
              rel="noreferrer"
              className={`p-4 rounded-xl border border-transparent flex flex-col gap-2 transition-all duration-200 no-underline ${
                dark
                  ? "bg-gray-800 hover:bg-gray-700"
                  : "bg-gray-100 hover:bg-gray-200"
              }`}
            >
              <div className="flex justify-between items-center">
                <span
                  className={`font-semibold text-sm ${dark ? "text-white" : "text-black"}`}
                >
                  {repo.name}
                </span>
                {repo.language && (
                  <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full">
                    {repo.language}
                  </span>
                )}
              </div>

              {repo.description && (
                <p className="text-xs text-gray-500 leading-relaxed">
                  {repo.description}
                </p>
              )}

              <div className="flex gap-4 text-xs text-gray-500 mt-1">
                <span className="flex items-center gap-1">
                  <AiOutlineStar size={13} /> {repo.stargazers_count}
                </span>
                <span className="flex items-center gap-1">
                  <BiGitRepoForked size={13} /> {repo.forks_count}
                </span>
              </div>
            </a>
          ))}

          {/* pagination */}
          {totalPages > 1 && (
            <div className="flex gap-2 justify-center mt-3 flex-wrap">
              <button
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((p) => p - 1)}
                className="px-3 py-1 bg-blue-700 text-white rounded disabled:opacity-40 text-sm"
              >
                Prev
              </button>

              {Array.from({ length: totalPages }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentPage(i + 1)}
                  className={`px-3 py-1 rounded text-sm ${
                    currentPage === i + 1
                      ? "bg-blue-500 text-white"
                      : "bg-gray-300 text-black"
                  }`}
                >
                  {i + 1}
                </button>
              ))}

              <button
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage((p) => p + 1)}
                className="px-3 py-1 bg-blue-700 text-white rounded disabled:opacity-40 text-sm"
              >
                Next
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};
