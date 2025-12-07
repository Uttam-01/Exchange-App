import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-neutral-950 text-white flex flex-col items-center justify-center p-8">
      <main className="flex flex-col gap-8 row-start-2 items-center sm:items-start text-center sm:text-left max-w-2xl">
        <h1 className="text-5xl font-bold tracking-tighter bg-gradient-to-r from-blue-400 to-purple-500 text-transparent bg-clip-text">
          Nexus Exchange
        </h1>
        <p className="text-lg text-neutral-400">
          The next generation high-frequency trading platform.
          Blazing fast execution matched by a C++ engine.
        </p>
        <div className="flex gap-4 items-center flex-col sm:flex-row">
          <Link
            href="/auth/register"
            className="rounded-full border border-solid border-transparent transition-colors flex items-center justify-center bg-blue-600 text-white gap-2 hover:bg-blue-700 text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5"
          >
            Get Started
          </Link>
          <Link
            href="/auth/login"
            className="rounded-full border border-solid border-neutral-700 transition-colors flex items-center justify-center bg-transparent text-white hover:bg-neutral-800 text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5"
          >
            Log In
          </Link>
        </div>
      </main>
      <footer className="row-start-3 flex gap-6 flex-wrap items-center justify-center mt-12 text-neutral-600 text-sm">
        <p>© 2024 Nexus Exchange. All rights reserved.</p>
      </footer>
    </div>
  );
}
