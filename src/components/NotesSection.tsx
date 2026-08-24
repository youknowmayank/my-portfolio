import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Clock, ArrowUpRight, FileText } from 'lucide-react';
import { studentNotes } from '../data/portfolioData';
import { StudentNote } from '../types/portfolio';
import { NoteReaderModal } from './NoteReaderModal';

export const NotesSection: React.FC = () => {
  const [selectedNote, setSelectedNote] = useState<StudentNote | null>(null);

  return (
    <section id="notes" className="py-24 sm:py-36 px-6 sm:px-12 md:px-16 relative z-10 border-t border-white/10 bg-transparent text-white font-sans">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono text-xs text-purple-400 uppercase tracking-widest bg-purple-500/10 px-3.5 py-1.5 rounded-full border border-purple-500/20 font-bold">
              <BookOpen className="w-3.5 h-3.5" />
              <span>13 // STUDENT TECHNICAL NOTES</span>
            </div>
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-black font-display uppercase tracking-tight text-white">
              Notes &amp; <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-indigo-300">Thoughts</span>
            </h2>
            <p className="text-sm sm:text-base text-zinc-400 font-light font-sans leading-relaxed">
              Technical reflections, conceptual breakdowns, and practical learnings documented along my Computer Science journey.
            </p>
          </div>

          <div className="flex items-center gap-2 px-4 py-2 rounded-2xl bg-zinc-950/80 border border-white/10 font-mono text-xs text-zinc-400">
            <FileText className="w-4 h-4 text-purple-400" />
            <span>Open Engineering Logs</span>
          </div>
        </div>

        {/* 6 Notes Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {studentNotes.map((note, idx) => (
            <motion.div
              key={note.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              onClick={() => setSelectedNote(note)}
              className="p-7 rounded-3xl bg-zinc-950/80 border border-white/10 hover:border-purple-500/40 transition-all flex flex-col justify-between space-y-6 shadow-xl group hover:-translate-y-1 cursor-pointer"
              data-cursor="pointer"
            >
              <div className="space-y-4">
                {/* Meta Header */}
                <div className="flex items-center justify-between font-mono text-xs">
                  <span className="text-zinc-500">{note.date}</span>
                  <span className={`text-[10px] uppercase px-2.5 py-0.5 rounded-full font-bold border ${
                    note.status === 'PUBLISHED'
                      ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30'
                      : note.status === 'COMING SOON'
                      ? 'bg-sky-500/15 text-sky-400 border-sky-500/30'
                      : 'bg-white/5 text-zinc-400 border-white/10'
                  }`}>
                    {note.status}
                  </span>
                </div>

                <div className="space-y-1">
                  <span className="text-[11px] font-mono text-accent font-semibold block">
                    {note.category}
                  </span>
                  <h3 className="text-lg sm:text-xl font-bold font-display text-white group-hover:text-accent transition-colors leading-snug">
                    {note.title}
                  </h3>
                </div>

                <p className="text-xs sm:text-sm text-zinc-300 font-sans leading-relaxed line-clamp-3">
                  {note.summary}
                </p>
              </div>

              {/* Footer */}
              <div className="pt-4 border-t border-white/5 flex items-center justify-between font-mono text-xs text-zinc-400">
                <div className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{note.readTime}</span>
                </div>

                <span className="text-accent group-hover:underline flex items-center gap-1 text-[11px] font-bold">
                  Read Article
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Interactive Note Reading Modal */}
      <NoteReaderModal
        note={selectedNote}
        onClose={() => setSelectedNote(null)}
      />
    </section>
  );
};
