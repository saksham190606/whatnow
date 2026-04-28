"use client";

import { useState, useEffect } from "react";
import { useDecision } from "@/lib/store";
import { useRouter } from "next/navigation";
import { TopNav } from "@/components/TopNav";
import { BottomNav } from "@/components/BottomNav";
import styles from "./page.module.css";
import { motion, AnimatePresence } from "framer-motion";

const QUESTIONS = [
  {
    id: "budget",
    type: "slider",
    title: "What is your budget limit?",
    category: "budget",
    min: 0,
    max: 10000,
    step: 100,
    labels: ["$0", "$5,000", "$10,000+"]
  },
  {
    id: "priority",
    type: "chips",
    title: "What matters most right now?",
    category: "priority",
    options: [
      { id: "performance", label: "Power", icon: "bolt" },
      { id: "value", label: "Value", icon: "payments" },
      { id: "looks", label: "Style", icon: "palette" },
      { id: "battery", label: "Longevity", icon: "battery_charging_full" }
    ]
  },
  {
    id: "urgency",
    type: "chips",
    title: "How soon do you need this?",
    category: "urgency",
    options: [
      { id: "now", label: "ASAP", icon: "timer" },
      { id: "soon", label: "This Week", icon: "calendar_today" },
      { id: "later", label: "No Rush", icon: "bed" }
    ]
  },
  {
    id: "usage",
    type: "chips",
    title: "Primary use case?",
    category: "usage",
    options: [
      { id: "work", label: "Work/Pro", icon: "business_center" },
      { id: "play", label: "Fun/Gaming", icon: "sports_esports" },
      { id: "travel", label: "On the Go", icon: "flight" }
    ]
  }
];

export default function QuestionsPage() {
  const { currentDecision, saveAnswer, calculateResult } = useDecision();
  const router = useRouter();
  
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(false);
  
  // Local state for current question answer before saving
  const [sliderValue, setSliderValue] = useState(500);
  const [selectedChip, setSelectedChip] = useState("");

  useEffect(() => {
    if (!currentDecision) {
      router.push('/');
    }
  }, [currentDecision, router]);

  if (!currentDecision) {
    return null;
  }

  const currentQ = QUESTIONS[currentIndex];
  const progressPercent = Math.round(((currentIndex + 1) / QUESTIONS.length) * 100);

  const handleNextStep = () => {
    // save current answer
    if (currentQ.type === 'slider') {
      saveAnswer(currentQ.id, sliderValue);
    } else if (currentQ.type === 'chips') {
      saveAnswer(currentQ.id, selectedChip || currentQ.options![0].id);
    }

    if (currentIndex < QUESTIONS.length - 1) {
      setCurrentIndex(currentIndex + 1);
      // Reset local states for next Q if needed (though IDs differ)
    } else {
      // Done. Calculate and Route.
      setLoading(true);
      setTimeout(() => {
        calculateResult();
        router.push('/decision/result');
      }, 1500); // fake loading for UX cooking effect
    }
  };

  return (
    <>
      <TopNav />
      <main className={styles.page}>
        <section className={styles.progressSection}>
          <div className={styles.progressLabels}>
            <span className={styles.stepLabel}>Step 0{currentIndex + 2}/0{QUESTIONS.length + 1}</span>
            <span className={styles.percentageLabel}>{progressPercent}% COMPLETE</span>
          </div>
          <div className={styles.progressBarContainer}>
            <div className={styles.progressBarFill} style={{ width: `${progressPercent}%` }}></div>
          </div>
        </section>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -50, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="flex-1 flex flex-col"
          >
            <section className={`glass-card ${styles.questionCard}`}>
              <div className={styles.questionGlow}></div>
              <h2 className={styles.questionTitle}>{currentQ.title}</h2>
              
              {currentQ.type === 'slider' && (
                <div className={styles.sliderWrapper}>
                  <div className={styles.sliderHeader}>
                    <span className={styles.sliderValue}>${sliderValue}</span>
                    <span className={styles.sliderLabel}>FLEXIBLE RANGE</span>
                  </div>
                  <input 
                    type="range"
                    min={currentQ.min}
                    max={currentQ.max}
                    step={currentQ.step}
                    value={sliderValue}
                    onChange={(e) => setSliderValue(Number(e.target.value))}
                    className={styles.rangeInput}
                  />
                  <div className={styles.sliderStops}>
                    {currentQ.labels?.map((l, i) => <span key={i}>{l}</span>)}
                  </div>
                </div>
              )}

              {currentQ.type === 'chips' && (
                <div className={styles.chipsWrapper}>
                  {currentQ.options?.map(opt => (
                    <button 
                      key={opt.id}
                      onClick={() => setSelectedChip(opt.id)}
                      className={`${styles.chipBtn} ${selectedChip === opt.id ? styles.chipSelected : ''}`}
                    >
                      <span className={`material-symbols-outlined ${styles.chipIcon}`}>{opt.icon}</span>
                      {opt.label}
                    </button>
                  ))}
                </div>
              )}
            </section>

            {loading && (
              <div className={styles.loadingBox}>
                <div className={styles.spinner}>
                  <div className={styles.spinnerInner1}></div>
                  <div className={styles.spinnerInner2}></div>
                  <div className={styles.spinnerInner3}></div>
                </div>
                <p className={styles.loadingText}>Cooking up your perfect choice...</p>
              </div>
            )}

            {!loading && (
               <button className={styles.mainActionBtn} onClick={handleNextStep}>
                 {currentIndex === QUESTIONS.length - 1 ? "Finish" : "Next Step"}
               </button>
            )}

          </motion.div>
        </AnimatePresence>

      </main>
      <BottomNav />
    </>
  );
}
