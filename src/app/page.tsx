"use client";

import { useState } from "react";
import { useDecision } from "@/lib/store";
import { useRouter } from "next/navigation";
import { TopNav } from "@/components/TopNav";
import { BottomNav } from "@/components/BottomNav";
import styles from "./page.module.css";
import { motion } from "framer-motion";

export default function Home() {
  const { startDecision } = useDecision();
  const router = useRouter();
  const [customTitle, setCustomTitle] = useState("");

  const handleStart = (title?: string) => {
    startDecision(title || customTitle || "New Decision");
    router.push('/decision/options');
  };

  const trendingTopics = [
    { title: "Movie Night 🍿", emoji: "🍿" },
    { title: "Weekend Trip ✈️", emoji: "✈️" },
    { title: "New Console 🎮", emoji: "🎮" },
    { title: "Lunch Spot 🍔", emoji: "🍔" }
  ];

  return (
    <>
      <TopNav />
      <motion.main 
        className={styles.page}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <div className={styles.hero}>
          <h1 className={styles.title}>
            WhatNOW
          </h1>
          <p className={styles.subtitle}>Confused? Let’s fix that.</p>
          
          <div className={styles.inputHeroGroup}>
            <input 
              type="text" 
              placeholder="What are you deciding?" 
              className={styles.heroInput}
              value={customTitle}
              onChange={(e) => setCustomTitle(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleStart()}
            />
            <button className={styles.btnPrimary} onClick={() => handleStart()}>
              Start Thinking
            </button>
          </div>
        </div>

        <div className={styles.bentoGrid}>
          <div className={`glass-card ${styles.cardSmall}`} onClick={() => handleStart("Quick Decision")}>
            <span className={`material-symbols-outlined ${styles.cardIcon}`} style={{color: 'var(--primary)'}}>bolt</span>
            <div>
              <div className={styles.cardTitle} style={{color: 'var(--primary)'}}>QUICK MODE</div>
              <div className={styles.cardDesc}>Instant choices for daily dilemmas</div>
            </div>
          </div>
          <div className={`glass-card ${styles.cardSmall}`} onClick={() => handleStart("Group Vote")}>
            <span className={`material-symbols-outlined ${styles.cardIcon}`} style={{color: 'var(--secondary-container)'}}>groups</span>
            <div>
              <div className={styles.cardTitle} style={{color: 'var(--secondary-container)'}}>GROUP VOTE</div>
              <div className={styles.cardDesc}>Settle it with the squad</div>
            </div>
          </div>
        </div>

        <div className={styles.trending}>
          <div className={styles.trendingTitle}>TRENDING TOPICS</div>
          <div className={styles.chipList}>
            {trendingTopics.map(topic => (
              <button key={topic.title} className={styles.chip} onClick={() => handleStart(topic.title)}>
                {topic.title}
              </button>
            ))}
          </div>
        </div>
      </motion.main>
      <BottomNav />
    </>
  );
}
