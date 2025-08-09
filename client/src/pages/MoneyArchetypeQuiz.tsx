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
    archetype: 'undeserving' | 'overgiver' | 'starving-artist' | 'scarcity-keeper' | 'rebel' | 'avoider' | 'martyr';
  }[];
}

interface ArchetypeResult {
  undeserving: number;
  overgiver: number;
  'starving-artist': number;
  'scarcity-keeper': number;
  rebel: number;
  avoider: number;
  martyr: number;
}

const questions: Question[] = [
  {
    id: 1,
    question: "How do you feel when someone offers you an unexpected gift or opportunity?",
    answers: [
      { text: "I wonder if I really deserve it.", archetype: "undeserving" },
      { text: "I feel I need to give something back immediately.", archetype: "overgiver" },
      { text: "I'm grateful, but I'd rather earn it through my work.", archetype: "starving-artist" }
    ]
  },
  {
    id: 2,
    question: "Which best describes your relationship to charging for your work?",
    answers: [
      { text: "I keep prices low so no one feels burdened.", archetype: "overgiver" },
      { text: "I undercharge because I don't want to seem greedy.", archetype: "starving-artist" },
      { text: "I price high but feel nervous about asking for payment.", archetype: "undeserving" }
    ]
  },
  {
    id: 3,
    question: "When you think about the financial system…",
    answers: [
      { text: "I don't trust it and would rather avoid it.", archetype: "rebel" },
      { text: "It feels rigged, but I still want to find a way in.", archetype: "scarcity-keeper" },
      { text: "I don't think about it much — it's stressful.", archetype: "avoider" }
    ]
  },
  {
    id: 4,
    question: "What's your reaction to having extra money left at the end of the month?",
    answers: [
      { text: "Save every bit, you never know what might happen.", archetype: "scarcity-keeper" },
      { text: "Give to someone who needs it more.", archetype: "martyr" },
      { text: "Spend it on something I've wanted — I earned it.", archetype: "rebel" }
    ]
  },
  {
    id: 5,
    question: "How comfortable are you talking about money with loved ones?",
    answers: [
      { text: "I avoid it — it always feels awkward.", archetype: "avoider" },
      { text: "I'm fine discussing it, but I feel guilty if I have more than others.", archetype: "martyr" },
      { text: "I get defensive; people judge how I use it.", archetype: "rebel" }
    ]
  },
  {
    id: 6,
    question: "If someone compliments you on your work…",
    answers: [
      { text: "I downplay it — I'm not that special.", archetype: "undeserving" },
      { text: "I thank them and give credit to everyone else.", archetype: "overgiver" },
      { text: "I say thanks but still feel I should have done better.", archetype: "starving-artist" }
    ]
  },
  {
    id: 7,
    question: "What's your first reaction when you see a big bill arrive?",
    answers: [
      { text: "Panic — will I have enough?", archetype: "scarcity-keeper" },
      { text: "Avoid opening it until later.", archetype: "avoider" },
      { text: "Feel annoyed that these systems control our lives.", archetype: "rebel" }
    ]
  },
  {
    id: 8,
    question: "Which feels most true for you?",
    answers: [
      { text: "Having a lot of money while others suffer feels wrong.", archetype: "martyr" },
      { text: "If I'm truly passionate, money shouldn't be my focus.", archetype: "starving-artist" },
      { text: "I have to give more than I take to be valued.", archetype: "overgiver" }
    ]
  },
  {
    id: 9,
    question: "How do you feel about investing in yourself (courses, tools, self-care)?",
    answers: [
      { text: "I'm not sure I'm worth the investment.", archetype: "undeserving" },
      { text: "I worry it's wasteful if others are struggling.", archetype: "martyr" },
      { text: "I think it's important, but I rarely follow through.", archetype: "avoider" }
    ]
  },
  {
    id: 10,
    question: "When you see someone with massive wealth…",
    answers: [
      { text: "I wonder if they compromised their integrity.", archetype: "rebel" },
      { text: "I feel it's unfair when so many have so little.", archetype: "martyr" },
      { text: "I think they must know something I don't.", archetype: "scarcity-keeper" }
    ]
  },
  {
    id: 11,
    question: "What best describes your giving style?",
    answers: [
      { text: "Give freely without expecting anything in return.", archetype: "overgiver" },
      { text: "Give cautiously — I need to ensure I have enough.", archetype: "scarcity-keeper" },
      { text: "Give in ways that align with my values, not just money.", archetype: "rebel" }
    ]
  },
  {
    id: 12,
    question: "How do you respond to financial opportunities?",
    answers: [
      { text: "Question if I'm ready or worthy of it.", archetype: "undeserving" },
      { text: "Worry about the risk and keep my savings untouched.", archetype: "scarcity-keeper" },
      { text: "Take action only if it doesn't feel like 'selling out.'", archetype: "rebel" }
    ]
  },
  {
    id: 13,
    question: "What role does guilt play in your financial life?",
    answers: [
      { text: "I feel guilty if I keep more than I give.", archetype: "martyr" },
      { text: "I feel guilty asking for fair pay.", archetype: "starving-artist" },
      { text: "I feel guilty saying no to someone who needs money.", archetype: "overgiver" }
    ]
  },
  {
    id: 14,
    question: "If you had to sum up your money struggles in one word…",
    answers: [
      { text: "Worthiness", archetype: "undeserving" },
      { text: "Burnout", archetype: "overgiver" },
      { text: "Survival", archetype: "starving-artist" }
    ]
  },
  {
    id: 15,
    question: "When managing money tasks (budgeting, bills, tracking)…",
    answers: [
      { text: "I procrastinate until it's urgent.", archetype: "avoider" },
      { text: "I do it but it makes me anxious.", archetype: "scarcity-keeper" },
      { text: "I find ways to simplify or avoid the whole system.", archetype: "rebel" }
    ]
  },
  {
    id: 16,
    question: "What's your hidden money fear?",
    answers: [
      { text: "That I'll never truly be good enough to succeed.", archetype: "undeserving" },
      { text: "That people will only love me for what I give.", archetype: "overgiver" },
      { text: "That wealth will take me away from my values.", archetype: "rebel" }
    ]
  },
  {
    id: 17,
    question: "How do you feel when someone offers to help you financially?",
    answers: [
      { text: "Awkward, like I shouldn't accept it.", archetype: "undeserving" },
      { text: "Relieved but worried about owing them.", archetype: "scarcity-keeper" },
      { text: "Happy, but I'll repay them immediately.", archetype: "overgiver" }
    ]
  },
  {
    id: 18,
    question: "Which phrase feels most like you?",
    answers: [
      { text: "Money complicates life.", archetype: "avoider" },
      { text: "There's never enough.", archetype: "scarcity-keeper" },
      { text: "If I have more, I must give more.", archetype: "martyr" }
    ]
  },
  {
    id: 19,
    question: "What's your spending style?",
    answers: [
      { text: "Frugal, even when I can afford more.", archetype: "scarcity-keeper" },
      { text: "Spend freely on others, not much on myself.", archetype: "overgiver" },
      { text: "Avoid looking at the numbers at all.", archetype: "avoider" }
    ]
  },
  {
    id: 20,
    question: "If you suddenly received $100,000…",
    answers: [
      { text: "I'd invest in my creative or passion projects.", archetype: "starving-artist" },
      { text: "I'd use it to help my family or community.", archetype: "martyr" },
      { text: "I'd question the strings attached.", archetype: "rebel" }
    ]
  },
  {
    id: 21,
    question: "Which statement do you agree with most?",
    answers: [
      { text: "I'm more comfortable giving than receiving.", archetype: "overgiver" },
      { text: "I can live simply — money isn't everything.", archetype: "starving-artist" },
      { text: "I wish I felt safer with money.", archetype: "undeserving" }
    ]
  }
];

const archetypeInfo = {
  undeserving: {
    name: "The Undeserving",
    tagline: "Struggles with Worthiness",
    icon: Heart,
    color: "from-pink-400 to-rose-500",
    bgColor: "bg-pink-50",
    textColor: "text-pink-700",
    corePattern: "Deep down, you don't feel worthy of financial success or abundance.",
    description: "You often question whether you deserve good things and struggle with imposter syndrome around money.",
    strengths: ["Humble", "Grateful", "Empathetic", "Hard-working", "Authentic"],
    challenges: ["Self-worth issues", "Undercharging", "Imposter syndrome", "Accepting help", "Setting boundaries"],
    tips: ["Practice daily affirmations", "Track your wins", "Work on self-worth", "Accept compliments gracefully"],
    reflection: "What would change if you truly believed you were worthy of abundance?"
  },
  overgiver: {
    name: "The Overgiver",
    tagline: "Gives More Than They Receive",
    icon: Heart,
    color: "from-blue-400 to-indigo-500",
    bgColor: "bg-blue-50",
    textColor: "text-blue-700",
    corePattern: "You feel compelled to give constantly to feel valued and loved.",
    description: "Your self-worth is tied to how much you give to others, often at your own expense.",
    strengths: ["Generous", "Compassionate", "Caring", "Service-oriented", "Loyal"],
    challenges: ["Burnout", "Resentment", "Poor boundaries", "Neglecting self", "People-pleasing"],
    tips: ["Set healthy boundaries", "Practice saying no", "Schedule self-care", "Value reciprocity"],
    reflection: "How might your relationships change if you received as much as you gave?"
  },
  'starving-artist': {
    name: "The Starving Artist",
    tagline: "Passion Over Profit",
    icon: Target,
    color: "from-purple-400 to-violet-500",
    bgColor: "bg-purple-50",
    textColor: "text-purple-700",
    corePattern: "You believe pursuing money corrupts your passion and creativity.",
    description: "You're torn between following your passion and making money, often choosing passion at financial cost.",
    strengths: ["Creative", "Passionate", "Authentic", "Values-driven", "Artistic"],
    challenges: ["Financial instability", "Undervaluing work", "Business skills", "Marketing resistance", "Inconsistent income"],
    tips: ["Value your creative work", "Learn business basics", "Price fairly", "Create multiple income streams"],
    reflection: "What if abundance actually supported your creative expression?"
  },
  'scarcity-keeper': {
    name: "The Scarcity Keeper",
    tagline: "Never Enough",
    icon: Shield,
    color: "from-gray-400 to-slate-500",
    bgColor: "bg-gray-50",
    textColor: "text-gray-700",
    corePattern: "You live in constant fear that there's not enough money to go around.",
    description: "You hoard money and resources out of fear, always preparing for the worst-case scenario.",
    strengths: ["Cautious", "Prepared", "Resourceful", "Security-focused", "Responsible"],
    challenges: ["Chronic worry", "Hoarding tendency", "Missing opportunities", "Anxiety", "Restrictive spending"],
    tips: ["Challenge scarcity thoughts", "Practice gratitude", "Take calculated risks", "Build confidence gradually"],
    reflection: "What opportunities might open up if you trusted in abundance?"
  },
  rebel: {
    name: "The Rebel",
    tagline: "Against the System",
    icon: TrendingUp,
    color: "from-red-500 to-orange-600",
    bgColor: "bg-red-50",
    textColor: "text-red-700",
    corePattern: "You resist traditional financial systems and feel conflicted about wealth.",
    description: "You want financial freedom but reject conventional paths to wealth due to your values.",
    strengths: ["Independent", "Values-driven", "Innovative", "Authentic", "Questioning"],
    challenges: ["Self-sabotage", "Authority issues", "Limited options", "Inconsistent income", "Isolation"],
    tips: ["Find aligned income sources", "Channel rebellion constructively", "Seek like-minded communities", "Create your own rules"],
    reflection: "How could you build wealth in a way that honors your values?"
  },
  avoider: {
    name: "The Avoider",
    tagline: "Money is Complicated",
    icon: Shield,
    color: "from-yellow-400 to-amber-500",
    bgColor: "bg-yellow-50",
    textColor: "text-yellow-700",
    corePattern: "You avoid dealing with money because it feels overwhelming or stressful.",
    description: "You procrastinate on financial tasks and prefer not to think about money at all.",
    strengths: ["Easy-going", "Present-focused", "Low-maintenance", "Trusting", "Flexible"],
    challenges: ["Financial chaos", "Missed opportunities", "Procrastination", "Lack of planning", "Money stress"],
    tips: ["Start with small steps", "Automate finances", "Get support", "Simplify money management"],
    reflection: "What would feel different if money management was simple and stress-free?"
  },
  martyr: {
    name: "The Martyr",
    tagline: "Others Before Self",
    icon: Heart,
    color: "from-emerald-500 to-teal-600",
    bgColor: "bg-emerald-50",
    textColor: "text-emerald-700",
    corePattern: "You sacrifice your financial well-being for others and feel guilty about personal wealth.",
    description: "You believe having money while others struggle is morally wrong and prioritize others' needs over your own.",
    strengths: ["Selfless", "Compassionate", "Social justice minded", "Generous", "Empathetic"],
    challenges: ["Financial self-neglect", "Guilt", "Boundary issues", "Resentment", "Burnout"],
    tips: ["Practice self-compassion", "Set healthy boundaries", "Reframe wealth as service", "Fill your own cup first"],
    reflection: "How might taking care of your finances actually help you serve others better?"
  }
};

export default function MoneyArchetypeQuiz() {
  const [currentStep, setCurrentStep] = useState(0); // 0 = intro, 1-21 = questions, 22 = results
  const [answers, setAnswers] = useState<ArchetypeResult>({
    undeserving: 0,
    overgiver: 0,
    'starving-artist': 0,
    'scarcity-keeper': 0,
    rebel: 0,
    avoider: 0,
    martyr: 0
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
        setCurrentStep(22); // Results page
      }
      setSelectedAnswer(null);
    }, 500);
  };

  const getDominantArchetype = (): keyof ArchetypeResult => {
    let maxScore = 0;
    let dominantArchetype: keyof ArchetypeResult = 'undeserving';
    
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
      undeserving: 0,
      overgiver: 0,
      'starving-artist': 0,
      'scarcity-keeper': 0,
      rebel: 0,
      avoider: 0,
      martyr: 0
    });
    setSelectedAnswer(null);
    setEmail("");
    setShowEmailForm(false);
  };

  const progress = currentStep === 0 ? 0 : currentStep === 22 ? 100 : (currentStep / questions.length) * 100;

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

            <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-4 mb-12 max-w-5xl mx-auto">
              <Card className="border-2 border-pink-200 hover:border-pink-400 transition-colors">
                <CardContent className="p-4 text-center">
                  <Heart className="w-8 h-8 text-pink-500 mx-auto mb-3" />
                  <h3 className="text-sm font-semibold text-pink-700">Undeserving</h3>
                  <p className="text-xs text-gray-500 mt-1">Worthiness struggles</p>
                </CardContent>
              </Card>

              <Card className="border-2 border-blue-200 hover:border-blue-400 transition-colors">
                <CardContent className="p-4 text-center">
                  <Heart className="w-8 h-8 text-blue-500 mx-auto mb-3" />
                  <h3 className="text-sm font-semibold text-blue-700">Overgiver</h3>
                  <p className="text-xs text-gray-500 mt-1">Gives more than receives</p>
                </CardContent>
              </Card>

              <Card className="border-2 border-purple-200 hover:border-purple-400 transition-colors">
                <CardContent className="p-4 text-center">
                  <Target className="w-8 h-8 text-purple-500 mx-auto mb-3" />
                  <h3 className="text-sm font-semibold text-purple-700">Starving Artist</h3>
                  <p className="text-xs text-gray-500 mt-1">Passion over profit</p>
                </CardContent>
              </Card>

              <Card className="border-2 border-gray-200 hover:border-gray-400 transition-colors">
                <CardContent className="p-4 text-center">
                  <Shield className="w-8 h-8 text-gray-500 mx-auto mb-3" />
                  <h3 className="text-sm font-semibold text-gray-700">Scarcity Keeper</h3>
                  <p className="text-xs text-gray-500 mt-1">Never enough</p>
                </CardContent>
              </Card>

              <Card className="border-2 border-red-200 hover:border-red-400 transition-colors">
                <CardContent className="p-4 text-center">
                  <TrendingUp className="w-8 h-8 text-red-500 mx-auto mb-3" />
                  <h3 className="text-sm font-semibold text-red-700">Rebel</h3>
                  <p className="text-xs text-gray-500 mt-1">Against the system</p>
                </CardContent>
              </Card>

              <Card className="border-2 border-yellow-200 hover:border-yellow-400 transition-colors">
                <CardContent className="p-4 text-center">
                  <Shield className="w-8 h-8 text-yellow-500 mx-auto mb-3" />
                  <h3 className="text-sm font-semibold text-yellow-700">Avoider</h3>
                  <p className="text-xs text-gray-500 mt-1">Money is complicated</p>
                </CardContent>
              </Card>

              <Card className="border-2 border-emerald-200 hover:border-emerald-400 transition-colors">
                <CardContent className="p-4 text-center">
                  <Heart className="w-8 h-8 text-emerald-500 mx-auto mb-3" />
                  <h3 className="text-sm font-semibold text-emerald-700">Martyr</h3>
                  <p className="text-xs text-gray-500 mt-1">Others before self</p>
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
            
            <p className="text-lg font-medium text-gray-600 mb-4">
              {archetypeData.corePattern}
            </p>
            
            <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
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

          {/* Self-Reflection */}
          <Card className="bg-gradient-to-r from-purple-500 to-indigo-600 text-white mb-8">
            <CardContent className="p-8">
              <h3 className="text-2xl font-semibold mb-4 text-center">Self-Reflection</h3>
              <p className="text-lg leading-relaxed text-center italic">
                {archetypeData.reflection}
              </p>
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
                      onClick={async () => {
                        try {
                          const response = await fetch('/api/money-archetype/send-report', {
                            method: 'POST',
                            headers: {
                              'Content-Type': 'application/json',
                            },
                            body: JSON.stringify({
                              archetype: dominantArchetype,
                              email: email,
                              name: email.split('@')[0] // Simple name extraction from email
                            }),
                          });

                          const result = await response.json();
                          
                          if (response.ok) {
                            alert(`Thank you! Your ${archetypeData.name} money transformation report has been sent to ${email}!`);
                            setShowEmailForm(false);
                          } else {
                            alert(result.error || 'Failed to send report. Please try again.');
                          }
                        } catch (error) {
                          console.error('Error sending report:', error);
                          alert('Failed to send report. Please check your connection and try again.');
                        }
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