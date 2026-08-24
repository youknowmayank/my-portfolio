import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  GraduationCap,
  Award,
  Trophy,
  ChevronRight,
  Calendar,
  BookOpen,
  Building2,
  Clock,
  Rocket,
  Star,
  Code2,
  Cpu,
  Brain,
  Users
} from 'lucide-react';

interface AcademicItem {
  id: string;
  year: string;
  badge: 'IN PROGRESS' | 'COMPLETED' | 'EXPLORING';
  badgeColor: string;
  title: string;
  institution: string;
  role?: string;
  details: {
    duration: string;
    degreeOrQual: string;
    branch: string;
    entryModeOrInst: string;
    status: string;
  };
  subjects: string[];
  about: string;
  pillars?: { icon: React.ReactNode; label: string }[];
  focusAreas?: string[];
}

const academicData: AcademicItem[] = [
  {
    id: 'btech',
    year: '2026 — 2029',
    badge: 'IN PROGRESS',
    badgeColor: 'border-sky-500/30 text-sky-400 bg-sky-500/10',
    title: 'B.Tech in Computer Science & Engineering (Lateral Entry)',
    institution: 'Sharda University, Agra',
    details: {
      duration: '2026 – 2029 (3 Years)',
      degreeOrQual: 'Bachelor of Technology',
      branch: 'Computer Science & Engineering (Core)',
      entryModeOrInst: 'Lateral Entry',
      status: 'IN PROGRESS'
    },
    subjects: [
      'Data Structures & Algorithms',
      'OOP (Java)',
      'DBMS',
      'Operating Systems',
      'Computer Networks',
      'Computer Architecture',
      'Software Engineering',
      'Discrete Mathematics',
      'Engineering Mathematics',
      'AI / Machine Learning',
      'Web Development',
      'System Design',
      'Cloud Computing'
    ],
    about:
      'Pursuing B.Tech in Computer Science & Engineering through Lateral Entry. Building advanced knowledge in software development, algorithms, systems engineering, and emerging technologies like AI & Machine Learning.',
    pillars: [
      { icon: <Code2 className="w-5 h-5 text-sky-400" />, label: 'Core CS Foundation' },
      { icon: <Cpu className="w-5 h-5 text-purple-400" />, label: 'Problem Solving & DSA' },
      { icon: <Brain className="w-5 h-5 text-emerald-400" />, label: 'Modern Tech Exposure' },
      { icon: <Users className="w-5 h-5 text-amber-400" />, label: 'Collaborative Learning' }
    ]
  },
  {
    id: 'diploma',
    year: '2021 — 2024',
    badge: 'COMPLETED',
    badgeColor: 'border-emerald-500/30 text-emerald-400 bg-emerald-500/10',
    title: 'Diploma in Computer Science & Engineering',
    institution: 'Eshan College of Engineering, Agra',
    details: {
      duration: '2021 – 2024 (3 Years)',
      degreeOrQual: 'Diploma',
      branch: 'Computer Science & Engineering',
      entryModeOrInst: 'Eshan College of Engineering, Agra',
      status: 'COMPLETED'
    },
    subjects: [
      'Programming in C',
      'Data Structures',
      'OOP (C++)',
      'DBMS',
      'Digital Electronics',
      'Computer Networks',
      'Operating Systems',
      'Web Technologies',
      'Software Engineering',
      'Mathematics',
      'Java Programming',
      'Problem Solving',
      'Logic Building'
    ],
    about:
      'Completed a 3-year Diploma in Computer Science & Engineering with strong foundations in programming, data structures, database systems, networking, and software development. Gained hands-on experience through practical projects, lab work, and industry-relevant training.'
  },
  {
    id: 'hackathons',
    year: '2024 — Present',
    badge: 'EXPLORING',
    badgeColor: 'border-amber-500/30 text-amber-400 bg-amber-500/10',
    title: 'Hackathons & Coding Events',
    institution: 'Participant & Developer',
    role: 'Participant',
    details: {
      duration: '2024 – Present',
      degreeOrQual: 'Competitive Coding',
      branch: 'AI, Web & App Development',
      entryModeOrInst: 'National & Global Events',
      status: 'EXPLORING'
    },
    subjects: [
      'Problem Solving',
      'Team Collaboration',
      'Innovative Ideas',
      'Building Prototypes',
      'Real-World Impact',
      'Fast Prototyping',
      'Pitching & Presentation'
    ],
    about:
      'Actively participating and exploring hackathons, coding challenges, and tech events to enhance problem-solving, teamwork, and real-world application skills. Building rapid functional MVPs and collaborating with like-minded builders.',
    focusAreas: [
      'Problem Solving',
      'Team Collaboration',
      'Innovative Ideas',
      'Building Prototypes',
      'Real-world Impact'
    ]
  }
];

export const InteractiveJourney: React.FC = () => {
  const [selectedIdx, setSelectedIdx] = useState<number>(0);
  const activeItem = academicData[selectedIdx];

  return (
    <section id="journey" className="py-20 sm:py-36 md:py-48 px-4 sm:px-10 md:px-16 relative z-10 border-t border-white/10 bg-transparent text-white">
      <div className="max-w-7xl mx-auto space-y-12 sm:space-y-16">
        {/* Top Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <span className="font-mono text-xs text-accent uppercase tracking-widest block">
              // CAREER TRAJECTORY &amp; MILESTONES
            </span>
            <h2 className="text-3xl sm:text-6xl md:text-7xl font-black font-display uppercase tracking-tight text-white leading-none">
              Education &amp;{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent via-cyan-300 to-purple-400">
                Hackathons
              </span>
            </h2>
          </div>

          <p className="text-zinc-400 text-sm max-w-md font-sans leading-relaxed">
            My academic journey, continuous learning and drive to build impactful solutions through cutting-edge technologies.
          </p>
        </div>

        {/* 2-Column Interactive Journey Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
          {/* Left Column: Interactive Tab Cards & Future Goal */}
          <div className="lg:col-span-4 space-y-4">
            {/* Card 1: B.Tech */}
            <div
              onClick={() => setSelectedIdx(0)}
              className={`p-5 sm:p-6 rounded-2xl border transition-all duration-300 cursor-pointer flex items-center justify-between gap-3 ${
                selectedIdx === 0
                  ? 'bg-zinc-900/90 border-sky-500 shadow-xl shadow-sky-500/10 scale-[1.02]'
                  : 'bg-zinc-950/60 border-white/10 hover:border-white/20 hover:bg-zinc-900/50'
              }`}
              data-cursor="pointer"
            >
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center shrink-0 text-sky-400">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-mono text-zinc-400">2026 — 2029</span>
                    <span className="px-2 py-0.5 rounded-full text-[9px] font-mono font-bold uppercase border border-sky-500/30 text-sky-400 bg-sky-500/10">
                      IN PROGRESS
                    </span>
                  </div>
                  <h4 className="text-sm sm:text-base font-bold font-display text-white mt-1.5 leading-snug">
                    B.Tech in Computer Science &amp; Engineering
                  </h4>
                  <p className="text-xs text-sky-300/80 font-mono mt-0.5">(Lateral Entry)</p>
                  <p className="text-xs text-zinc-400 font-sans mt-1">Sharda University, Agra</p>
                </div>
              </div>
              <ChevronRight className={`w-5 h-5 shrink-0 transition-transform ${selectedIdx === 0 ? 'text-sky-400 translate-x-1' : 'text-zinc-600'}`} />
            </div>

            {/* Card 2: Diploma */}
            <div
              onClick={() => setSelectedIdx(1)}
              className={`p-5 sm:p-6 rounded-2xl border transition-all duration-300 cursor-pointer flex items-center justify-between gap-3 ${
                selectedIdx === 1
                  ? 'bg-zinc-900/90 border-emerald-500 shadow-xl shadow-emerald-500/10 scale-[1.02]'
                  : 'bg-zinc-950/60 border-white/10 hover:border-white/20 hover:bg-zinc-900/50'
              }`}
              data-cursor="pointer"
            >
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center shrink-0 text-emerald-400">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-mono text-zinc-400">2021 — 2024</span>
                    <span className="px-2 py-0.5 rounded-full text-[9px] font-mono font-bold uppercase border border-emerald-500/30 text-emerald-400 bg-emerald-500/10">
                      COMPLETED
                    </span>
                  </div>
                  <h4 className="text-sm sm:text-base font-bold font-display text-white mt-1.5 leading-snug">
                    Diploma in Computer Science &amp; Engineering
                  </h4>
                  <p className="text-xs text-zinc-400 font-sans mt-1">Eshan College of Engineering, Agra</p>
                </div>
              </div>
              <ChevronRight className={`w-5 h-5 shrink-0 transition-transform ${selectedIdx === 1 ? 'text-emerald-400 translate-x-1' : 'text-zinc-600'}`} />
            </div>

            {/* Card 3: Hackathons */}
            <div
              onClick={() => setSelectedIdx(2)}
              className={`p-5 sm:p-6 rounded-2xl border transition-all duration-300 cursor-pointer flex items-center justify-between gap-3 ${
                selectedIdx === 2
                  ? 'bg-zinc-900/90 border-amber-500 shadow-xl shadow-amber-500/10 scale-[1.02]'
                  : 'bg-zinc-950/60 border-white/10 hover:border-white/20 hover:bg-zinc-900/50'
              }`}
              data-cursor="pointer"
            >
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center shrink-0 text-amber-400">
                  <Trophy className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-mono text-zinc-400">2024 — Present</span>
                    <span className="px-2 py-0.5 rounded-full text-[9px] font-mono font-bold uppercase border border-amber-500/30 text-amber-400 bg-amber-500/10">
                      EXPLORING
                    </span>
                  </div>
                  <h4 className="text-sm sm:text-base font-bold font-display text-white mt-1.5 leading-snug">
                    Hackathons &amp; Coding Events
                  </h4>
                  <p className="text-xs text-amber-400 font-mono mt-0.5">Participant</p>
                  <p className="text-xs text-zinc-400 font-sans mt-1">
                    Actively exploring hackathons, coding challenges and tech events.
                  </p>
                </div>
              </div>
              <ChevronRight className={`w-5 h-5 shrink-0 transition-transform ${selectedIdx === 2 ? 'text-amber-400 translate-x-1' : 'text-zinc-600'}`} />
            </div>

            {/* Future Goal Callout Card */}
            <div className="p-5 sm:p-6 rounded-2xl bg-purple-950/20 border border-purple-500/30 space-y-3 relative overflow-hidden">
              <div className="flex items-center gap-2 text-purple-300 font-mono text-xs font-bold uppercase tracking-wider">
                <Star className="w-4 h-4 text-purple-400" />
                <span>Future Goal</span>
              </div>
              <p className="text-xs sm:text-sm text-zinc-300 font-sans leading-relaxed">
                To participate in more hackathons, collaborate with talented peers, solve real-world problems and create impactful solutions.
              </p>
              <div className="flex justify-end pt-1">
                <Rocket className="w-5 h-5 text-purple-400" />
              </div>
            </div>
          </div>

          {/* Right Column: Deep-Dive Details Card */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeItem.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="p-6 sm:p-10 rounded-3xl bg-zinc-950/80 border border-white/15 backdrop-blur-xl shadow-2xl space-y-8"
              >
                {/* Header Meta & Title */}
                <div className="space-y-3 border-b border-white/10 pb-6">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-zinc-400">
                    <span className="text-sky-400 font-bold">{activeItem.year}</span>
                    <span>•</span>
                    <span className="uppercase">{activeItem.title}</span>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <h3 className="text-2xl sm:text-4xl font-black font-display text-white">
                        {activeItem.title}
                      </h3>
                      <p className="text-sm font-semibold text-zinc-400 font-sans mt-1">
                        {activeItem.institution}
                      </p>
                    </div>

                    <span className={`self-start px-3.5 py-1 rounded-full text-xs font-mono font-bold uppercase border ${activeItem.badgeColor}`}>
                      {activeItem.badge}
                    </span>
                  </div>
                </div>

                {/* 2-Column Info & Focus Area Grid */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-start">
                  {/* Left Sub-Column: Key Metadata Badges */}
                  <div className="md:col-span-5 space-y-4">
                    <div className="space-y-3 font-mono text-xs">
                      <div className="p-3 rounded-xl bg-white/5 border border-white/5 flex items-center gap-3">
                        <Calendar className="w-4 h-4 text-sky-400 shrink-0" />
                        <div>
                          <p className="text-[10px] text-zinc-500 uppercase tracking-wider">Duration</p>
                          <p className="text-white font-medium">{activeItem.details.duration}</p>
                        </div>
                      </div>

                      <div className="p-3 rounded-xl bg-white/5 border border-white/5 flex items-center gap-3">
                        <GraduationCap className="w-4 h-4 text-purple-400 shrink-0" />
                        <div>
                          <p className="text-[10px] text-zinc-500 uppercase tracking-wider">
                            {activeItem.id === 'diploma' ? 'Qualification' : activeItem.id === 'hackathons' ? 'Category' : 'Degree'}
                          </p>
                          <p className="text-white font-medium">{activeItem.details.degreeOrQual}</p>
                        </div>
                      </div>

                      <div className="p-3 rounded-xl bg-white/5 border border-white/5 flex items-center gap-3">
                        <BookOpen className="w-4 h-4 text-emerald-400 shrink-0" />
                        <div>
                          <p className="text-[10px] text-zinc-500 uppercase tracking-wider">Branch / Focus</p>
                          <p className="text-white font-medium">{activeItem.details.branch}</p>
                        </div>
                      </div>

                      <div className="p-3 rounded-xl bg-white/5 border border-white/5 flex items-center gap-3">
                        <Building2 className="w-4 h-4 text-amber-400 shrink-0" />
                        <div>
                          <p className="text-[10px] text-zinc-500 uppercase tracking-wider">
                            {activeItem.id === 'btech' ? 'Entry Mode' : 'Institution / Scope'}
                          </p>
                          <p className="text-white font-medium">{activeItem.details.entryModeOrInst}</p>
                        </div>
                      </div>

                      <div className="p-3 rounded-xl bg-white/5 border border-white/5 flex items-center gap-3">
                        <Clock className="w-4 h-4 text-teal-400 shrink-0" />
                        <div>
                          <p className="text-[10px] text-zinc-500 uppercase tracking-wider">Status</p>
                          <p className={`font-bold ${activeItem.id === 'diploma' ? 'text-emerald-400' : 'text-sky-400'}`}>
                            {activeItem.details.status}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Right Sub-Column: Key Subjects & Focus Areas Chips */}
                  <div className="md:col-span-7 space-y-4">
                    <span className="text-xs font-mono uppercase tracking-widest text-emerald-400 font-bold block">
                      KEY SUBJECTS &amp; FOCUS AREAS
                    </span>

                    <div className="flex flex-wrap gap-2">
                      {activeItem.subjects.map((sub, i) => (
                        <span
                          key={i}
                          className="px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-xs font-mono text-zinc-300 hover:border-accent hover:text-white transition-colors flex items-center gap-2"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                          <span>{sub}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* About Description */}
                <div className="space-y-2 pt-2 border-t border-white/10">
                  <span className="text-xs font-mono uppercase tracking-widest text-emerald-400 font-bold block">
                    ABOUT
                  </span>
                  <p className="text-sm sm:text-base text-zinc-300 font-sans leading-relaxed">
                    {activeItem.about}
                  </p>
                </div>

                {/* Bottom 4 Feature Pillars (for B.Tech) */}
                {activeItem.pillars && (
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                    {activeItem.pillars.map((p, idx) => (
                      <div
                        key={idx}
                        className="p-3.5 rounded-2xl bg-white/5 border border-white/5 flex flex-col items-center text-center gap-2"
                      >
                        {p.icon}
                        <span className="text-xs font-medium text-zinc-300 font-sans">{p.label}</span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Bottom Hackathon Focus Details & 2026-2029 Trajectory */}
                {activeItem.id === 'hackathons' && (
                  <div className="space-y-4 pt-4 border-t border-white/10">
                    <span className="text-xs font-mono uppercase tracking-widest text-amber-400 font-bold block">
                      HACKATHON COMPETITION TRAJECTORY (2026 — 2029)
                    </span>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                      <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 space-y-1">
                        <span className="text-[11px] font-mono text-amber-400 font-bold">2026 // EXPLORING</span>
                        <p className="text-xs text-zinc-300 font-sans">Explore &amp; participate in collegiate hackathons</p>
                      </div>

                      <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 space-y-1">
                        <span className="text-[11px] font-mono text-sky-400 font-bold">2027 // PLANNED</span>
                        <p className="text-xs text-zinc-300 font-sans">Build stronger projects in team competitions</p>
                      </div>

                      <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 space-y-1">
                        <span className="text-[11px] font-mono text-purple-400 font-bold">2028 // FUTURE</span>
                        <p className="text-xs text-zinc-300 font-sans">National-level hackathons &amp; open collaboration</p>
                      </div>

                      <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 space-y-1">
                        <span className="text-[11px] font-mono text-emerald-400 font-bold">2029 // GOAL</span>
                        <p className="text-xs text-zinc-300 font-sans">Advanced systems &amp; competitive achievements</p>
                      </div>
                    </div>

                    <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <p className="text-xs font-mono text-amber-300 tracking-wider font-bold uppercase">
                        ACTIVELY LOOKING FOR TEAMMATES &amp; UPCOMING HACKATHONS.
                      </p>
                      <a
                        href="#connect"
                        className="px-4 py-2 rounded-xl bg-amber-400 text-black font-bold font-mono text-xs uppercase tracking-wider hover:bg-white transition-colors text-center shrink-0"
                        data-cursor="pointer"
                      >
                        Find My Next Hackathon →
                      </a>
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
