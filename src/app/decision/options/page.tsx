"use client";

import { useState, useEffect } from "react";
import { useDecision } from "@/lib/store";
import { useRouter } from "next/navigation";
import { TopNav } from "@/components/TopNav";
import { BottomNav } from "@/components/BottomNav";
import styles from "./page.module.css";
import { motion } from "framer-motion";

export default function OptionsPage() {
  const { currentDecision, addOption, removeOption, updateDecisionTitle } = useDecision();
  const router = useRouter();
  const [inputValue, setInputValue] = useState("");
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [tempTitle, setTempTitle] = useState(currentDecision?.title || "");

  useEffect(() => {
    if (!currentDecision) {
      router.push('/');
    }
  }, [currentDecision, router]);

  if (!currentDecision) {
    return null;
  }

  const handleAdd = () => {
    if (inputValue.trim()) {
      addOption(inputValue.trim());
      setInputValue("");
    }
  };

  const handleNext = () => {
    if (currentDecision.options.length >= 2) {
      router.push('/decision/questions');
    }
  };

  const handleTitleSave = () => {
    updateDecisionTitle(tempTitle || "New Decision");
    setIsEditingTitle(false);
  };

  return (
    <>
      <TopNav />
      <motion.main 
        className={styles.page}
        initial={{ x: 50, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
      >
        <section className={styles.header}>
          <div className={styles.titleWrapper}>
            {isEditingTitle ? (
              <div className={styles.editTitleGroup}>
                <input 
                  className={styles.titleInput}
                  value={tempTitle}
                  onChange={(e) => setTempTitle(e.target.value)}
                  onBlur={handleTitleSave}
                  onKeyDown={(e) => e.key === 'Enter' && handleTitleSave()}
                  autoFocus
                />
              </div>
            ) : (
              <h1 className={styles.title} onClick={() => setIsEditingTitle(true)}>
                {currentDecision.title}
                <span className="material-symbols-outlined ms-2 text-sm opacity-50">edit</span>
              </h1>
            )}
          </div>
          <p className={styles.subtitle}>Add the options you're torn between.</p>
        </section>

        <section className={styles.inputGroup}>
          <div className={styles.inputWrapper}>
            <input 
              className={styles.inputField} 
              placeholder="Type an option..." 
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
            />
            <button className={`${styles.addButton} neon-glow-primary`} onClick={handleAdd}>
              <span className="material-symbols-outlined font-bold">add</span>
            </button>
          </div>
          <p className={styles.listHint}>"The more the merrier... or just more confusing."</p>
        </section>

        <section className={styles.optionsGrid}>
          {currentDecision.options.map(opt => (
            <div key={opt.id} className={`glass-card ${styles.optionCard}`}>
              <div className={styles.optionInfo}>
                <div className={styles.optionIcon}>
                  <span className="material-symbols-outlined">star</span>
                </div>
                <div>
                  <h3 className="font-h3 text-white text-lg">{opt.name}</h3>
                </div>
              </div>
              <button className={styles.deleteBtn} onClick={() => removeOption(opt.id)}>
                <span className="material-symbols-outlined">delete</span>
              </button>
            </div>
          ))}

          {currentDecision.options.length < 3 && (
            <div className={styles.emptyState}>
              <span className={`material-symbols-outlined ${styles.emptyStateIcon}`}>auto_awesome</span>
              <p className={styles.emptyStateText}>Add more options to unlock chaos mode</p>
            </div>
          )}
        </section>

      </motion.main>
      
      <div className={styles.lockButtonWrapper}>
        <div className={styles.lockButtonInner}>
          <button 
            className={styles.lockButton} 
            disabled={currentDecision.options.length < 2}
            onClick={handleNext}
          >
            <span>Lock it in</span>
            <span className="material-symbols-outlined">arrow_forward</span>
          </button>
        </div>
      </div>

      <BottomNav />
    </>
  );
}
