"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

interface HealthData {
  status: string;
  service: string;
  python_version?: string;
}

interface HelloData {
  message: string;
  framework: string;
  status: string;
  python_version: string;
}

interface EchoResponse {
  received: string;
  status: string;
  uppercase: string;
  character_count: number;
}

export default function Home() {
  const [helloData, setHelloData] = useState<HelloData | null>(null);
  const [healthData, setHealthData] = useState<HealthData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Echo test state
  const [inputMessage, setInputMessage] = useState("Hello from React Frontend!");
  const [echoResult, setEchoResult] = useState<EchoResponse | null>(null);
  const [echoLoading, setEchoLoading] = useState(false);

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        const [helloRes, healthRes] = await Promise.all([
          fetch("/api/py/hello"),
          fetch("/api/py/health"),
        ]);

        if (!helloRes.ok || !healthRes.ok) {
          throw new Error("Failed to connect to Python backend");
        }

        const helloJson: HelloData = await helloRes.json();
        const healthJson: HealthData = await healthRes.json();

        setHelloData(helloJson);
        setHealthData(healthJson);
        setError(null);
      } catch (err: unknown) {
        setError(
          err instanceof Error
            ? err.message
            : "Could not reach Python API. Ensure FastAPI server is running."
        );
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  const handleEcho = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMessage.trim()) return;

    try {
      setEchoLoading(true);
      const res = await fetch("/api/py/echo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: inputMessage }),
      });

      if (!res.ok) {
        throw new Error("Echo request failed");
      }

      const data: EchoResponse = await res.json();
      setEchoResult(data);
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : "Error contacting Python backend");
    } finally {
      setEchoLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center justify-between p-6 sm:p-12 font-sans">
      <header className="w-full max-w-4xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-800 pb-6 mb-8">
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="bg-white hover:bg-slate-100 px-3 py-1.5 rounded-xl transition-all shadow-xs flex items-center"
          >
            <Image
              src="/logo/logo.svg"
              alt="Medical Image Analysis Logo"
              width={140}
              height={36}
              priority
              className="h-7 w-auto object-contain"
            />
          </Link>
          <div className="hidden sm:flex items-center gap-2">
            <span className="text-slate-600">•</span>
            <span className="text-xs text-slate-400 font-medium">
              Medical Image Analysis Suite
            </span>
          </div>
        </div>
        <div className="flex items-center gap-2.5">
          <a
            href="/auth/login"
            className="text-xs font-semibold bg-[#1E4D38] hover:bg-[#163B2B] text-white px-3.5 py-1.5 rounded-full transition-colors"
          >
            Sign In ↗
          </a>
          <a
            href="/auth/signup"
            className="text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 px-3.5 py-1.5 rounded-full transition-colors border border-slate-700"
          >
            Sign Up
          </a>
          <a
            href="/auth/forgot-password"
            className="text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 px-3.5 py-1.5 rounded-full transition-colors border border-slate-700"
          >
            Forgot Password
          </a>
        </div>
      </header>

      <main className="w-full max-w-4xl flex-1 flex flex-col gap-8">
        {/* Architecture Badges */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold uppercase text-sky-400">Frontend Stack</span>
              <span className="text-xs bg-sky-500/10 text-sky-400 px-2 py-0.5 rounded">React 19</span>
            </div>
            <h2 className="text-lg font-bold text-white mb-2">Next.js App Router</h2>
            <p className="text-sm text-slate-400">
              Scaffolded with <code className="bg-slate-800 px-1.5 py-0.5 rounded text-sky-300">npx create-next-app@latest</code>,
              using React, TypeScript, and Tailwind CSS.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold uppercase text-emerald-400">Backend Stack</span>
              <span className="text-xs bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded">Python 3</span>
            </div>
            <h2 className="text-lg font-bold text-white mb-2">FastAPI Serverless</h2>
            <p className="text-sm text-slate-400">
              Entry point at <code className="bg-slate-800 px-1.5 py-0.5 rounded text-emerald-300">api/index.py</code>,
              auto-detected by Vercel serverless runtime with CORS and Pydantic validation.
            </p>
          </div>
        </div>

        {/* Backend Status Box */}
        <section className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800">
          <h2 className="text-base font-semibold text-slate-200 mb-4 flex items-center justify-between">
            <span>Python Backend Connection Status</span>
            {loading ? (
              <span className="text-xs text-amber-400">Connecting...</span>
            ) : error ? (
              <span className="text-xs text-rose-400">Disconnected</span>
            ) : (
              <span className="text-xs text-emerald-400">Connected ✓</span>
            )}
          </h2>

          {loading ? (
            <p className="text-sm text-slate-400">Testing connection to /api/py/hello...</p>
          ) : error ? (
            <div className="p-4 rounded-xl bg-rose-950/40 border border-rose-800/50 text-rose-300 text-sm">
              <p className="font-semibold mb-1">Backend not detected on /api/py</p>
              <p className="text-xs opacity-90">{error}</p>
              <p className="text-xs mt-3 text-slate-400">
                To test locally, run: <code className="text-rose-200 bg-slate-900 px-1.5 py-0.5 rounded">npm run dev:all</code>
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-3 bg-slate-950/80 rounded-xl border border-slate-800">
                  <p className="text-xs text-slate-500">Backend Response</p>
                  <p className="text-sm font-medium text-emerald-300 truncate">{helloData?.message}</p>
                </div>
                <div className="p-3 bg-slate-950/80 rounded-xl border border-slate-800">
                  <p className="text-xs text-slate-500">Framework</p>
                  <p className="text-sm font-medium text-white">{helloData?.framework}</p>
                </div>
                <div className="p-3 bg-slate-950/80 rounded-xl border border-slate-800">
                  <p className="text-xs text-slate-500">Python Version</p>
                  <p className="text-sm font-medium text-white">{healthData?.python_version || helloData?.python_version || "3.x"}</p>
                </div>
              </div>
            </div>
          )}
        </section>

        {/* Live Interactive Test */}
        <section className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800">
          <h2 className="text-base font-semibold text-slate-200 mb-2">Live Backend Interaction (POST /api/py/echo)</h2>
          <p className="text-xs text-slate-400 mb-4">
            Send a payload from this React component to the Python backend to verify full bi-directional communication.
          </p>

          <form onSubmit={handleEcho} className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              placeholder="Type a message to send to Python..."
              className="flex-1 bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-sky-500 transition-colors"
            />
            <button
              type="submit"
              disabled={echoLoading}
              className="px-5 py-2.5 bg-sky-600 hover:bg-sky-500 disabled:opacity-50 text-white text-sm font-medium rounded-xl transition-colors shrink-0"
            >
              {echoLoading ? "Sending..." : "Send to Python"}
            </button>
          </form>

          {echoResult && (
            <div className="mt-4 p-4 rounded-xl bg-slate-950 border border-slate-800">
              <p className="text-xs font-semibold text-slate-400 mb-2 uppercase tracking-wide">
                FastAPI Pydantic Response
              </p>
              <pre className="text-xs text-emerald-400 font-mono overflow-x-auto p-2 bg-slate-900 rounded-lg">
                {JSON.stringify(echoResult, null, 2)}
              </pre>
            </div>
          )}
        </section>

        {/* Quick Links & Documentation */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-800/80 text-sm text-slate-400">
          <div className="flex items-center gap-4">
            <a
              href="/api/py/docs"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sky-400 hover:underline flex items-center gap-1.5 text-xs font-medium"
            >
              Swagger API Docs (/api/py/docs) ↗
            </a>
            <a
              href="/api/py/hello"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sky-400 hover:underline flex items-center gap-1.5 text-xs font-medium"
            >
              Raw API Endpoint (/api/py/hello) ↗
            </a>
          </div>
          <p className="text-xs text-slate-500">
            Deploy with <code className="text-slate-300">vercel deploy</code> or push to GitHub
          </p>
        </div>
      </main>

      <footer className="w-full max-w-4xl text-center text-xs text-slate-500 mt-12">
        Built with Next.js & React • Python FastAPI Backend • Deployment-Ready on Vercel
      </footer>
    </div>
  );
}
