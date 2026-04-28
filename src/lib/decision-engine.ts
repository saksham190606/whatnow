import { Decision, Option, DecisionResult } from './store';

// Helper to hash a string to a predictable number (for consistent mock scoring)
const hashString = (str: string): number => {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }
  return Math.abs(hash);
};

// Generates a consistent 1-10 base score for an option on a specific category
const getBaseScore = (optionName: string, category: string): number => {
  const hash = hashString((optionName.trim().toLowerCase() + category));
  return (hash % 10) + 1; // 1 to 10
};

export const calculateDecision = (decision: Decision): DecisionResult => {
  if (decision.options.length === 0) {
    return { winnerId: '', confidence: 0, breakdown: {} };
  }

  // Define weights based on answers
  const weights: Record<string, number> = {
    budget: 1.0,
    performance: 1.0,
    battery: 1.0,
    looks: 1.0,
    camera: 1.0,
    portability: 1.0,
    value: 1.0,
  };

  // Adjust weights from answers
  Object.entries(decision.answers).forEach(([questionId, answer]) => {
    // Priority question
    if (questionId === 'priority' && typeof answer === 'string') {
      weights[answer] += 2.0; 
    }
    
    // Budget slider - lower budget means more sensitivity to budget/value
    if (questionId === 'budget' && typeof answer === 'number') {
      if (answer < 1000) {
        weights.budget += 1.5;
        weights.value += 1.0;
      } else if (answer > 3000) {
        weights.budget -= 0.5;
        weights.performance += 0.5;
      }
    }

    // Urgency (if added later)
    if (questionId === 'urgency' && typeof answer === 'string') {
      if (answer === 'now') weights.value -= 0.2;
    }
  });

  // Calculate scores
  const optionScores: Record<string, number> = {};
  const categories = Object.keys(weights);
  
  decision.options.forEach(opt => {
    let weightedSum = 0;
    let totalWeight = 0;
    
    categories.forEach(cat => {
      const baseVal = getBaseScore(opt.name, cat);
      const w = weights[cat] || 1;
      weightedSum += baseVal * w;
      totalWeight += w;
    });

    // Normalize to 0-100 scale approximately
    optionScores[opt.id] = (weightedSum / (totalWeight * 10)) * 100;
  });

  // Find winner
  let sortedOptions = [...decision.options].sort((a, b) => optionScores[b.id] - optionScores[a.id]);
  let winnerId = sortedOptions[0].id;
  let maxScore = optionScores[winnerId];
  let secondScore = sortedOptions.length > 1 ? optionScores[sortedOptions[1].id] : 0;

  // Confidence = gap between first and second relative to max
  let confidence = 50; 
  if (secondScore > 0 && maxScore > 0) {
    const margin = maxScore - secondScore;
    // If margin is 10pts, confidence is around 75. If 20pts, 90+.
    confidence = Math.min(98, Math.max(51, Math.round(50 + margin * 2.5)));
  } else if (sortedOptions.length === 1) {
    confidence = 99; // Only one option
  }

  return {
    winnerId,
    confidence,
    breakdown: optionScores
  };
};
