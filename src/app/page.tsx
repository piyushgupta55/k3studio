import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-zinc-950 text-white p-4">
      <div className="absolute top-0 w-full h-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-zinc-800/40 via-zinc-950 to-zinc-950 -z-10" />

      <div className="text-center space-y-8 p-12 max-w-3xl rounded-3xl bg-zinc-900/50 border border-zinc-800 backdrop-blur-sm shadow-2xl">
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
          k3studio AutoDM
        </h1>

        <p className="text-xl md:text-2xl text-zinc-400 max-w-xl mx-auto leading-relaxed">
          The ultimate Instagram automation SaaS. Grow your audience with personalized direct messages on autopilot.
        </p>

        <div className="pt-8">
          <Link
            href="/dashboard"
            className="inline-flex items-center justify-center px-8 py-4 text-lg font-medium text-white transition-all duration-200 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full hover:from-purple-500 hover:to-pink-500 hover:shadow-lg hover:-translate-y-1 hover:shadow-purple-500/25"
          >
            Connect Instagram
          </Link>
        </div>
      </div>

      <footer className="absolute bottom-8 text-zinc-500 text-sm">
        &copy; {new Date().getFullYear()} k3studio. All rights reserved. • <Link href="/privacy" className="hover:text-zinc-300 transition-colors">Privacy Policy</Link>
      </footer>
    </main>
  );
}
