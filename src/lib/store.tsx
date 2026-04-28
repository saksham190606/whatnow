"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";

export type QuestionType = 'slider' | 'chips' | 'multiple_choice';

export interface Question {
  id: string;
  text: string;
  type: QuestionType;
  category: string;
  options?: string[];
  min?: number;
  max?: number;
  step?: number;
  labels?: string[];
}

export interface Option {
  id: string;
  name: string;
  score: number; // calculated later
}

export interface DecisionResult {
  winnerId: string;
  confidence: number;
  breakdown: Record<string, number>;
}

export interface Decision {
  id: string;
  title: string;
  timestamp: number;
  options: Option[];
  answers: Record<string, string | number | string[]>;
  result?: DecisionResult;
}

interface DecisionContextType {
  history: Decision[];
  currentDecision: Decision | null;
  startDecision: (title?: string) => void;
  updateDecisionTitle: (title: string) => void;
  addOption: (name: string) => void;
  removeOption: (id: string) => void;
  saveAnswer: (questionId: string, answer: any) => void;
  calculateResult: () => void;
  saveDecision: () => void;
  clearHistory: () => void;
}

const defaultContext: DecisionContextType = {
  history: [],
  currentDecision: null,
  startDecision: () => {},
  updateDecisionTitle: () => {},
  addOption: () => {},
  removeOption: () => {},
  saveAnswer: () => {},
  calculateResult: () => {},
  saveDecision: () => {},
  clearHistory: () => {},
};

const DecisionContext = createContext<DecisionContextType>(defaultContext);

export function DecisionProvider({ children }: { children: ReactNode }) {
  const [history, setHistory] = useState<Decision[]>([]);
  const [currentDecision, setCurrentDecision] = useState<Decision | null>(null);

  // Load from local storage
  useEffect(() => {
    const saved = localStorage.getItem('whatnow_history');
    if (saved) {
      setHistory(JSON.parse(saved));
    }
  }, []);

  const saveHistoryToStorage = (newHistory: Decision[]) => {
    setHistory(newHistory);
    localStorage.setItem('whatnow_history', JSON.stringify(newHistory));
  };

  const startDecision = (title?: string) => {
    setCurrentDecision({
      id: Date.now().toString(),
      title: title || "New Decision",
      timestamp: Date.now(),
      options: [],
      answers: {},
    });
  };

  const updateDecisionTitle = (title: string) => {
    setCurrentDecision(prev => {
      if (!prev) return prev;
      return { ...prev, title };
    });
  };

  const addOption = (name: string) => {
    setCurrentDecision(prev => {
      if (!prev) return prev;
      return {
        ...prev,
        options: [...prev.options, { id: Date.now().toString(), name, score: 0 }]
      };
    });
  };

  const removeOption = (id: string) => {
    setCurrentDecision(prev => {
      if (!prev) return prev;
      return {
        ...prev,
        options: prev.options.filter(o => o.id !== id)
      };
    });
  };

  const saveAnswer = (questionId: string, answer: any) => {
    setCurrentDecision(prev => {
      if (!prev) return prev;
      return {
        ...prev,
        answers: { ...prev.answers, [questionId]: answer }
      };
    });
  };

  const calculateResult = () => {
    if (currentDecision) {
      import('./decision-engine').then(({ calculateDecision }) => {
        const result = calculateDecision(currentDecision);
        setCurrentDecision(prev => ({
          ...prev!,
          result
        }));
      });
    }
  };

  const saveDecision = () => {
    if (currentDecision && currentDecision.result) {
      saveHistoryToStorage([currentDecision, ...history]);
      setCurrentDecision(null);
    }
  };

  const clearHistory = () => {
    saveHistoryToStorage([]);
  };

  return (
    <DecisionContext.Provider value={{
      history, currentDecision, startDecision, updateDecisionTitle, addOption, removeOption, saveAnswer, calculateResult, saveDecision, clearHistory
    }}>
      {children}
    </DecisionContext.Provider>
  );
}

export const useDecision = () => useContext(DecisionContext);
