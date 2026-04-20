"use client";

import { useState } from "react";
import VenueMap, { MockTable } from "@/components/VenueMap";
import { useSession, signIn, signOut } from "next-auth/react";
import CoffeeQueue from "./CoffeeQueue";

export default function HomeClient({ tables }: { tables: MockTable[] }) {
  const { data: session, status } = useSession();
  const [highlighted, setHighlighted] = useState<string | null>(tables.length > 0 ? tables[0].id : null);
  const [loading, setLoading] = useState(false);

  const requestSupport = async () => {
    if (!highlighted) return;
    setLoading(true);
    
    try {
      const res = await fetch("/api/support", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tableId: highlighted })
      });
      const data = await res.json();
      
      if (!res.ok) {
        alert(data.error || "Failed to request support");
      } else {
        alert(`Support requested for ${tables.find(t => t.id === highlighted)?.name}! ${data.message}`);
      }
    } catch {
      alert("Error reaching support API");
    } finally {
      setLoading(false);
    }
  };

  if (status === "loading") {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  if (!session) {
    return (
      <main className="min-h-screen flex flex-col items-center justify-center p-8 bg-[var(--background)]">
        <div className="glass-panel p-12 flex flex-col items-center gap-6 max-w-md w-full text-center">
          <h1 className="text-4xl font-bold tracking-tight text-[var(--color-google-blue)]">PromptFlow AI</h1>
          <p className="text-[var(--foreground)] opacity-80">Login with your Google Account to access the venue systems.</p>
          <button 
            onClick={() => signIn("google")}
            className="flex items-center gap-3 bg-white text-black px-6 py-3 rounded-lg font-bold shadow-md hover:bg-gray-100 transition-colors border border-gray-200 w-full justify-center"
          >
            {/* Google G icon */}
            <svg viewBox="0 0 24 24" width="24" height="24" xmlns="http://www.w3.org/2000/svg">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
            Continue with Google
          </button>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen p-8 flex flex-col items-center justify-start font-sans relative">
      <div className="max-w-5xl w-full flex flex-col gap-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <h1 className="text-4xl font-bold tracking-tight text-[var(--color-google-blue)]">PromptFlow AI</h1>
            <p className="text-[var(--foreground)] opacity-80 mt-2">Physical Event Friction Reduction Layer</p>
          </div>
          
          <div className="flex flex-col gap-2 items-end">
             <div className="text-sm opacity-80 flex items-center gap-2">
                 Logged in as <b>{session.user?.name}</b>
                 <button onClick={() => signOut()} className="text-[var(--color-google-red)] text-xs underline">Logout</button>
             </div>
             <div className="glass-panel px-6 py-4 rounded-xl flex items-center justify-between gap-6">
                <div>
                  <p className="text-sm font-medium opacity-80">Selected Table</p>
                  <p className="font-bold text-lg">{tables.find(t => t.id === highlighted)?.name || "None"}</p>
                </div>
                <button 
                  className="bg-[var(--color-google-red)] hover:bg-[#d93025] text-white px-6 py-3 rounded-lg font-bold shadow-lg transition-transform active:scale-95 disabled:opacity-50"
                  onClick={requestSupport}
                  disabled={!highlighted || loading}
                >
                  {loading ? "Pinging..." : "Ping for Help"}
                </button>
              </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <VenueMap 
              tables={tables} 
              highlightTableID={highlighted} 
              onTableClick={(id) => setHighlighted(id)} 
            />
          </div>
          <div className="lg:col-span-1">
             <CoffeeQueue 
               userName={session.user?.name || "Anonymous hacker"} 
               userEmail={session.user?.email || "anonymous@hackai.com"}
             />
          </div>
        </div>
      </div>
    </main>
  );
}
