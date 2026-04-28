"use client";

import { useDecision } from "@/lib/store";
import { TopNav } from "@/components/TopNav";
import { BottomNav } from "@/components/BottomNav";
import styles from "./page.module.css";
import { motion } from "framer-motion";

export default function HistoryPage() {
  const { history, clearHistory } = useDecision();

  const formatDate = (ts: number) => {
    return new Date(ts).toLocaleDateString('en-US', {
      month: 'short', day: 'numeric', year: 'numeric'
    });
  };

  return (
    <>
      <TopNav title="History" />
      <motion.main 
        className={styles.page}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <h1 className={styles.title}>Your Past Decisions</h1>

        {history.length === 0 ? (
          <div className={styles.emptyState}>
            <span className={`material-symbols-outlined ${styles.emptyIcon}`}>history_toggle_off</span>
            <p className={styles.emptyText}>No decisions made yet.</p>
          </div>
        ) : (
          <div className={styles.historyList}>
            {history.map(dec => {
              const winnerOption = dec.options.find(o => o.id === dec.result?.winnerId);
              return (
                <div key={dec.id} className={`glass-card ${styles.historyCard}`}>
                  <div className={styles.cardHeader}>
                    <span className={styles.cardDate}>{formatDate(dec.timestamp)}</span>
                    <span className={styles.cardConfidence}>{dec.result?.confidence}% Match</span>
                  </div>
                  <h2 className={styles.cardDecisionTitle}>{dec.title}</h2>
                  <div className={styles.cardWinner}>
                    Winner: <strong>{winnerOption?.name || 'Unknown'}</strong>
                  </div>
                  <div className={styles.cardOptions}>
                    Options: {dec.options.map(o => o.name).join(', ')}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {history.length > 0 && (
          <div className={styles.clearBtnWrapper}>
            <button className={styles.clearBtn} onClick={clearHistory}>
              Clear History
            </button>
          </div>
        )}

      </motion.main>
      <BottomNav />
    </>
  );
}
