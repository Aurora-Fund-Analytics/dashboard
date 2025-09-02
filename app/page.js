import Navbar from "@/components/Navbar";
import Link from "next/link";

export default function Home() {
  return (
    <main>
      <Navbar />
      <div className="p-10 text-center">
        <h1 className="text-4xl font-bold">Welcome to Stock Trader</h1>
        <p className="text-gray-600 mt-2">
          <Link href="/auth/login" className="text-blue-600">Login</Link> to start trading
        </p>
      </div>
    </main>
  );
}
