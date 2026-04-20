"use client";

import { motion } from "framer-motion";
import { Monitor, Coffee, Info } from "lucide-react";

export interface MockTable {
  id: string;
  name: string;
  x: number;
  y: number;
}

interface VenueMapProps {
  tables: MockTable[];
  highlightTableID?: string | null;
  onTableClick?: (id: string) => void;
}

export default function VenueMap({ tables, highlightTableID, onTableClick }: VenueMapProps) {
  return (
    <div className="relative w-full aspect-video bg-[var(--surface)] rounded-2xl overflow-hidden glass-panel flex items-center justify-center p-8 border border-[var(--border)] shadow-lg">
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, var(--foreground) 1px, transparent 0)', backgroundSize: '32px 32px' }} />
      
      {/* Amenities (Static) */}
      <div className="absolute top-8 left-8 flex items-center gap-2 bg-[var(--color-google-yellow)]/10 text-[var(--color-google-yellow)] px-4 py-2 rounded-full font-medium">
        <Coffee size={20} />
        <span>Coffee Station</span>
      </div>
      <div className="absolute bottom-8 right-8 flex items-center gap-2 bg-[var(--color-google-blue)]/10 text-[var(--color-google-blue)] px-4 py-2 rounded-full font-medium">
        <Info size={20} />
        <span>Support Desk</span>
      </div>

      <div className="relative w-full h-full max-w-4xl mx-auto border-2 border-[var(--color-google-blue)]/20 rounded-xl">
        {tables.map((table) => {
          const isHighlighted = table.id === highlightTableID;
          
          return (
            <motion.div
              key={table.id}
              className={`absolute flex flex-col items-center justify-center cursor-pointer transition-colors ${
                isHighlighted ? "z-10" : "z-0 hover:opacity-80"
              }`}
              style={{
                left: `${table.x}%`,
                top: `${table.y}%`,
                transform: 'translate(-50%, -50%)',
              }}
              onClick={() => onTableClick?.(table.id)}
              whileHover={{ scale: 1.1 }}
            >
              <div className="relative">
                {isHighlighted && (
                  <motion.div
                    className="absolute inset-0 bg-[var(--color-google-red)] rounded-full blur-xl opacity-50"
                    animate={{
                      scale: [1, 1.5, 1],
                      opacity: [0.5, 0.8, 0.5],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />
                )}
                
                <div 
                  className={`w-12 h-12 rounded-lg flex items-center justify-center shadow-md border ${
                    isHighlighted 
                      ? "bg-[var(--color-google-red)] text-white border-[var(--color-google-red)]" 
                      : "bg-white dark:bg-[#3c4043] text-[var(--foreground)] border-[var(--border)]"
                  }`}
                >
                  <Monitor size={24} />
                </div>
              </div>
              <span className={`mt-2 text-xs font-semibold px-2 py-1 rounded-md ${
                isHighlighted ? "bg-[var(--color-google-red)] text-white" : "bg-[var(--surface)] text-[var(--foreground)]"
              }`}>
                {table.name}
              </span>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
