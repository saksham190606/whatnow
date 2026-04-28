"use client";

import { useDecision } from "@/lib/store";
import { useRouter } from "next/navigation";
import { TopNav } from "@/components/TopNav";
import { BottomNav } from "@/components/BottomNav";
import styles from "./page.module.css";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function ResultPage() {
  const { currentDecision, saveDecision, startDecision } = useDecision();
  const router = useRouter();
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (!currentDecision || !currentDecision.result) {
      router.push('/');
    }
  }, [currentDecision, router]);

  if (!currentDecision || !currentDecision.result) {
    return null;
  }

  const { winnerId, confidence, breakdown } = currentDecision.result;
  const winnerNode = currentDecision.options.find(o => o.id === winnerId);

  // Calculate percentages strictly for display map
  const maxRawScore = Math.max(...Object.values(breakdown));
  const optionsWithScores = currentDecision.options.map(opt => {
    const raw = breakdown[opt.id];
    // Map max score to confidence %, others relative
    const pct = maxRawScore > 0 ? Math.round((raw / maxRawScore) * confidence) : 0;
    return { ...opt, pct };
  }).sort((a, b) => b.pct - a.pct);

  const handleSave = () => {
    saveDecision();
    setSaved(true);
    setTimeout(() => {
      router.push('/history');
    }, 1000);
  };

  const handleRetry = () => {
    startDecision();
    router.push('/decision/options');
  };

  const handleShare = async () => {
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: `Decision: ${currentDecision.title}`,
          text: `My winner is ${winnerNode?.name}! Made with WhatNOW.`,
          url: window.location.href,
        });
      } catch (err) {
        console.error("Share failed:", err);
      }
    } else {
      // Fallback: Copy to clipboard
      navigator.clipboard.writeText(`My winner is ${winnerNode?.name}! Made with WhatNOW.`);
      alert("Result copied to clipboard!");
    }
  };

  return (
    <>
      <TopNav />
      <motion.main 
        className={styles.page}
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
      >
        <div className={styles.headerText}>
          <p className={styles.engineLabel}>DECISION ENGINE COMPLETE</p>
          <h2 className={styles.title}>Your Winner is...</h2>
        </div>

        <section className={`glass-card ${styles.winnerCard}`}>
          <motion.span 
            className={`material-symbols-outlined ${styles.verifiedBadge}`} 
            style={{fontVariationSettings: "'FILL' 1"}}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
          >
            verified
          </motion.span>
          
          <div className={styles.confidenceRingWrapper}>
            <div className={styles.confidenceRingOuter}>
              <div className={`${styles.confidenceRingInner} neon-glow-secondary`}>
                <span className={styles.scoreVal}>{confidence}%</span>
                <span className={styles.scoreLabel}>MATCH</span>
              </div>
            </div>
            <div className={styles.confidencePulse}></div>
          </div>

          <div className={styles.winnerText}>
            <h3 className={styles.winnerName}>{winnerNode?.name}</h3>
            <p className={styles.winnerDesc}>Based on your priorities, this is the optimal choice.</p>
          </div>
        </section>

        <section className={styles.bentoGrid}>
          {/* Why we chose this */}
          <div className={`glass-card ${styles.bentoCard}`}>
            <h4 className={styles.bentoHeader} style={{color: 'var(--tertiary)'}}>
              <span className="material-symbols-outlined">insights</span>
              WHY WE CHOSE THIS
            </h4>
            <ul className={styles.insightList}>
              <li className={styles.insightItem}>
                <span className={`material-symbols-outlined ${styles.insightIcon}`}>check_circle</span>
                <p className={styles.insightText}>Scores highest overall relative to your provided constraints.</p>
              </li>
              <li className={styles.insightItem}>
                <span className={`material-symbols-outlined ${styles.insightIcon}`}>check_circle</span>
                <p className={styles.insightText}>Has a high projected satisfaction value.</p>
              </li>
            </ul>
          </div>

          {/* Head to Head */}
          <div className={`glass-card ${styles.bentoCard}`}>
            <h4 className={styles.bentoHeader} style={{color: 'var(--secondary)'}}>
              <span className="material-symbols-outlined">bar_chart</span>
              HEAD-TO-HEAD
            </h4>
            <div>
              {optionsWithScores.map((opt, i) => (
                <div key={opt.id} className={styles.chartRow}>
                  <div className={styles.chartLabels}>
                    <span className={styles.chartName} style={{ color: i === 0 ? 'white' : 'var(--on-surface-variant)'}}>{opt.name}</span>
                    <span className={styles.chartScore} style={{ color: i === 0 ? 'var(--secondary)' : 'var(--on-surface-variant)'}}>{opt.pct}%</span>
                  </div>
                  <div className={styles.chartBarContainer}>
                    <div 
                      className={`${styles.chartBarFill} ${i === 0 ? styles.chartBarWinner : styles.chartBarLoser} ${i === 0 ? 'neon-glow-secondary' : ''}`}
                      style={{ width: `${opt.pct}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.actionGroup}>
          <button className={`${styles.saveBtn} neon-glow-primary`} onClick={handleSave} disabled={saved}>
            {saved ? "Saved!" : "Save Recommendation"}
          </button>
          <div className={styles.secondaryOptions}>
            <button className={styles.retryBtn} onClick={handleRetry}>Try Again</button>
            <button className={styles.shareBtn} onClick={handleShare}>
              <span className="material-symbols-outlined">share</span>
            </button>
          </div>
        </section>
      </motion.main>
      <BottomNav />
    </>
  );
}
