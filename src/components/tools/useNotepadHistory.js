// src/components/tools/useNotepadHistory.js
import { useState, useEffect } from "react";

const HISTORY_KEY = "notepad_history";

export default function useNotepadHistory(current, setCurrent) {
  const [history, setHistory] = useState([]);
  const [showHistory, setShowHistory] = useState(false);

  useEffect(() => {
    const h = localStorage.getItem(HISTORY_KEY);
    setHistory(h ? JSON.parse(h) : []);
  }, []);
  // Keep history in localStorage sync
  useEffect(() => {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
  }, [history]);

  const addHistory = () => {
    if (!current.trim()) return;
    setHistory([current.trim(), ...history].slice(0, 50));
  };

  const clearHistory = () => {
    setHistory([]);
  };

  const loadHistory = (item) => {
    setCurrent(item);
  };

  return {
    history,
    addHistory,
    clearHistory,
    loadHistory,
    showHistory,
    setShowHistory,
  };
}
