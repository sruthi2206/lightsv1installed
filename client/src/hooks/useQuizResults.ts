import { useState, useEffect } from 'react';

interface MoneyArchetypeResult {
  primary?: string;
  secondary?: string;
  archetype?: string;
  scores?: Record<string, number>;
  percentage?: Record<string, number>;
}

interface MindfulnessResult {
  score: number;
  level: string;
  category?: string;
}

interface AyurvedicResult {
  primaryDosha?: string;
  secondaryDosha?: string;
  dosha?: string;
  scores?: Record<string, number>;
}

interface QuizResults {
  moneyArchetype: MoneyArchetypeResult | null;
  mindfulness: MindfulnessResult | null;
  ayurvedic: AyurvedicResult | null;
}

export const useQuizResults = () => {
  const [results, setResults] = useState<QuizResults>({
    moneyArchetype: null,
    mindfulness: null,
    ayurvedic: null
  });

  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadResults = () => {
      try {
        // Load Money Archetype results
        const moneyArchetypeData = localStorage.getItem('moneyArchetypeResult');
        const moneyArchetype = moneyArchetypeData ? JSON.parse(moneyArchetypeData) : null;

        // Load Mindfulness results
        const mindfulnessData = localStorage.getItem('mindfulnessResult');
        const mindfulness = mindfulnessData ? JSON.parse(mindfulnessData) : null;

        // Load Ayurvedic results
        const ayurvedicData = localStorage.getItem('ayurvedicResult');
        const ayurvedic = ayurvedicData ? JSON.parse(ayurvedicData) : null;

        setResults({
          moneyArchetype,
          mindfulness,
          ayurvedic
        });
      } catch (error) {
        console.error('Error loading quiz results:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadResults();

    // Listen for storage changes to update results when quizzes are completed
    const handleStorageChange = (event: StorageEvent) => {
      if (event.key?.includes('Result') || event.key?.includes('result')) {
        loadResults();
      }
    };

    window.addEventListener('storage', handleStorageChange);
    
    // Also listen for custom events when quiz results are updated in the same tab
    const handleQuizUpdate = () => {
      loadResults();
    };

    window.addEventListener('quiz-result-updated', handleQuizUpdate);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('quiz-result-updated', handleQuizUpdate);
    };
  }, []);

  const refreshResults = () => {
    setIsLoading(true);
    const loadResults = () => {
      try {
        const moneyArchetypeData = localStorage.getItem('moneyArchetypeResult');
        const moneyArchetype = moneyArchetypeData ? JSON.parse(moneyArchetypeData) : null;

        const mindfulnessData = localStorage.getItem('mindfulnessResult');
        const mindfulness = mindfulnessData ? JSON.parse(mindfulnessData) : null;

        const ayurvedicData = localStorage.getItem('ayurvedicResult');
        const ayurvedic = ayurvedicData ? JSON.parse(ayurvedicData) : null;

        setResults({
          moneyArchetype,
          mindfulness,
          ayurvedic
        });
      } catch (error) {
        console.error('Error refreshing quiz results:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadResults();
  };

  return {
    results,
    isLoading,
    refreshResults
  };
};