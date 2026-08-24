import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Activity, Flame, Wifi, MapPin, ChevronUp, ChevronDown, Sparkles } from 'lucide-react';

export const LivePulseWidget: React.FC = () => {
  const [time, setTime] = useState<string>('');
  const [isExpanded, setIsExpanded] = useState(false);
  const [ping, setPing] = useState(14);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      // Format to IST (UTC+5:30)
      const options: Intl.DateTimeFormatOptions = {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      };
      setTime(new Intl.DateTimeFormat('en-IN', options).format(now));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);

    // Random slight jitter to ping for realism
    const pingInterval = setInterval(() => {
      setPing(Math.floor(Math.random() * 8) + 12);
    }, 4000);

    return () => {
      clearInterval(interval);
      clearInterval(pingInterval);
    };
  }, []);

  return (
    <div className="fixed bottom-4 left-4 sm:bottom-6 sm:left-6 z-40 font-sans select-none max-w-[calc(100vw-110px)] sm:max-w-none">
      <motion.div
        layout
        className="rounded-2xl bg-zinc-950/90 border border-white/15 backdrop-blur-xl shadow-2xl overflow-hidden transition-all"
      >
        {/* Collapsed Bar */}
        <div
          onClick={() => setIsExpanded((prev) => !prev)}
          className="flex items-center gap-3 px-4 py-2.5 cursor-pointer hover:bg-white/5 transition-colors"
          data-cursor="pointer"
        >
          <div className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
          </div>

          <div className="flex items-center gap-2 font-mono text-xs text-zinc-300">
            <span className="text-white font-bold">{time || '12:00:00 PM'}</span>
            <span className="text-zinc-500 font-sans hidden sm:inline">IST (Agra, IN)</span>
          </div>

          <span className="text-zinc-500">|</span>

          <div className="flex items-center gap-1.5 text-[11px] font-mono text-emerald-400">
            <Wifi className="w-3 h-3" />
            <span>{ping}ms</span>
          </div>

          <button className="text-zinc-400 hover:text-white p-0.5 ml-1">
            {isExpanded ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronUp className="w-3.5 h-3.5" />}
          </button>
        </div>

        {/* Expanded Telemetry Drawer */}
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="px-4 pb-4 pt-1 border-t border-white/10 space-y-3 font-mono text-xs w-72 sm:w-80"
            >
              {/* Current Focus Activity */}
              <div className="space-y-1 pt-1">
                <span className="text-[10px] uppercase text-zinc-500 tracking-wider flex items-center gap-1.5">
                  <Activity className="w-3 h-3 text-accent" />
                  Currently Cooking / Focus
                </span>
                <p className="text-xs text-white font-sans font-medium bg-white/5 p-2.5 rounded-xl border border-white/5">
                  🚀 Building Multi-Agent LangChain Workflows &amp; Autonomous AI Swarms.
                </p>
              </div>

              {/* Developer Vital Stats Grid */}
              <div className="grid grid-cols-2 gap-2 pt-1">
                <div className="p-2.5 rounded-xl bg-white/5 border border-white/5 space-y-0.5">
                  <span className="text-[10px] text-zinc-500 uppercase flex items-center gap-1">
                    <Flame className="w-3 h-3 text-orange-400" /> Commit Streak
                  </span>
                  <p className="text-sm font-bold text-white">164 Days</p>
                </div>

                <div className="p-2.5 rounded-xl bg-white/5 border border-white/5 space-y-0.5">
                  <span className="text-[10px] text-zinc-500 uppercase flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-sky-400" /> Location
                  </span>
                  <p className="text-sm font-bold text-white">Agra, India</p>
                </div>
              </div>

              {/* Quick Status Tag */}
              <div className="flex items-center justify-between text-[11px] text-zinc-400 pt-1">
                <span className="flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-accent" /> Available for Hire / Collab
                </span>
                <span className="text-emerald-400 font-bold">ACTIVE</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};
