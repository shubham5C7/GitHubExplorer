import React from "react";
import { useTheme } from "../App";

export const UserResult = ({ users, onSelect }) => {
  const { dark } = useTheme();

  if (!users?.length) {
    return (
      <p className="text-sm text-gray-500 mt-2">No Users Found</p>
    );
  }

  return (
    <div className="mt-4 flex flex-col gap-3">
      {users.map((user) => (
        <div
          key={user.id}
          onClick={() => onSelect(user)}
          className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer ${
            dark ? "bg-gray-800 hover:bg-gray-900" : "bg-gray-200 hover:bg-gray-300"
          }`}
        >
          <img
            src={user.avatar_url}
            className="w-12 h-12 rounded-full"
            alt={user.login}
          />

          <div>
            <div className="font-medium">{user.login}</div>
            <div className="text-xs text-gray-500">{user.html_url}</div>
          </div>
        </div>
      ))}
    </div>
  );
};