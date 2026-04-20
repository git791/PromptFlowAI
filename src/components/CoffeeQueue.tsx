"use client";

import { useEffect, useState } from "react";
import { db } from "@/lib/firebase";
import { collection, addDoc, onSnapshot, query, orderBy, deleteDoc, doc, serverTimestamp } from "firebase/firestore";
import { Coffee } from "lucide-react";

interface QueueItem {
  id: string;
  name: string;
  createdAt: unknown;
}

export default function CoffeeQueue({ userName, userEmail }: { userName: string, userEmail: string }) {
  const [queue, setQueue] = useState<QueueItem[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const q = query(collection(db, "coffeeQueue"), orderBy("createdAt", "asc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const items: any[] = [];
      snapshot.forEach((doc) => {
        items.push({ id: doc.id, ...doc.data() });
      });
      setQueue(items);
    });

    return () => unsubscribe();
  }, []);

  const joinQueue = async () => {
    if (!userEmail) return;
    setLoading(true);
    try {
      await addDoc(collection(db, "coffeeQueue"), {
        name: userName,
        email: userEmail,
        createdAt: serverTimestamp(),
      });
    } catch (e) {
      console.error(e);
      alert("Failed to join queue. Check Firebase rules.");
    } finally {
      setLoading(false);
    }
  };

  const leaveQueue = async (id: string) => {
    try {
      await deleteDoc(doc(db, "coffeeQueue", id));
    } catch (e) {
      console.error(e);
    }
  };

  const isInQueue = queue.find((item: any) => item.email === userEmail);

  return (
    <div className="glass-panel p-6 rounded-2xl w-full flex flex-col gap-4 max-h-[400px] overflow-hidden">
      <div className="flex items-center gap-2 text-[var(--color-google-yellow)] font-bold text-xl">
        <Coffee size={24} />
        <h2>Coffee Queue</h2>
      </div>
      
      <p className="text-sm opacity-80 pb-2 border-b border-[var(--border)]">
        {queue.length} hackers waiting.
      </p>

      <div className="flex-1 overflow-y-auto flex flex-col gap-2">
        {queue.length === 0 ? (
          <div className="text-center text-sm opacity-50 py-4">No one is waiting for coffee.</div>
        ) : (
          queue.map((item: any, index) => (
            <div key={item.id} className={`flex items-center justify-between p-3 rounded-lg border ${item.email === userEmail ? 'bg-[var(--color-google-yellow)]/10 border-[var(--color-google-yellow)]' : 'border-[var(--border)] bg-[var(--surface)]'}`}>
              <div className="flex items-center gap-3">
                <span className="font-mono text-sm font-bold opacity-50">#{index + 1}</span>
                <span className="font-medium text-sm">{item.name}</span>
              </div>
              {item.email === userEmail && (
                <button onClick={() => leaveQueue(item.id)} className="text-xs text-[var(--color-google-red)] underline">
                  Leave
                </button>
              )}
            </div>
          ))
        )}
      </div>

      {!isInQueue && (
        <button 
          onClick={joinQueue}
          disabled={loading}
          className="w-full bg-[var(--color-google-yellow)] hover:bg-[#d49f00] text-black font-bold py-3 rounded-lg mt-2 transition-colors disabled:opacity-50"
        >
          {loading ? "Joining..." : "Join the Queue"}
        </button>
      )}
    </div>
  );
}
