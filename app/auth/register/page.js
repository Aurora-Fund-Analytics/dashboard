"use client";
import { useState } from "react";
import { register } from "@/lib/api";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const [username, setUsername] = useState("");
  const [fullName, setFullName] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleRegister = async () => {
    try {
      await register(username, password, fullName);
      alert("Registration successful! You can now log in.");
      router.push("/auth/login");
    } catch {
      alert("Registration failed. Please try again.");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-100">
      <div className="bg-white p-8 rounded-2xl shadow w-80">
        <h2 className="text-xl font-bold mb-4">Register</h2>
        
        <input
          className="w-full mb-2 p-2 border rounded"
          placeholder="Full Name"
          onChange={(e) => setFullName(e.target.value)}
        />
        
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
          onClick={handleRegister}
          className="w-full bg-green-600 text-white p-2 rounded-lg"
        >
          Register
        </button>

        <p className="text-sm text-gray-600 mt-3">
          Already have an account?{" "}
          <a href="/login" className="text-blue-600 underline">
            Login here
          </a>
        </p>
      </div>
    </div>
  );
}
