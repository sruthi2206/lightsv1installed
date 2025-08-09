import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Card, CardContent } from "@/components/ui/card";
import { ChevronLeft, ChevronRight, DollarSign, Crown, Heart, Shield, Target, TrendingUp, Mail, Download } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface Question {
  id: number;
  question: string;
  answers: {
    text: string;
    archetype: 'innocent' | 'victim' | 'warrior' | 'martyr' | 'fool' | 'creator-artist' | 'tyrant' | 'magician';
  }[];
}

interface ArchetypeResult {
  innocent: number;
  victim: number;
  warrior: number;
  martyr: number;
  fool: number;
  'creator-artist': number;
  tyrant: number;
  magician: number;
}

const questions: Question[] = [
  {
    id: 1,
    question: "When you think about money, what's your first reaction?",
    answers: [
      { text: "Money is simple - I just need enough to get by", archetype: "innocent" },
      { text: "Money is scary and I worry I'll never have enough", archetype: "victim" },
      { text: "Money is power and I'm determined to make more", archetype: "warrior" },
      { text: "Money isn't important, I'd rather help others", archetype: "martyr" }
    ]
  },
  {
    id: 2,
    question: "How do you typically make financial decisions?",
    answers: [
      { text: "I trust that things will work out", archetype: "innocent" },
      { text: "I avoid making decisions and often procrastinate", archetype: "victim" },
      { text: "I research thoroughly and make strategic choices", archetype: "warrior" },
      { text: "I prioritize what's best for my family/others first", archetype: "martyr" }
    ]
  },
  {
    id: 3,
    question: "What's your relationship with spending money?",
    answers: [
      { text: "I spend on what I need without much thought", archetype: "innocent" },
      { text: "I feel guilty or anxious when I spend", archetype: "victim" },
      { text: "I invest in things that will bring returns", archetype: "warrior" },
      { text: "I spend on others more than myself", archetype: "martyr" }
    ]
  },
  {
    id: 4,
    question: "How do you handle financial setbacks?",
    answers: [
      { text: "I believe everything happens for a reason", archetype: "innocent" },
      { text: "I panic and assume the worst", archetype: "victim" },
      { text: "I see it as a challenge to overcome", archetype: "warrior" },
      { text: "I worry about how it affects others", archetype: "martyr" }
    ]
  },
  {
    id: 5,
    question: "What motivates you most about earning money?",
    answers: [
      { text: "Having enough to live comfortably", archetype: "innocent" },
      { text: "Feeling secure and protected", archetype: "victim" },
      { text: "Achieving my goals and dreams", archetype: "warrior" },
      { text: "Being able to support and give to others", archetype: "martyr" }
    ]
  },
  {
    id: 6,
    question: "When making a big purchase, you:",
    answers: [
      { text: "Buy what feels right in the moment", archetype: "fool" },
      { text: "Research extensively and compare options", archetype: "warrior" },
      { text: "Create or customize something unique", archetype: "creator-artist" },
      { text: "Choose the most prestigious or status option", archetype: "tyrant" }
    ]
  },
  {
    id: 7,
    question: "Your ideal way to make money would be:",
    answers: [
      { text: "Doing something fun and spontaneous", archetype: "fool" },
      { text: "Building a systematic business or career", archetype: "warrior" },
      { text: "Creating art, content, or innovative products", archetype: "creator-artist" },
      { text: "Leading and directing others", archetype: "tyrant" }
    ]
  },
  {
    id: 8,
    question: "How do you view wealthy people?",
    answers: [
      { text: "They're lucky and probably having fun", archetype: "fool" },
      { text: "They worked hard and deserve their success", archetype: "warrior" },
      { text: "They found a way to monetize their gifts", archetype: "creator-artist" },
      { text: "They know how to command respect and power", archetype: "tyrant" }
    ]
  },
  {
    id: 9,
    question: "When you have extra money, you typically:",
    answers: [
      { text: "Spend it on experiences or something fun", archetype: "fool" },
      { text: "Invest it strategically for the future", archetype: "warrior" },
      { text: "Use it to fund a creative project", archetype: "creator-artist" },
      { text: "Buy something that shows your success", archetype: "tyrant" }
    ]
  },
  {
    id: 10,
    question: "Your approach to money management is:",
    answers: [
      { text: "Go with the flow and see what happens", archetype: "fool" },
      { text: "Create detailed budgets and stick to plans", archetype: "warrior" },
      { text: "Focus on creative ways to generate income", archetype: "creator-artist" },
      { text: "Use money as a tool to build influence", archetype: "magician" }
    ]
  }
];

const archetypeInfo = {
  innocent: {
    name: "The Innocent",
    tagline: "Money is Simple",
    icon: Heart,
    color: "from-pink-400 to-rose-500",
    bgColor: "bg-pink-50",
    textColor: "text-pink-700",
    description: "You have a pure, uncomplicated relationship with money. You trust that your needs will be met.",
    strengths: ["Trusting", "Content", "Optimistic", "Low-stress approach", "Grateful"],
    challenges: ["May lack financial planning", "Can be naive about money risks", "Might not save enough", "Overly trusting"],
    tips: ["Start with simple budgeting", "Automate savings", "Learn basic investment principles", "Set gentle financial goals"]
  },
  victim: {
    name: "The Victim",
    tagline: "Money is Scary",
    icon: Shield,
    color: "from-gray-400 to-slate-500",
    bgColor: "bg-gray-50",
    textColor: "text-gray-700",
    description: "You often feel powerless around money and worry about financial security constantly.",
    strengths: ["Cautious", "Risk-aware", "Empathetic", "Values security", "Thoughtful"],
    challenges: ["Financial anxiety", "Analysis paralysis", "Self-limiting beliefs", "Avoidance behavior"],
    tips: ["Start with small wins", "Build emergency fund", "Challenge limiting beliefs", "Seek financial education"]
  },
  warrior: {
    name: "The Warrior",
    tagline: "Money is Power",
    icon: Target,
    color: "from-red-500 to-orange-600",
    bgColor: "bg-red-50",
    textColor: "text-red-700",
    description: "You're strategic and determined about money. You see financial success as achievable through effort.",
    strengths: ["Goal-oriented", "Strategic", "Disciplined", "Ambitious", "Results-focused"],
    challenges: ["May sacrifice relationships", "Workaholic tendencies", "Stress from constant striving", "All-or-nothing mindset"],
    tips: ["Balance work and life", "Diversify income streams", "Practice patience", "Celebrate small wins"]
  },
  martyr: {
    name: "The Martyr",
    tagline: "Money Isn't Everything",
    icon: Heart,
    color: "from-blue-400 to-indigo-500",
    bgColor: "bg-blue-50",
    textColor: "text-blue-700",
    description: "You prioritize others' needs over your own financial well-being and often undervalue yourself.",
    strengths: ["Generous", "Compassionate", "Value-driven", "Others-focused", "Humble"],
    challenges: ["Undercharges for services", "Neglects own needs", "Guilt around money", "People-pleasing"],
    tips: ["Value your worth", "Set boundaries", "Practice self-care", "Ask for fair compensation"]
  },
  fool: {
    name: "The Fool",
    tagline: "Money is Fun",
    icon: TrendingUp,
    color: "from-yellow-400 to-amber-500",
    bgColor: "bg-yellow-50",
    textColor: "text-yellow-700",
    description: "You have a playful, spontaneous approach to money and believe in taking risks for big rewards.",
    strengths: ["Optimistic", "Risk-taking", "Adaptable", "Creative", "Opportunistic"],
    challenges: ["Impulsive spending", "Lack of planning", "Inconsistent income", "May ignore consequences"],
    tips: ["Automate savings first", "Set fun money budget", "Learn from failures", "Balance risk with security"]
  },
  'creator-artist': {
    name: "The Creator/Artist",
    tagline: "Money Follows Passion",
    icon: Target,
    color: "from-purple-400 to-violet-500",
    bgColor: "bg-purple-50",
    textColor: "text-purple-700",
    description: "You believe money should come from doing what you love and expressing your creativity.",
    strengths: ["Creative", "Passionate", "Authentic", "Innovative", "Purpose-driven"],
    challenges: ["Irregular income", "Undervaluing creative work", "Feast or famine cycles", "Business skills gap"],
    tips: ["Diversify income streams", "Value your creativity", "Learn business basics", "Build passive income"]
  },
  tyrant: {
    name: "The Tyrant",
    tagline: "Money is Status",
    icon: Crown,
    color: "from-emerald-500 to-teal-600",
    bgColor: "bg-emerald-50",
    textColor: "text-emerald-700",
    description: "You use money as a tool for control and status, seeking financial power and recognition.",
    strengths: ["Ambitious", "Leadership-oriented", "Results-driven", "Confident", "Influential"],
    challenges: ["May exploit others", "Obsessed with status", "Relationship issues", "Never enough mentality"],
    tips: ["Practice generosity", "Build genuine relationships", "Find purpose beyond status", "Use power responsibly"]
  },
  magician: {
    name: "The Magician",
    tagline: "Money is Energy",
    icon: DollarSign,
    color: "from-indigo-500 to-purple-600",
    bgColor: "bg-indigo-50",
    textColor: "text-indigo-700",
    description: "You understand money as energy and have the ability to transform your financial reality.",
    strengths: ["Visionary", "Transformative", "Intuitive", "Wise", "Balanced"],
    challenges: ["May be too abstract", "Others don't understand approach", "Can overthink", "Perfectionist tendencies"],
    tips: ["Trust your intuition", "Take practical action", "Teach others your wisdom", "Stay grounded"]
  }
};

export default function MoneyArchetypeQuiz() {
  const [currentStep, setCurrentStep] = useState(0); // 0 = intro, 1-10 = questions, 11 = results
  const [answers, setAnswers] = useState<ArchetypeResult>({
    innocent: 0,
    victim: 0,
    warrior: 0,
    martyr: 0,
    fool: 0,
    'creator-artist': 0,
    tyrant: 0,
    magician: 0
  });
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [email, setEmail] = useState("");
  const [showEmailForm, setShowEmailForm] = useState(false);

  const handleAnswerSelect = (archetype: keyof ArchetypeResult) => {
    setAnswers(prev => ({ ...prev, [archetype]: prev[archetype] + 1 }));
    setSelectedAnswer(archetype);
    
    setTimeout(() => {
      if (currentStep < questions.length) {
        setCurrentStep(currentStep + 1);
      } else {
        setCurrentStep(11); // Results page
      }
      setSelectedAnswer(null);
    }, 500);
  };

  const getDominantArchetype = (): keyof ArchetypeResult => {
    let maxScore = 0;
    let dominantArchetype: keyof ArchetypeResult = 'innocent';
    
    Object.entries(answers).forEach(([archetype, score]) => {
      if (score > maxScore) {
        maxScore = score;
        dominantArchetype = archetype as keyof ArchetypeResult;
      }
    });
    
    return dominantArchetype;
  };

  const resetQuiz = () => {
    setCurrentStep(0);
    setAnswers({
      innocent: 0,
      victim: 0,
      warrior: 0,
      martyr: 0,
      fool: 0,
      'creator-artist': 0,
      tyrant: 0,
      magician: 0
    });
    setSelectedAnswer(null);
    setEmail("");
    setShowEmailForm(false);
  };

  const progress = currentStep === 0 ? 0 : currentStep === 11 ? 100 : (currentStep / questions.length) * 100;

  // Intro Screen
  if (currentStep === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50">
        <div className="container mx-auto px-4 py-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl mx-auto text-center"
          >
            <div className="mb-8">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-[#483D8B] to-green-500 rounded-full mb-6"
              >
                <DollarSign className="w-10 h-10 text-white" />
              </motion.div>
              
              <h1 className="text-5xl font-bold text-gray-900 mb-6">
                Discover Your Money Archetype
              </h1>
              
              <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
                Uncover your deep-rooted beliefs about money and wealth. Understanding your money archetype 
                helps you recognize patterns, overcome blocks, and create a healthier relationship with abundance.
              </p>
            </div>

            <div className="grid md:grid-cols-4 gap-4 mb-12">
              <Card className="border-2 border-pink-200 hover:border-pink-400 transition-colors">
                <CardContent className="p-4 text-center">
                  <Heart className="w-8 h-8 text-pink-500 mx-auto mb-3" />
                  <h3 className="text-sm font-semibold text-pink-700">Innocent</h3>
                  <p className="text-xs text-gray-500 mt-1">Simple & trusting</p>
                </CardContent>
              </Card>

              <Card className="border-2 border-gray-200 hover:border-gray-400 transition-colors">
                <CardContent className="p-4 text-center">
                  <Shield className="w-8 h-8 text-gray-500 mx-auto mb-3" />
                  <h3 className="text-sm font-semibold text-gray-700">Victim</h3>
                  <p className="text-xs text-gray-500 mt-1">Fearful & worried</p>
                </CardContent>
              </Card>

              <Card className="border-2 border-red-200 hover:border-red-400 transition-colors">
                <CardContent className="p-4 text-center">
                  <Target className="w-8 h-8 text-red-500 mx-auto mb-3" />
                  <h3 className="text-sm font-semibold text-red-700">Warrior</h3>
                  <p className="text-xs text-gray-500 mt-1">Strategic & driven</p>
                </CardContent>
              </Card>

              <Card className="border-2 border-blue-200 hover:border-blue-400 transition-colors">
                <CardContent className="p-4 text-center">
                  <Heart className="w-8 h-8 text-blue-500 mx-auto mb-3" />
                  <h3 className="text-sm font-semibold text-blue-700">Martyr</h3>
                  <p className="text-xs text-gray-500 mt-1">Others-focused</p>
                </CardContent>
              </Card>

              <Card className="border-2 border-yellow-200 hover:border-yellow-400 transition-colors">
                <CardContent className="p-4 text-center">
                  <TrendingUp className="w-8 h-8 text-yellow-500 mx-auto mb-3" />
                  <h3 className="text-sm font-semibold text-yellow-700">Fool</h3>
                  <p className="text-xs text-gray-500 mt-1">Playful & risky</p>
                </CardContent>
              </Card>

              <Card className="border-2 border-purple-200 hover:border-purple-400 transition-colors">
                <CardContent className="p-4 text-center">
                  <Target className="w-8 h-8 text-purple-500 mx-auto mb-3" />
                  <h3 className="text-sm font-semibold text-purple-700">Creator</h3>
                  <p className="text-xs text-gray-500 mt-1">Passionate & artistic</p>
                </CardContent>
              </Card>

              <Card className="border-2 border-emerald-200 hover:border-emerald-400 transition-colors">
                <CardContent className="p-4 text-center">
                  <Crown className="w-8 h-8 text-emerald-500 mx-auto mb-3" />
                  <h3 className="text-sm font-semibold text-emerald-700">Tyrant</h3>
                  <p className="text-xs text-gray-500 mt-1">Power & status</p>
                </CardContent>
              </Card>

              <Card className="border-2 border-indigo-200 hover:border-indigo-400 transition-colors">
                <CardContent className="p-4 text-center">
                  <DollarSign className="w-8 h-8 text-indigo-500 mx-auto mb-3" />
                  <h3 className="text-sm font-semibold text-indigo-700">Magician</h3>
                  <p className="text-xs text-gray-500 mt-1">Transformative & wise</p>
                </CardContent>
              </Card>
            </div>

            <Button
              onClick={() => setCurrentStep(1)}
              size="lg"
              className="bg-gradient-to-r from-[#483D8B] to-green-500 text-white px-8 py-4 text-lg hover:opacity-90 transition-opacity"
              data-testid="button-start-quiz"
            >
              Discover My Money Archetype
              <ChevronRight className="w-5 h-5 ml-2" />
            </Button>
          </motion.div>
        </div>
      </div>
    );
  }

  // Questions
  if (currentStep >= 1 && currentStep <= questions.length) {
    const currentQuestion = questions[currentStep - 1];
    
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-green-50">
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-3xl mx-auto">
            {/* Progress Bar */}
            <div className="mb-8">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm text-gray-600">Question {currentStep} of {questions.length}</span>
                <span className="text-sm text-gray-600">{Math.round(progress)}% Complete</span>
              </div>
              <Progress value={progress} className="h-2" />
            </div>

            {/* Back Button */}
            {currentStep > 1 && (
              <Button
                variant="ghost"
                onClick={() => setCurrentStep(currentStep - 1)}
                className="mb-6"
                data-testid="button-back"
              >
                <ChevronLeft className="w-4 h-4 mr-2" />
                Previous Question
              </Button>
            )}

            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="bg-white rounded-2xl shadow-lg p-8"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">
                {currentQuestion.question}
              </h2>

              <div className="space-y-4">
                {currentQuestion.answers.map((answer, index) => (
                  <motion.button
                    key={index}
                    onClick={() => handleAnswerSelect(answer.archetype)}
                    className={`w-full p-6 rounded-xl border-2 text-left transition-all hover:border-[#483D8B] hover:shadow-md ${
                      selectedAnswer === answer.archetype
                        ? 'border-[#483D8B] bg-[#483D8B]/10 transform scale-105'
                        : 'border-gray-200 hover:border-[#483D8B]'
                    }`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    data-testid={`answer-${answer.archetype}`}
                  >
                    <span className="text-lg text-gray-800">{answer.text}</span>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    );
  }

  // Results Page
  const dominantArchetype = getDominantArchetype();
  const archetypeData = archetypeInfo[dominantArchetype];
  const IconComponent = archetypeData.icon;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-green-50">
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className={`inline-flex items-center justify-center w-24 h-24 bg-gradient-to-r ${archetypeData.color} rounded-full mb-6`}
            >
              <IconComponent className="w-12 h-12 text-white" />
            </motion.div>
            
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              <span className={archetypeData.textColor}>{archetypeData.name}</span>
            </h1>
            
            <p className="text-xl font-semibold text-gray-600 mb-4">
              {archetypeData.tagline}
            </p>
            
            <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
              {archetypeData.description}
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* Strengths */}
            <Card className={`${archetypeData.bgColor} border-2`}>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-4">Your Money Strengths</h3>
                <div className="space-y-2">
                  {archetypeData.strengths.map((strength, index) => (
                    <Badge key={index} variant="secondary" className="mr-2 mb-2">
                      {strength}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Challenges */}
            <Card className="border-2">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-4">Growth Areas</h3>
                <div className="space-y-2">
                  {archetypeData.challenges.map((challenge, index) => (
                    <Badge key={index} variant="outline" className="mr-2 mb-2">
                      {challenge}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Money Tips */}
          <Card className="mb-12">
            <CardContent className="p-8">
              <h3 className="text-2xl font-semibold mb-6 text-center">Money Tips for {archetypeData.name}</h3>
              <div className="grid md:grid-cols-2 gap-4">
                {archetypeData.tips.map((tip, index) => (
                  <div key={index} className="flex items-start p-3 bg-gray-50 rounded-lg">
                    <DollarSign className="w-5 h-5 text-[#483D8B] mr-3 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{tip}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Why It's Important */}
          <Card className="bg-gradient-to-r from-[#483D8B] to-green-600 text-white mb-12">
            <CardContent className="p-8">
              <h3 className="text-2xl font-semibold mb-4 text-center">Transform Your Money Story</h3>
              <p className="text-lg leading-relaxed text-center">
                💰 Understanding your money archetype reveals the unconscious patterns that drive your financial decisions. 
                When you recognize these patterns, you can heal money blocks, release limiting beliefs, and create a new 
                relationship with abundance that aligns with your highest self.
              </p>
            </CardContent>
          </Card>

          {/* Call to Action */}
          <div className="text-center space-y-6">
            <AnimatePresence>
              {!showEmailForm ? (
                <motion.div
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-4"
                >
                  <Button
                    onClick={() => setShowEmailForm(true)}
                    size="lg"
                    className="bg-gradient-to-r from-[#483D8B] to-green-600 text-white px-8 py-4 text-lg hover:opacity-90 transition-opacity"
                    data-testid="button-get-plan"
                  >
                    <Mail className="w-5 h-5 mr-2" />
                    Get Your Money Transformation Guide
                  </Button>
                  
                  <p className="text-gray-600">
                    Receive personalized strategies to heal your money blocks and attract abundance
                  </p>
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white rounded-xl p-6 max-w-md mx-auto shadow-lg"
                >
                  <h3 className="text-xl font-semibold mb-4">Get Your Transformation Guide</h3>
                  <div className="space-y-4">
                    <input
                      type="email"
                      placeholder="Enter your email address"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#483D8B]"
                      data-testid="input-email"
                    />
                    <Button
                      onClick={() => {
                        // Handle email submission here
                        alert(`Thank you! Your ${archetypeData.name} money transformation guide will be sent to ${email}`);
                        setShowEmailForm(false);
                      }}
                      className="w-full bg-[#483D8B] hover:bg-[#483D8B]/90"
                      data-testid="button-submit-email"
                    >
                      <Download className="w-4 h-4 mr-2" />
                      Send My Guide
                    </Button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <Button
              variant="outline"
              onClick={resetQuiz}
              className="mt-6"
              data-testid="button-retake-quiz"
            >
              Retake Quiz
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}