import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Link } from 'wouter';
import { ArrowLeft, Brain, Heart, Leaf } from 'lucide-react';

// Quiz questions with scoring (1 = Rarely, 2 = Sometimes, 3 = Often)
const questions = [
  {
    id: 1,
    text: "When you eat, do you pay attention to taste, texture, and smell — or are you distracted by screens or thoughts?",
    options: [
      { text: "I'm almost always distracted by screens, thoughts, or multitasking while eating", score: 1 },
      { text: "I sometimes notice my food, but often get distracted", score: 2 },
      { text: "I regularly pay attention to the taste, texture, and smell of my food", score: 3 }
    ]
  },
  {
    id: 2,
    text: "When someone speaks to you, do you truly listen without planning your response?",
    options: [
      { text: "I usually think about my response while they're still talking", score: 1 },
      { text: "I sometimes listen fully, but often prepare my response", score: 2 },
      { text: "I regularly give my full attention and listen without planning my response", score: 3 }
    ]
  },
  {
    id: 3,
    text: "Do you notice your breath during the day, especially in moments of stress?",
    options: [
      { text: "I rarely think about my breathing unless someone reminds me", score: 1 },
      { text: "I sometimes notice my breath, especially when stressed", score: 2 },
      { text: "I regularly check in with my breathing throughout the day", score: 3 }
    ]
  },
  {
    id: 4,
    text: "When walking, do you pay attention to your surroundings, body movement, and pace?",
    options: [
      { text: "I'm usually lost in thought or on my phone while walking", score: 1 },
      { text: "I sometimes notice my surroundings, but often walk on autopilot", score: 2 },
      { text: "I regularly pay attention to my body, pace, and environment while walking", score: 3 }
    ]
  },
  {
    id: 5,
    text: "Do you regularly check in with your emotions without judgment?",
    options: [
      { text: "I rarely pause to notice how I'm feeling emotionally", score: 1 },
      { text: "I sometimes check in with my emotions, but often judge them", score: 2 },
      { text: "I regularly observe my emotions with curiosity and without judgment", score: 3 }
    ]
  },
  {
    id: 6,
    text: "How often do you bring yourself back when your mind wanders?",
    options: [
      { text: "I rarely notice when my mind wanders and don't actively redirect it", score: 1 },
      { text: "I sometimes catch my mind wandering and gently return focus", score: 2 },
      { text: "I regularly notice mind-wandering and skillfully bring attention back", score: 3 }
    ]
  },
  {
    id: 7,
    text: "Do you notice small joys (like sunlight, a smile, or birdsong) without rushing past them?",
    options: [
      { text: "I rarely slow down to appreciate small moments of beauty or joy", score: 1 },
      { text: "I sometimes notice pleasant moments but don't often pause for them", score: 2 },
      { text: "I regularly pause to appreciate small joys and beautiful moments", score: 3 }
    ]
  },
  {
    id: 8,
    text: "Do you take intentional pauses before reacting to situations?",
    options: [
      { text: "I usually react immediately without thinking", score: 1 },
      { text: "I sometimes pause before reacting, but not consistently", score: 2 },
      { text: "I regularly take a moment to pause and consider before responding", score: 3 }
    ]
  },
  {
    id: 9,
    text: "Do you focus on one task at a time instead of multitasking?",
    options: [
      { text: "I'm constantly multitasking and jumping between different activities", score: 1 },
      { text: "I sometimes focus on one task, but often get pulled into multitasking", score: 2 },
      { text: "I regularly give my full attention to one task at a time", score: 3 }
    ]
  },
  {
    id: 10,
    text: "How often do you reflect on your day before sleeping?",
    options: [
      { text: "I rarely think about my day before falling asleep", score: 1 },
      { text: "I sometimes reflect on my day, but not as a regular practice", score: 2 },
      { text: "I regularly take time to reflect on my day before sleeping", score: 3 }
    ]
  },
  {
    id: 11,
    text: "When you feel stressed or anxious, do you notice physical sensations in your body?",
    options: [
      { text: "I rarely notice how stress affects my body physically", score: 1 },
      { text: "I sometimes notice physical tension or sensations when stressed", score: 2 },
      { text: "I regularly tune into physical sensations and use them as mindfulness cues", score: 3 }
    ]
  },
  {
    id: 12,
    text: "Do you practice gratitude or appreciation regularly?",
    options: [
      { text: "I rarely take time to appreciate what I have", score: 1 },
      { text: "I sometimes feel grateful but don't practice it intentionally", score: 2 },
      { text: "I regularly practice gratitude and appreciation as part of my routine", score: 3 }
    ]
  },
  {
    id: 13,
    text: "How aware are you of your thoughts and mental patterns?",
    options: [
      { text: "I'm rarely aware of my thought patterns or mental habits", score: 1 },
      { text: "I sometimes notice my thoughts but don't observe them regularly", score: 2 },
      { text: "I regularly observe my thoughts and mental patterns with curiosity", score: 3 }
    ]
  },
  {
    id: 14,
    text: "Do you create intentional moments of stillness or quiet in your day?",
    options: [
      { text: "My days are constantly busy with little to no quiet time", score: 1 },
      { text: "I sometimes have quiet moments but don't plan them intentionally", score: 2 },
      { text: "I regularly create intentional moments of stillness and quiet", score: 3 }
    ]
  },
  {
    id: 15,
    text: "When faced with difficult emotions, do you allow yourself to feel them without trying to fix or escape?",
    options: [
      { text: "I usually try to avoid, distract from, or fix difficult emotions quickly", score: 1 },
      { text: "I sometimes sit with difficult emotions but often want to escape them", score: 2 },
      { text: "I regularly allow difficult emotions to be present without immediately trying to change them", score: 3 }
    ]
  }
];

// Mindfulness level classifications
const mindfulnessLevels = {
  beginner: {
    name: "Beginning Mindfulness Explorer",
    range: "15-25 points",
    icon: <Leaf className="w-8 h-8 text-green-500" />,
    description: "You're at the start of your mindfulness journey, and that's perfectly okay! Everyone begins somewhere, and recognizing the value of mindfulness is already a significant first step.",
    insights: [
      "You may find your mind is often busy with thoughts about the past or future",
      "Daily activities often happen on autopilot without full awareness",
      "You might feel like life is rushing by without time to pause and reflect",
      "Stress and emotions sometimes feel overwhelming or difficult to manage"
    ],
    recommendations: [
      "Start with just 2-3 minutes of daily mindful breathing",
      "Practice eating one meal per day without distractions",
      "Set phone reminders to pause and take three conscious breaths",
      "Try a guided meditation app for beginners",
      "Choose one daily activity (like brushing teeth) to do mindfully"
    ],
    affirmation: "Remember: Mindfulness is a practice, not a perfect state. Every moment of awareness you cultivate is valuable."
  },
  developing: {
    name: "Developing Mindfulness Practitioner",
    range: "26-35 points",
    icon: <Heart className="w-8 h-8 text-blue-500" />,
    description: "You're developing a solid foundation of mindfulness! You have good awareness in some areas and are beginning to integrate mindful practices into your daily life.",
    insights: [
      "You can sometimes catch your mind wandering and bring attention back",
      "You have moments of appreciation for simple pleasures and present experiences",
      "You're beginning to notice the connection between thoughts, emotions, and physical sensations",
      "You understand the value of pausing before reacting, though it's not yet consistent"
    ],
    recommendations: [
      "Extend your mindfulness practice to 5-10 minutes daily",
      "Practice mindful listening in one conversation each day",
      "Try walking meditation for 5-10 minutes several times per week",
      "Keep a brief gratitude journal noting 3 things daily",
      "Practice the 'STOP' technique: Stop, Take a breath, Observe, Proceed mindfully"
    ],
    affirmation: "You're building strong mindfulness habits. Continue to be patient and kind with yourself as you grow."
  },
  advanced: {
    name: "Advanced Mindfulness Practitioner",
    range: "36-45 points",
    icon: <Brain className="w-8 h-8 text-purple-500" />,
    description: "Excellent! You have developed strong mindfulness skills and are integrating awareness into many aspects of your daily life. You understand both the practice and the deeper principles of mindful living.",
    insights: [
      "You regularly notice thoughts and emotions without being overwhelmed by them",
      "You can maintain presence and awareness even during challenging situations",
      "You appreciate simple moments and find joy in everyday experiences",
      "You understand the value of non-judgmental awareness and practice it consistently"
    ],
    recommendations: [
      "Deepen your practice with longer meditation sessions (15-30 minutes)",
      "Explore advanced techniques like loving-kindness meditation or body scanning",
      "Consider attending mindfulness retreats or workshops",
      "Practice mindfulness in challenging situations as they arise",
      "Share your mindfulness knowledge with others who might benefit"
    ],
    affirmation: "Your mindfulness practice is a gift to yourself and others. Continue to cultivate this awareness with compassion and curiosity."
  }
};

export default function MindfulnessQuiz() {
  const [currentStep, setCurrentStep] = useState(0);
  const [totalScore, setTotalScore] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  const progress = ((currentStep + 1) / questions.length) * 100;

  const handleAnswer = (selectedOption: { text: string; score: number }) => {
    const newScore = totalScore + selectedOption.score;
    setTotalScore(newScore);

    // Move to next question or finish
    if (currentStep < questions.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setIsComplete(true);
    }
  };

  const resetQuiz = () => {
    setCurrentStep(0);
    setTotalScore(0);
    setIsComplete(false);
  };

  const getMindfulnessLevel = (score: number) => {
    if (score <= 25) return mindfulnessLevels.beginner;
    if (score <= 35) return mindfulnessLevels.developing;
    return mindfulnessLevels.advanced;
  };

  // Show results
  if (isComplete) {
    const level = getMindfulnessLevel(totalScore);
    
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50 p-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <Link href="/" className="inline-flex items-center gap-2 text-green-600 hover:text-green-700 mb-4">
              <ArrowLeft className="w-4 h-4" />
              Back to Dashboard
            </Link>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent mb-2">
              Your Mindfulness Assessment Results
            </h1>
            <p className="text-gray-600 text-lg">Total Score: {totalScore} out of 45 points</p>
          </div>

          <div className="space-y-8">
            {/* Main Result Card */}
            <Card className="overflow-hidden shadow-xl border-0">
              <CardHeader className="bg-gradient-to-r from-green-500 to-blue-500 text-white text-center py-12">
                <div className="flex justify-center mb-4">
                  {level.icon}
                </div>
                <CardTitle className="text-3xl mb-4">{level.name}</CardTitle>
                <p className="text-xl opacity-90">{level.range}</p>
              </CardHeader>
              <CardContent className="p-8">
                <div className="prose max-w-none">
                  <p className="text-gray-700 leading-relaxed text-lg mb-6">{level.description}</p>
                  
                  <div className="p-6 bg-gradient-to-r from-green-50 to-blue-50 rounded-lg">
                    <h3 className="text-xl font-semibold text-gray-800 mb-4">Key Insight</h3>
                    <p className="text-gray-700 italic text-lg">"{level.affirmation}"</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Insights & Recommendations */}
            <div className="grid md:grid-cols-2 gap-8">
              <Card className="shadow-lg">
                <CardHeader className="bg-blue-50">
                  <CardTitle className="text-blue-800 flex items-center gap-2">
                    <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                    Your Current Patterns
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <ul className="space-y-3">
                    {level.insights.map((insight, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-gray-700">{insight}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <Card className="shadow-lg">
                <CardHeader className="bg-green-50">
                  <CardTitle className="text-green-800 flex items-center gap-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    Recommended Practices
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <ul className="space-y-3">
                    {level.recommendations.map((recommendation, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-gray-700">{recommendation}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>

            {/* Score Breakdown */}
            <Card className="shadow-lg">
              <CardHeader className="bg-purple-50">
                <CardTitle className="text-purple-800 text-center">Understanding Your Score</CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="grid md:grid-cols-3 gap-6 text-center">
                  <div className="p-4 bg-red-50 rounded-lg">
                    <h4 className="font-semibold text-red-700 mb-2">Beginning Level</h4>
                    <p className="text-2xl font-bold text-red-600">15-25</p>
                    <p className="text-sm text-gray-600 mt-2">Starting your mindfulness journey</p>
                  </div>
                  <div className="p-4 bg-yellow-50 rounded-lg">
                    <h4 className="font-semibold text-yellow-700 mb-2">Developing Level</h4>
                    <p className="text-2xl font-bold text-yellow-600">26-35</p>
                    <p className="text-sm text-gray-600 mt-2">Building consistent awareness</p>
                  </div>
                  <div className="p-4 bg-green-50 rounded-lg">
                    <h4 className="font-semibold text-green-700 mb-2">Advanced Level</h4>
                    <p className="text-2xl font-bold text-green-600">36-45</p>
                    <p className="text-sm text-gray-600 mt-2">Integrated mindful living</p>
                  </div>
                </div>
                
                <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                  <p className="text-center text-gray-700">
                    <strong>Your Score: {totalScore}/45</strong> - Remember, mindfulness is a practice, not a destination. 
                    Every step forward in awareness is meaningful progress.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Action Buttons */}
            <div className="flex justify-center gap-4">
              <Button
                onClick={resetQuiz}
                variant="outline"
                className="border-green-600 text-green-600 hover:bg-green-600 hover:text-white"
                data-testid="button-retake-quiz"
              >
                Retake Assessment
              </Button>
              <Link href="/dashboard">
                <Button className="bg-green-600 hover:bg-green-700" data-testid="button-dashboard">
                  Continue to Dashboard
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Show quiz questions
  const currentQuestion = questions[currentStep];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50 p-4">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 text-green-600 hover:text-green-700 mb-4">
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </Link>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent mb-2">
            Mindfulness Assessment
          </h1>
          <p className="text-gray-600">
            Discover your current level of mindful awareness
          </p>
        </div>

        <div className="mb-6">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm text-gray-600">Question {currentStep + 1} of {questions.length}</span>
            <span className="text-sm text-gray-600">{Math.round(progress)}% Complete</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        <Card className="shadow-xl">
          <CardHeader>
            <CardTitle className="text-xl text-center text-green-700">
              {currentQuestion.text}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {currentQuestion.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswer(option)}
                className="w-full p-4 text-left border border-gray-200 rounded-lg hover:border-green-500 hover:bg-green-50 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-green-500"
                data-testid={`option-${index}`}
              >
                <span className="text-gray-800">{option.text}</span>
              </button>
            ))}
          </CardContent>
        </Card>

        <div className="mt-6 text-center">
          <p className="text-sm text-gray-600">
            Answer honestly - there are no right or wrong responses, only insights into your current mindfulness practice.
          </p>
        </div>
      </div>
    </div>
  );
}