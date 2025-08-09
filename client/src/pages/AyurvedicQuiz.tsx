import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Card, CardContent } from "@/components/ui/card";
import { ChevronLeft, ChevronRight, Sparkles, Wind, Flame, Droplets, Download, Mail } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface Question {
  id: number;
  question: string;
  answers: {
    text: string;
    dosha: 'vata' | 'pitta' | 'kapha';
    icon: string;
  }[];
}

interface DoshaResult {
  vata: number;
  pitta: number;
  kapha: number;
}

const questions: Question[] = [
  {
    id: 1,
    question: "How do you usually feel in the morning?",
    answers: [
    
      { text: "Alert, focused, and ready to get things done", dosha: "pitta", icon: "" },
      { text: "Light, energetic, but sometimes scattered", dosha: "vata", icon: "" },
      { text: "Calm, slow to get going, but steady", dosha: "kapha", icon: "" }
    ]
  },
  {
    id: 2,
    question: "How would you describe your natural body frame?",
    answers: [
      { text: "Lean and thin frame", dosha: "vata", icon: "" },
      { text: "Medium build, muscular", dosha: "pitta", icon: "" },
      { text: "Larger frame, gains weight easily", dosha: "kapha", icon: "" }
    ]
  },
  {
    id: 3,
    question: "How do you handle stress?",
    answers: [
      { text: "Become anxious, overthink, feel scattered", dosha: "vata", icon: "🌬" },
      { text: "Withdraw, become sluggish, avoid confrontation", dosha: "kapha", icon: "" },
      { text: "Get irritable, impatient, want to take action", dosha: "pitta", icon: "" }
      
    ]
  },
  {
    id: 4,
    question: "What's your appetite like?",
    answers: [
      { text: "Variable - sometimes hungry, sometimes not", dosha: "vata", icon: "🌬" },
      { text: "Strong and regular - I get hangry if I skip meals", dosha: "pitta", icon: "" },
      { text: "Steady but can easily skip meals", dosha: "kapha", icon: "" }
    ]
  },
  {
    id: 5,
    question: "How do you learn new things?",
    answers: [
      
      { text: "Learn systematically and retain well", dosha: "pitta", icon: "" },
      { text: "Quickly grasp concepts but may forget details", dosha: "vata", icon: "" },
      { text: "Learn slowly but remember for a long time", dosha: "kapha", icon: "" }
    ]
  },
  {
    id: 6,
    question: "What's your sleep pattern?",
    answers: [
      { text: "Light sleeper, mind races at night", dosha: "vata", icon: "" },
      { text: "Sound sleeper but need less sleep", dosha: "pitta", icon: "" },
      { text: "Deep sleeper, love long sleep", dosha: "kapha", icon: "" }
    ]
  },
  {
    id: 7,
    question: "How do you make decisions?",
    answers: [
      { text: "Quickly but often change my mind", dosha: "vata", icon: "" },
      { text: "Decisively after analyzing options", dosha: "pitta", icon: "" },
      { text: "Slowly and prefer to stick with them", dosha: "kapha", icon: "" }
    ]
  },
  {
    id: 8,
    question: "What's your skin like?",
    answers: [
      
      { text: "Warm, oily, sensitive to heat", dosha: "pitta", icon: "" },
      { text: "Dry, thin, gets cold easily", dosha: "vata", icon: "" },
      { text: "Thick, moist, cool to touch", dosha: "kapha", icon: "" }
    ]
  },
  {
    id: 9,
    question: "How do you spend your free time?",
    answers: [
      { text: "Always moving, trying new activities", dosha: "vata", icon: "" },
      { text: "Competitive activities, goal-oriented hobbies", dosha: "pitta", icon: "" },
      { text: "Relaxing activities, spending time with loved ones", dosha: "kapha", icon: "" }
    ]
  },
  {
    id: 10,
    question: "What's your relationship with routine?",
    answers: [
      { text: "Prefer spontaneity, routines feel restrictive", dosha: "vata", icon: "" },
      { text: "Like structured routines that support my goals", dosha: "pitta", icon: "" },
      { text: "Love stable routines, resist change", dosha: "kapha", icon: "" }
    ]
  }
];

const doshaInfo = {
  vata: {
    name: "Vata",
    element: "Air & Space",
    icon: Wind,
    color: "from-blue-400 to-purple-500",
    bgColor: "bg-blue-50",
    textColor: "text-blue-700",
    description: "Creative, energetic, quick-thinking, but prone to anxiety & dryness.",
    traits: ["Creative", "Energetic", "Quick-thinking", "Flexible", "Enthusiastic"],
    challenges: ["Anxiety", "Dryness", "Irregularity", "Restlessness", "Forgetfulness"],
    tips: ["Establish regular routines", "Warm, nourishing foods", "Oil massages", "Calming practices", "Adequate rest"]
  },
  pitta: {
    name: "Pitta",
    element: "Fire & Water",
    icon: Flame,
    color: "from-red-400 to-orange-500",
    bgColor: "bg-red-50",
    textColor: "text-red-700",
    description: "Driven, sharp-minded, warm, but can get overheated & irritable.",
    traits: ["Driven", "Sharp-minded", "Organized", "Confident", "Goal-oriented"],
    challenges: ["Irritability", "Overheating", "Impatience", "Criticism", "Burnout"],
    tips: ["Cool, refreshing foods", "Moderate exercise", "Avoid overheating", "Practice patience", "Regular relaxation"]
  },
  kapha: {
    name: "Kapha",
    element: "Earth & Water",
    icon: Droplets,
    color: "from-green-400 to-teal-500",
    bgColor: "bg-green-50",
    textColor: "text-green-700",
    description: "Calm, steady, nurturing, but prone to sluggishness & heaviness.",
    traits: ["Calm", "Steady", "Nurturing", "Patient", "Loyal"],
    challenges: ["Sluggishness", "Weight gain", "Attachment", "Resistance to change", "Depression"],
    tips: ["Stimulating exercise", "Light, warm foods", "Variety in routine", "Social activities", "Early rising"]
  }
};

export default function AyurvedicQuiz() {
  const [currentStep, setCurrentStep] = useState(0); // 0 = intro, 1-10 = questions, 11 = results
  const [answers, setAnswers] = useState<DoshaResult>({ vata: 0, pitta: 0, kapha: 0 });
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [email, setEmail] = useState("");
  const [showEmailForm, setShowEmailForm] = useState(false);

  const handleAnswerSelect = (dosha: 'vata' | 'pitta' | 'kapha') => {
    setAnswers(prev => ({ ...prev, [dosha]: prev[dosha] + 1 }));
    setSelectedAnswer(dosha);
    
    setTimeout(() => {
      if (currentStep < questions.length) {
        setCurrentStep(currentStep + 1);
      } else {
        setCurrentStep(11); // Results page
      }
      setSelectedAnswer(null);
    }, 500);
  };

  const getDominantDosha = (): 'vata' | 'pitta' | 'kapha' => {
    const { vata, pitta, kapha } = answers;
    if (vata >= pitta && vata >= kapha) return 'vata';
    if (pitta >= kapha) return 'pitta';
    return 'kapha';
  };

  const resetQuiz = () => {
    setCurrentStep(0);
    setAnswers({ vata: 0, pitta: 0, kapha: 0 });
    setSelectedAnswer(null);
    setEmail("");
    setShowEmailForm(false);
  };

  const progress = currentStep === 0 ? 0 : currentStep === 11 ? 100 : (currentStep / questions.length) * 100;

  // Intro Screen
  if (currentStep === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-50">
        <div className="container mx-auto px-4 py-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl mx-auto text-center"
          >
            <div className="mb-8">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-[#483D8B] to-orange-500 rounded-full mb-6"
              >
                <Sparkles className="w-10 h-10 text-white" />
              </motion.div>
              
              <h1 className="text-5xl font-bold text-gray-900 mb-6">
                Discover Your Ayurvedic Body Type
              </h1>
              
              <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
                In just 10 questions, find out if you're predominantly Vata, Pitta, or Kapha — 
                and learn how to live in harmony with your unique nature.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 mb-12">
              <Card className="border-2 border-blue-200 hover:border-blue-400 transition-colors">
                <CardContent className="p-6 text-center">
                  <Wind className="w-12 h-12 text-blue-500 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-blue-700 mb-2">Vata</h3>
                  <p className="text-gray-600">Air & Space</p>
                  <p className="text-sm text-gray-500 mt-2">Creative, energetic, quick-thinking</p>
                </CardContent>
              </Card>

              <Card className="border-2 border-red-200 hover:border-red-400 transition-colors">
                <CardContent className="p-6 text-center">
                  <Flame className="w-12 h-12 text-red-500 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-red-700 mb-2">Pitta</h3>
                  <p className="text-gray-600">Fire & Water</p>
                  <p className="text-sm text-gray-500 mt-2">Driven, sharp-minded, warm</p>
                </CardContent>
              </Card>

              <Card className="border-2 border-green-200 hover:border-green-400 transition-colors">
                <CardContent className="p-6 text-center">
                  <Droplets className="w-12 h-12 text-green-500 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-green-700 mb-2">Kapha</h3>
                  <p className="text-gray-600">Earth & Water</p>
                  <p className="text-sm text-gray-500 mt-2">Calm, steady, nurturing</p>
                </CardContent>
              </Card>
            </div>

            <Button
              onClick={() => setCurrentStep(1)}
              size="lg"
              className="bg-gradient-to-r from-[#483D8B] to-orange-500 text-white px-8 py-4 text-lg hover:opacity-90 transition-opacity"
              data-testid="button-start-quiz"
            >
              Start My Quiz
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
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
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
                    onClick={() => handleAnswerSelect(answer.dosha)}
                    className={`w-full p-6 rounded-xl border-2 text-left transition-all hover:border-[#483D8B] hover:shadow-md ${
                      selectedAnswer === answer.dosha
                        ? 'border-[#483D8B] bg-[#483D8B]/10 transform scale-105'
                        : 'border-gray-200 hover:border-[#483D8B]'
                    }`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    data-testid={`answer-${answer.dosha}`}
                  >
                    <div className="flex items-center">
                      <span className="text-2xl mr-4">{answer.icon}</span>
                      <span className="text-lg text-gray-800">{answer.text}</span>
                    </div>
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
  const dominantDosha = getDominantDosha();
  const doshaData = doshaInfo[dominantDosha];
  const IconComponent = doshaData.icon;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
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
              className={`inline-flex items-center justify-center w-24 h-24 bg-gradient-to-r ${doshaData.color} rounded-full mb-6`}
            >
              <IconComponent className="w-12 h-12 text-white" />
            </motion.div>
            
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Your Ayurvedic Body Type: <span className={doshaData.textColor}>{doshaData.name}</span>
            </h1>
            
            <p className="text-xl text-gray-600 mb-6">
              {doshaData.element} • {doshaData.description}
            </p>

            {/* Score Breakdown */}
            <div className="flex justify-center space-x-6 mb-8">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">{answers.vata}</div>
                <div className="text-sm text-gray-600">Vata</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-red-600">{answers.pitta}</div>
                <div className="text-sm text-gray-600">Pitta</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">{answers.kapha}</div>
                <div className="text-sm text-gray-600">Kapha</div>
              </div>
            </div>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* Strengths */}
            <Card className={`${doshaData.bgColor} border-2`}>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-4">Your Natural Strengths</h3>
                <div className="space-y-2">
                  {doshaData.traits.map((trait, index) => (
                    <Badge key={index} variant="secondary" className="mr-2 mb-2">
                      {trait}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Challenges */}
            <Card className="border-2">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-4">Common Challenges</h3>
                <div className="space-y-2">
                  {doshaData.challenges.map((challenge, index) => (
                    <Badge key={index} variant="outline" className="mr-2 mb-2">
                      {challenge}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Balance Tips */}
          <Card className="mb-12">
            <CardContent className="p-8">
              <h3 className="text-2xl font-semibold mb-6 text-center">Balance Tips for {doshaData.name}</h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {doshaData.tips.map((tip, index) => (
                  <div key={index} className="flex items-center p-3 bg-gray-50 rounded-lg">
                    <Sparkles className="w-5 h-5 text-[#483D8B] mr-3 flex-shrink-0" />
                    <span className="text-gray-700">{tip}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Why It's Important */}
          <Card className="bg-gradient-to-r from-[#483D8B] to-purple-600 text-white mb-12">
            <CardContent className="p-8">
              <h3 className="text-2xl font-semibold mb-4 text-center">Why It's Important</h3>
              <p className="text-lg leading-relaxed text-center">
                💡 When you know your Ayurvedic body type, you understand your natural strengths, tendencies, and imbalances. 
                Instead of judging yourself, you learn how to nurture your body and mind in alignment with your unique nature — 
                leading to more energy, emotional balance, and self-acceptance.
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
                    className="bg-gradient-to-r from-[#483D8B] to-purple-600 text-white px-8 py-4 text-lg hover:opacity-90 transition-opacity"
                    data-testid="button-get-plan"
                  >
                    <Mail className="w-5 h-5 mr-2" />
                    Get Your Personalized Balance Plan
                  </Button>
                  
                  <p className="text-gray-600">
                    Receive diet tips, exercise suggestions, and lifestyle practices for your dosha
                  </p>
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white rounded-xl p-6 max-w-md mx-auto shadow-lg"
                >
                  <h3 className="text-xl font-semibold mb-4">Get Your Personalized Plan</h3>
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
                        alert(`Thank you! Your personalized ${doshaData.name} balance plan will be sent to ${email}`);
                        setShowEmailForm(false);
                      }}
                      className="w-full bg-[#483D8B] hover:bg-[#483D8B]/90"
                      data-testid="button-submit-email"
                    >
                      <Download className="w-4 h-4 mr-2" />
                      Send My Balance Plan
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