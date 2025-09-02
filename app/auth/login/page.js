"use client";
import { useState } from "react";
import { login } from "@/lib/api";
import { useAuth } from "@/store/useAuth";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const { login: loginStore } = useAuth();
  const router = useRouter();

  const handleLogin = async () => {
    try {
      const data = await login(username, password);
      loginStore(data.access_token, username);
      router.push("/portfolio");
    } catch {
      alert("Login failed");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-100">
      <div className="bg-white p-8 rounded-2xl shadow w-80">
        <h2 className="text-xl font-bold mb-4">Login</h2>
        <input
          className="w-full mb-2 p-2 border rounded"
          placeholder="Username"
          onChange={(e) => setUsername(e.target.value)}
        />
        <input
          type="password"
          className="w-full mb-4 p-2 border rounded"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />
        <button
          onClick={handleLogin}
          className="w-full bg-blue-600 text-white p-2 rounded-lg"
        >
          Login
        </button>
        <div>
          <p className="text-sm text-gray-600 mt-3">
            Don't have an account? {" "}
            <a href="/auth/register" className="text-blue-600 underline">
              Register here
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
