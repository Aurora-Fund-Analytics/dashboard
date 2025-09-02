"use client";
import { useAuth } from "@/store/useAuth";

export default function Navbar() {
  const { username, logout } = useAuth();

  return (
    <nav className="w-full p-4 bg-gray-900 text-white flex justify-between items-center">
      <h1 className="text-xl font-bold">📈 Stock Trader</h1>
      {username ? (
        <div className="flex gap-4 items-center">
          <span>Hello, {username}</span>
          <button
            className="bg-red-600 px-3 py-1 rounded"
            onClick={logout}
          >
            Logout
          </button>
        </div>
      ) : null}
    </nav>
  );
}
