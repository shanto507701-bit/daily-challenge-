/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { CheckCircle2, Trophy, RotateCcw, Zap, Flame, Info, ChevronLeft, ChevronRight } from "lucide-react";
import { challengeData } from "./data/tasks";

const MOTIVATIONAL_TIPS = [
  "১. তর্ক এড়িয়ে চলুন: তর্কে জেতার একমাত্র উপায় হলো তা এড়িয়ে যাওয়া।",
  "২. শ্রদ্ধা দেখান: অন্যের মতামতের প্রতি শ্রদ্ধা রাখুন। কখনোই বলবেন না, \"আপনি ভুল।\"",
  "৩. ভুল স্বীকার করুন: নিজের ভুল হলে তা দ্রুত এবং আন্তরিকভাবে স্বীকার করুন।",
  "৪. বন্ধুসুলভ হোন: যেকোনো আলোচনা সবসময় বন্ধুত্বপূর্ণভাবে শুরু করুন।",
  "৫. 'হ্যাঁ' আদায় করুন: আলোচনার শুরুতেই অপরপক্ষকে দিয়ে কয়েকবার \"হ্যাঁ\" বলিয়ে নিন।",
  "৬. তাকে বলতে দিন: অপরপক্ষকে আপনার চেয়ে বেশি কথা বলার সুযোগ দিন।",
  "৭. নিজের আইডিয়া ভাবতে দিন: অন্যকে এটি অনুভব করতে দিন যে আইডিয়াটি তার নিজের।",
  "৮. তার চোখে দেখুন: আন্তরিকভাবে অন্যের দৃষ্টিভঙ্গি থেকে বিষয়গুলো দেখার চেষ্টা করুন।",
  "৯. সহানুভূতিশীল হোন: অন্যের আকাঙ্ক্ষা ও চিন্তার প্রতি সবসময় সহানুভূতি দেখান।",
  "১০. মহত্ত্বকে জাগিয়ে তুলুন: মানুষের মহৎ এবং আদর্শবাদী উদ্দেশ্যগুলোতে আবেদন জানান।",
  "১১. নাটকীয়তা যোগ করুন: আপনার আইডিয়াগুলোকে সজীব এবং আকর্ষণীয়ভাবে উপস্থাপন করুন।",
  "১২. চ্যালেঞ্জ ছুড়ে দিন: যখন কিছুই কাজ করে না, তখন একটি চ্যালেঞ্জ ছুড়ে দিন।",
  "১৩. প্রশংসা দিয়ে শুরু: কারো ভুল ধরার আগে তার কোনো ভালো কাজের আন্তরিক প্রশংসা দিয়ে কথা শুরু করো।",
  "১৪. পরোক্ষভাবে ভুল ধরানো: সরাসরি 'তুমি ভুল করেছ' না বলে কৌশলে বা ইশারায় ভুলটি বুঝিয়ে দাও।",
  "১৫. নিজের ভুল আগে স্বীকার: অন্যকে সমালোচনা করার আগে নিজের করা পুরনো ভুলগুলো নিয়ে কথা বলো।",
  "১৬. আদেশ না দিয়ে প্রশ্ন: \"এটি করো\" না বলে প্রশ্ন করো— \"আপনার কি মনে হয় এটি করলে ভালো হবে?\"",
  "১৭. সম্মান রক্ষা (Save Face): সবার সামনে কাউকে লজ্জিত কোরো না। অন্যের মর্যাদা ও আত্মসম্মান বজায় রেখে কথা বলো।",
  "১৮. উন্নতির প্রশংসা: মানুষের সামান্যতম উন্নতিতেও মন খুলে প্রশংসা করো।",
  "১৯. ভালো নামের মর্যাদা: মানুষকে একটি ভালো উপাধি বা সুনাম দাও। সে ওই সম্মান ধরে রাখতে আপ্রাণ চেষ্টা করবে।",
  "২০. ভুল সংশোধনকে সহজ করা: কাউকে বলো না যে সে অযোগ্য। বরং তাকে উৎসাহ দাও এবং দেখাও যে ভুলটি সংশোধন করা খুব সহজ।",
  "২১. অন্যকে খুশি রাখা: কাজটিকে এমনভাবে উপস্থাপন করো যাতে অপরপক্ষ সেটি করতে আনন্দ পায়।",
  "২২. প্রোঅ্যাক্টিভ হোন: পরিস্থিতির শিকার না হয়ে নিজের প্রতিক্রিয়ার নিয়ন্ত্রণ নিন।",
  "২৩. শেষ থেকে শুরু: কোনো কাজ শুরুর আগে তার চূড়ান্ত ফলাফল কল্পনা করুন।",
  "২৪. অগ্রাধিকার দিন: জরুরি কাজ নয়, গুরুত্বপূর্ণ কাজগুলো আগে শেষ করুন।",
  "২৫. পারস্পরিক বিজয়: ‘উইন-উইন’ বা সবার লাভের কথা চিন্তা করুন।",
  "২৬. শোনার ক্ষমতা: আগে অন্যকে বোঝার চেষ্টা করুন, তারপর নিজে প্রকাশ করুন।",
  "২৭. সমন্বিত শক্তি: দলের সবার সামর্থ্যকে কাজে লাগিয়ে বড় কিছু করুন।",
  "২৮. নিজেকে ধারালো করুন: শরীর, মন ও আত্মাকে নিয়মিত রিচার্জ করুন।",
  "২৯. ধৈর্যের ফল: বড় অর্জনের জন্য ধৈর্য এবং ধারাবাহিকতা সবচেয়ে বড় গুণ।",
  "৩০. আত্ম-সচেতনতা: নিজের ডায়েরি লখুন এবং প্রতিদিনের কাজ নিয়ে ভাবুন।"
];

const CircularProgress = ({ progress }: { progress: number }) => {
  const radius = 22;
  const stroke = 3;
  const normalizedRadius = radius - stroke * 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <div className="relative inline-flex items-center justify-center">
      <svg height={radius * 2} width={radius * 2} className="transform -rotate-90">
        <circle
          stroke="rgba(255,255,255,0.05)"
          strokeWidth={stroke}
          fill="transparent"
          r={normalizedRadius}
          cx={radius}
          cy={radius}
        />
        <motion.circle
          stroke="currentColor"
          strokeWidth={stroke}
          strokeDasharray={circumference + " " + circumference}
          style={{ strokeDashoffset }}
          strokeLinecap="round"
          fill="transparent"
          r={normalizedRadius}
          cx={radius}
          cy={radius}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset }}
          className="text-sky-400"
        />
      </svg>
      <span className="absolute text-[9px] font-mono font-black text-sky-400">{Math.round(progress)}%</span>
    </div>
  );
};

export default function App() {
  const [currentDay, setCurrentDay] = useState<number>(1);
  const [completedTaskIds, setCompletedTaskIds] = useState<Set<string>>(new Set());
  const [isFlipping, setIsFlipping] = useState(false);
  const [streak, setStreak] = useState(0);
  const [tipIndex, setTipIndex] = useState(0);

  const handleForceReset = () => {
    setCurrentDay(1);
    setCompletedTaskIds(new Set());
    setStreak(0);
    setIsFlipping(false);
    localStorage.clear();
  };

  // Sync tip index with current day on load
  useEffect(() => {
    const savedDay = localStorage.getItem("challenge_day");
    const day = savedDay ? parseInt(savedDay, 10) : 1;
    setTipIndex((day - 1) % MOTIVATIONAL_TIPS.length);
  }, []);

  // Check resets and load progress on mount
  useEffect(() => {
    const savedDay = localStorage.getItem("challenge_day");
    const savedTasks = localStorage.getItem("challenge_completed_tasks");
    const lastActiveDateStr = localStorage.getItem("challenge_last_date");
    const lastTaskDateStr = localStorage.getItem("challenge_last_task_date");
    const savedStreak = localStorage.getItem("challenge_streak");

    const today = new Date();
    const todayStr = today.toISOString().split('T')[0];
    
    let day = savedDay ? parseInt(savedDay, 10) : 1;
    let completed = new Set<string>(savedTasks ? JSON.parse(savedTasks) : []);
    let currentStrk = savedStreak ? parseInt(savedStreak, 10) : 0;

    // Reset logic: 3 days inactivity
    if (lastTaskDateStr) {
      const lastTaskDate = new Date(lastTaskDateStr);
      const diffTime = Math.abs(today.getTime() - lastTaskDate.getTime());
      const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

      if (diffDays >= 3) {
        alert("আপনি ৩ দিন কোনো টাস্ক পূরণ করেননি। চ্যালেঞ্জটি রিসেট করা হয়েছে।");
        handleForceReset();
        return;
      }
      
      if (diffDays >= 2) {
        currentStrk = 0;
        localStorage.setItem("challenge_streak", "0");
      }
    }

    if (lastActiveDateStr && lastActiveDateStr !== todayStr) {
      const dayTasks = challengeData.find(d => d.day === day)?.tasks || [];
      const anyTaskDone = dayTasks.some(t => completed.has(t.id));

      if (anyTaskDone && day < 30) {
        day += 1;
      }
    }

    setCurrentDay(day);
    setCompletedTaskIds(completed);
    setStreak(currentStrk);
    localStorage.setItem("challenge_last_date", todayStr);

    const currentTasks = challengeData.find(d => d.day === day)?.tasks || [];
    if (currentTasks.length > 0 && currentTasks.every(t => completed.has(t.id))) {
      setIsFlipping(true);
    }
  }, []);

  useEffect(() => {
    if (currentDay > 0) {
      localStorage.setItem("challenge_day", currentDay.toString());
      localStorage.setItem("challenge_completed_tasks", JSON.stringify([...completedTaskIds]));
      localStorage.setItem("challenge_streak", streak.toString());
    }
  }, [currentDay, completedTaskIds, streak]);

  const activeDayChallenge = useMemo(() => 
    challengeData.find((d) => d.day === currentDay) || challengeData[0]
  , [currentDay]);

  const handleTaskToggle = (taskId: string) => {
    const newCompleted = new Set(completedTaskIds);
    if (newCompleted.has(taskId)) {
      newCompleted.delete(taskId);
    } else {
      newCompleted.add(taskId);
    }
    setCompletedTaskIds(newCompleted);

    const todayStr = new Date().toISOString().split('T')[0];
    localStorage.setItem("challenge_last_task_date", todayStr);

    const dayTasks = activeDayChallenge.tasks;
    const allDone = dayTasks.every((t) => newCompleted.has(t.id));

    if (allDone) {
      const lastCompletionDate = localStorage.getItem("challenge_last_completion_date");
      if (lastCompletionDate !== todayStr) {
        setStreak(prev => prev + 1);
        localStorage.setItem("challenge_last_completion_date", todayStr);
      }

      if (currentDay < 30) {
        setTimeout(() => setIsFlipping(true), 500);
      }
    }
  };

  const progressValue = (currentDay / 30) * 100;
  
  const nextTip = () => setTipIndex((prev) => (prev + 1) % MOTIVATIONAL_TIPS.length);
  const prevTip = () => setTipIndex((prev) => (prev - 1 + MOTIVATIONAL_TIPS.length) % MOTIVATIONAL_TIPS.length);

  const resetPrompt = () => {
    if (confirm("আপনি কি নতুন করে চ্যালেঞ্জ শুরু করতে চান?")) handleForceReset();
  };

  return (
    <div id="app" className="w-full min-h-screen flex flex-col relative bg-[#020617] text-[#f8fafc] font-sans antialiased overflow-x-hidden">
      {/* Background elements */}
      <div className="fixed inset-0 -z-10 pointer-events-none opacity-20">
        <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-sky-600/30 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-teal-600/30 rounded-full blur-[150px]" />
      </div>

      <header className="h-16 md:h-20 flex items-center justify-between px-4 md:px-10 border-b border-white/5 bg-slate-950/40 backdrop-blur-xl sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 md:w-11 md:h-11 rounded-xl bg-linear-to-br from-sky-400 to-sky-600 flex items-center justify-center shadow-lg shadow-sky-500/20">
            <Zap size={20} className="text-white" fill="currentColor" />
          </div>
          <h1 className="text-lg md:text-2xl font-bold tracking-tight text-white bengali-text">৩০ দিনের চ্যালেঞ্জ</h1>
        </div>

        <div className="flex items-center gap-4">
          <CircularProgress progress={progressValue} />
          <div className="flex items-center gap-2 bg-orange-500/10 text-orange-400 px-3 py-1.5 md:px-4 md:py-2 rounded-2xl border border-orange-500/20 shadow-inner">
            <Flame size={16} md:size={18} fill="currentColor" />
            <span className="font-mono font-black text-xs md:text-base tracking-tighter">{streak} Days</span>
          </div>
        </div>
      </header>

      <main className="flex-1 flex flex-col items-center gap-8 p-4 md:p-10 max-w-2xl mx-auto w-full pb-32">
        
        {/* Horizontal Linear Progress Mini */}
        <div className="w-full space-y-2.5 px-2">
            <div className="flex justify-between text-[10px] uppercase font-bold tracking-[0.2em] text-slate-500 font-mono">
                <span>Journey Mapping</span>
                <span className="text-sky-400">Day {currentDay} of 30</span>
            </div>
            <div className="h-2 w-full bg-slate-900 rounded-full overflow-hidden border border-white/5 p-[1px]">
                <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${progressValue}%` }}
                    className="h-full bg-linear-to-r from-sky-500 to-teal-400 rounded-full shadow-[0_0_15px_rgba(56,189,248,0.3)]"
                />
            </div>
        </div>

        {/* Task Card */}
        <section className="w-full relative px-2">
          <div className="w-full h-auto min-h-[420px] perspective-1000">
            <AnimatePresence mode="wait">
              {!isFlipping ? (
                <motion.div
                  key={`day-${currentDay}`}
                  initial={{ rotateY: -90, opacity: 0, scale: 0.95 }}
                  animate={{ rotateY: 0, opacity: 1, scale: 1 }}
                  exit={{ rotateY: 90, opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.6, ease: "circOut" }}
                  className="w-full h-full bg-linear-to-br from-slate-800 to-slate-950 rounded-[40px] p-8 md:p-12 border border-white/10 flex flex-col items-center shadow-3xl text-center relative overflow-hidden"
                >
                  <div className="absolute -top-10 -right-10 w-40 h-40 bg-sky-500/10 blur-[80px] rounded-full" />
                  
                  <div className="inline-flex flex-col items-center mb-8">
                    <div className="w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-slate-900 border border-sky-500/30 flex items-center justify-center mb-3 text-2xl md:text-3xl font-black font-mono text-sky-400 shadow-[inset_0_2px_10px_rgba(0,0,0,0.5)]">
                        {String(currentDay).padStart(2, '0')}
                    </div>
                    <span className="text-[10px] md:text-xs font-mono font-bold tracking-[0.3em] text-slate-500 uppercase">Personal Quest</span>
                  </div>

                  <h2 className="text-3xl md:text-4xl font-black mb-10 text-white bengali-text leading-tight tracking-tight">আজকের দুটি লক্ষ্য</h2>
                  
                  <div className="w-full space-y-5 flex-1">
                    {activeDayChallenge.tasks.map((task) => (
                      <motion.div 
                        key={task.id}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => handleTaskToggle(task.id)}
                        className={`flex items-start p-5 rounded-[28px] border-2 transition-all cursor-pointer group text-left ${
                          completedTaskIds.has(task.id) 
                          ? "bg-sky-500/5 border-sky-500/20 shadow-inner" 
                          : "bg-white/[0.03] border-white/[0.05] hover:border-sky-500/30 hover:bg-white/[0.05]"
                        }`}
                      >
                        <div className={`mt-1.5 w-6 h-6 rounded-lg border-2 mr-5 flex flex-shrink-0 items-center justify-center transition-all ${
                          completedTaskIds.has(task.id)
                          ? "bg-sky-500 border-sky-500 text-white shadow-lg shadow-sky-500/30"
                          : "border-slate-700 group-hover:border-sky-500/50"
                        }`}>
                          {completedTaskIds.has(task.id) && <CheckCircle2 size={14} strokeWidth={4} />}
                        </div>
                        <p className={`text-base md:text-xl font-medium bengali-text leading-relaxed tracking-wide transition-all ${
                          completedTaskIds.has(task.id) ? "text-slate-500 line-through opacity-70" : "text-slate-100"
                        }`}>
                          {task.text}
                        </p>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="success-card"
                  initial={{ rotateY: -90, opacity: 0, scale: 0.95 }}
                  animate={{ rotateY: 0, opacity: 1, scale: 1 }}
                  exit={{ rotateY: 90, opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.6, ease: "circOut" }}
                  className="w-full h-full bg-linear-to-br from-sky-500 to-sky-700 rounded-[40px] p-8 md:p-12 flex flex-col items-center justify-center text-white text-center shadow-3xl min-h-[420px]"
                >
                  <motion.div 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 260, damping: 20 }}
                    className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center mb-8 backdrop-blur-xl border border-white/30"
                  >
                    <Trophy size={48} className="text-white drop-shadow-xl" />
                  </motion.div>
                  <h2 className="text-3xl md:text-4xl font-black mb-6 bengali-text leading-tight">লক্ষ্য পূরণ হয়েছে!</h2>
                  <p className="text-lg md:text-xl text-sky-50 mb-12 bengali-text font-medium opacity-90 leading-relaxed max-w-sm">
                    অভিনন্দন! আপনি আজকের সব টাস্ক সম্পন্ন করেছেন। পরবর্তী টাস্ক রাত ১২টার পর অটোমেটিক চালু হবে।
                  </p>
                  
                  <div className="w-full max-w-xs space-y-4">
                    <div className="w-full py-5 bg-white/10 text-white border border-white/20 rounded-3xl font-black text-sm uppercase tracking-widest opacity-60 flex items-center justify-center gap-3">
                        <Zap size={16} fill="white" /> Midnight Unlock
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </section>

        {/* Motivation Section */}
        <div className="w-full px-2">
            <div className="p-8 rounded-[40px] bg-slate-900/40 border border-white/5 backdrop-blur-2xl relative overflow-hidden group shadow-xl">
                <div className="absolute top-0 left-0 w-2 h-full bg-linear-to-b from-sky-500 to-teal-400 opacity-50" />
                <div className="flex items-center gap-3 mb-6">
                    <div className="p-2 rounded-xl bg-sky-500/10 text-sky-400">
                        <Info size={16} />
                    </div>
                    <span className="text-xs font-bold uppercase tracking-[0.2em] font-mono text-sky-400">ব্যক্তিত্ব গঠনের গোপন মন্ত্র</span>
                </div>
                
                <div className="relative min-h-[160px] flex items-center justify-center text-center px-8">
                    <AnimatePresence mode="wait">
                        <motion.p 
                            key={tipIndex}
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -15 }}
                            className="text-slate-100 bengali-text leading-relaxed font-semibold text-lg md:text-2xl"
                        >
                            {MOTIVATIONAL_TIPS[tipIndex]}
                        </motion.p>
                    </AnimatePresence>
                    
                    <button 
                        onClick={prevTip}
                        className="absolute -left-4 top-1/2 -translate-y-1/2 p-3 rounded-full hover:bg-white/5 text-slate-500 transition-colors focus:outline-none"
                    >
                        <ChevronLeft size={28} />
                    </button>
                    <button 
                        onClick={nextTip}
                        className="absolute -right-4 top-1/2 -translate-y-1/2 p-3 rounded-full hover:bg-white/5 text-slate-500 transition-colors focus:outline-none"
                    >
                        <ChevronRight size={28} />
                    </button>
                </div>
                
                <div className="flex justify-center gap-1.5 mt-8 items-center">
                    <div className="text-[10px] font-mono text-slate-600 tracking-[0.3em] font-bold">
                         RULE {tipIndex + 1} OF {MOTIVATIONAL_TIPS.length}
                    </div>
                </div>
            </div>
        </div>

        {/* Footer */}
        <footer className="w-full flex flex-col items-center gap-6 mt-10">
            <button 
                onClick={resetPrompt}
                className="group flex items-center gap-3 text-slate-500 hover:text-red-400 transition-all text-[10px] font-bold uppercase tracking-[0.2em] bg-slate-900/20 px-6 py-3 rounded-2xl border border-transparent hover:border-red-500/20"
            >
                <RotateCcw size={14} className="group-hover:rotate-[-180deg] transition-transform duration-500" /> 
                Clear All Progress
            </button>
            <div className="flex flex-col items-center gap-2 text-center opacity-40">
                <p className="text-[10px] text-slate-500 font-mono tracking-widest uppercase">
                    Persistence Protocol
                </p>
                <p className="text-[8px] text-slate-600 leading-relaxed font-mono px-10">
                    IF NO TASKS ARE COMPLETED FOR 3 CONSECUTIVE DAYS, ALL PROGRESS WILL BE RESET.
                </p>
            </div>
        </footer>

      </main>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@300;400;500;600;700&display=swap');
        .bengali-text { font-family: 'Hind Siliguri', sans-serif; }
        .perspective-1000 { perspective: 1000px; }
      `}</style>
    </div>
  );
}
