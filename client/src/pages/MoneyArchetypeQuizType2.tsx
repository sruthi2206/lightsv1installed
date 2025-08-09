import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Link } from 'wouter';
import { ArrowLeft, Mail } from 'lucide-react';

// Define the 8 archetypes for Type 2 quiz
const archetypes = {
  magician: {
    name: "The Magician",
    tagline: "Money is energy—I can transform it",
    corePattern: "Money is energy—I can transform it.",
    description: "You see money as a powerful tool for transformation and manifestation. You understand that money flows like energy and can be directed through intention and action. You're drawn to innovative financial strategies and believe in your ability to create abundance through vision and focused effort.",
    strengths: [
      "Natural ability to manifest and attract opportunities",
      "Innovative approach to wealth creation",
      "Strong belief in personal power and transformation",
      "Ability to see potential where others see obstacles"
    ],
    challenges: [
      "May overlook practical financial planning",
      "Risk of magical thinking without grounded action",
      "Tendency to chase shiny objects or get-rich-quick schemes",
      "May struggle with consistent, mundane money management"
    ],
    tips: [
      "Balance your visionary approach with practical financial systems",
      "Create consistent daily practices around money management",
      "Ground your big ideas with detailed action plans",
      "Track your manifestation results to refine your approach"
    ]
  },
  saver: {
    name: "The Saver/Security Seeker",
    tagline: "If I don't save, I'll lose everything",
    corePattern: "If I don't save, I'll lose everything.",
    description: "Security is your top priority when it comes to money. You believe in the power of saving and are motivated by the fear of financial instability. You're naturally cautious with spending and find peace in having a substantial emergency fund and clear financial safety nets.",
    strengths: [
      "Excellent at building emergency funds and safety nets",
      "Disciplined saving habits and financial restraint",
      "Strong ability to delay gratification for long-term goals",
      "Natural talent for finding deals and avoiding waste"
    ],
    challenges: [
      "May miss growth opportunities due to excessive caution",
      "Tendency to hoard money rather than invest wisely",
      "Can experience anxiety when spending even on necessities",
      "Risk of being too conservative with investment choices"
    ],
    tips: [
      "Set specific savings goals to give your security drive direction",
      "Gradually explore conservative investments to grow your wealth",
      "Create a 'fun fund' to practice enjoying money guilt-free",
      "Work on identifying the difference between needs and wants"
    ]
  },
  nurturer: {
    name: "The Nurturer/Caregiver",
    tagline: "My worth is in how much I give",
    corePattern: "My worth is in how much I give.",
    description: "You find deep fulfillment in using money to care for and support others. Your financial decisions are often motivated by love and the desire to provide for those you care about. You may struggle with spending on yourself while being generous with others.",
    strengths: [
      "Generous spirit that creates strong relationships",
      "Natural ability to budget for family and group needs",
      "Strong motivation to earn for the sake of others",
      "Excellent at finding value and making money stretch"
    ],
    challenges: [
      "Difficulty setting financial boundaries with loved ones",
      "Tendency to neglect your own financial needs",
      "May enable others' poor financial habits",
      "Risk of financial burnout from over-giving"
    ],
    tips: [
      "Set clear boundaries around financial support for others",
      "Create a personal fund that's just for your own needs",
      "Practice saying no to financial requests without guilt",
      "Remember that taking care of yourself enables you to help others"
    ]
  },
  ruler: {
    name: "The Ruler/Empire Builder",
    tagline: "Money is power and status",
    corePattern: "Money is power and status.",
    description: "You see money as a tool for building influence, status, and legacy. You're motivated by the desire to create something lasting and significant. You understand that money can buy freedom, respect, and the ability to make a meaningful impact in the world.",
    strengths: [
      "Strong drive to build wealth and create legacy",
      "Natural leadership in financial matters",
      "Ability to think big and take calculated risks",
      "Understanding of money as a tool for influence and impact"
    ],
    challenges: [
      "May prioritize status over genuine financial health",
      "Risk of overspending to maintain image",
      "Tendency to neglect family relationships for financial success",
      "Can become overly focused on competition and comparison"
    ],
    tips: [
      "Align your wealth building with your core values",
      "Create systems to maintain relationships while pursuing success",
      "Focus on sustainable growth rather than quick wins",
      "Regular check-ins to ensure your goals still serve you"
    ]
  },
  innocent: {
    name: "The Innocent",
    tagline: "Money is overwhelming. I don't understand it",
    corePattern: "Money is overwhelming. I don't understand it.",
    description: "You often feel confused or overwhelmed by financial matters. You may have grown up in a household where money wasn't discussed openly, leaving you without the tools to manage it confidently. You prefer simple solutions and may avoid complex financial decisions.",
    strengths: [
      "Openness to learning and receiving guidance",
      "Natural trust that things will work out",
      "Simplicity in lifestyle and needs",
      "Fresh perspective unclouded by limiting beliefs"
    ],
    challenges: [
      "Avoidance of important financial decisions",
      "Vulnerability to poor financial advice or scams",
      "Tendency to procrastinate on money matters",
      "May delegate all financial responsibility to others"
    ],
    tips: [
      "Start with basic financial education and simple concepts",
      "Find a trusted mentor or advisor to guide you",
      "Begin with small, manageable financial goals",
      "Use apps and tools that simplify money management"
    ]
  },
  warrior: {
    name: "The Warrior/Achiever",
    tagline: "I have to hustle and conquer money",
    corePattern: "I have to hustle and conquer money.",
    description: "You approach money with determination and a fighting spirit. You believe that financial success comes through hard work, discipline, and never giving up. You're willing to make sacrifices and push through obstacles to achieve your financial goals.",
    strengths: [
      "Incredible work ethic and determination",
      "Ability to push through financial setbacks",
      "Strong goal-setting and achievement mindset",
      "Natural resilience in face of money challenges"
    ],
    challenges: [
      "Risk of burnout from constant financial stress",
      "May sacrifice health and relationships for money",
      "Tendency to view money as a battle to be won",
      "Can become overly focused on short-term gains"
    ],
    tips: [
      "Balance hustle with strategic rest and recovery",
      "Focus on working smarter, not just harder",
      "Develop passive income streams to reduce work dependency",
      "Remember that collaboration can be more powerful than competition"
    ]
  },
  victim: {
    name: "The Victim/Martyr",
    tagline: "Others control my finances. I'm stuck",
    corePattern: "Others control my finances. I'm stuck.",
    description: "You often feel powerless when it comes to money, as if external forces control your financial destiny. You may blame circumstances, other people, or 'the system' for your financial struggles. This mindset can create a self-fulfilling prophecy of financial limitation.",
    strengths: [
      "Ability to empathize with others' financial struggles",
      "Recognition of systemic financial inequalities",
      "Potential for dramatic positive transformation",
      "Deep motivation once empowerment is realized"
    ],
    challenges: [
      "Tendency to blame others for financial problems",
      "Difficulty taking personal responsibility for money",
      "May stay in situations that limit financial growth",
      "Can become paralyzed by feelings of helplessness"
    ],
    tips: [
      "Start taking small actions to reclaim financial power",
      "Focus on what you can control rather than what you can't",
      "Seek support from empowering financial communities",
      "Celebrate every small victory to build confidence"
    ]
  },
  creator: {
    name: "The Creator/Visionary",
    tagline: "Money should serve a bigger purpose",
    corePattern: "Money should serve a bigger purpose.",
    description: "You believe money should be a tool for creative expression and positive impact. You're motivated by the desire to use your resources to create something meaningful, beautiful, or beneficial for the world. You may struggle with the balance between profit and purpose.",
    strengths: [
      "Strong sense of purpose drives financial decisions",
      "Natural ability to see innovative opportunities",
      "Motivated by impact beyond personal gain",
      "Creative approach to solving financial challenges"
    ],
    challenges: [
      "May undervalue your creative work financially",
      "Tendency to prioritize purpose over profit to a fault",
      "Can struggle with the business side of creativity",
      "Risk of financial instability while pursuing vision"
    ],
    tips: [
      "Learn to value and price your creative work appropriately",
      "Create sustainable business models for your vision",
      "Find ways to align profit with purpose",
      "Build financial stability to support your creative freedom"
    ]
  }
};

// Questions for Type 2 Money Archetype Quiz
const questions = [
  {
    id: 1,
    question: "When you think about your ideal financial future, what excites you most?",
    options: [
      { text: "Having the power to manifest any financial goal I set", archetype: "magician", weight: 3 },
      { text: "Feeling completely secure with substantial savings", archetype: "saver", weight: 3 },
      { text: "Being able to provide generously for my loved ones", archetype: "nurturer", weight: 3 },
      { text: "Building a financial empire and lasting legacy", archetype: "ruler", weight: 3 },
      { text: "Having someone else handle the complex stuff while I feel safe", archetype: "innocent", weight: 3 }
    ]
  },
  {
    id: 2,
    question: "What's your biggest financial fear?",
    options: [
      { text: "Losing my ability to create and manifest abundance", archetype: "magician", weight: 2 },
      { text: "Running out of money and having no security", archetype: "saver", weight: 3 },
      { text: "Not being able to help the people I care about", archetype: "nurturer", weight: 3 },
      { text: "Losing my status and influence", archetype: "ruler", weight: 2 },
      { text: "Making a terrible financial mistake because I don't understand", archetype: "innocent", weight: 3 }
    ]
  },
  {
    id: 3,
    question: "How do you prefer to approach financial challenges?",
    options: [
      { text: "Visualize the solution and trust the universe to provide", archetype: "magician", weight: 3 },
      { text: "Research thoroughly and choose the safest option", archetype: "saver", weight: 3 },
      { text: "Consider how it affects everyone I care about first", archetype: "nurturer", weight: 2 },
      { text: "Fight through with determination and never give up", archetype: "warrior", weight: 3 },
      { text: "Look for someone trustworthy to guide me", archetype: "innocent", weight: 2 }
    ]
  },
  {
    id: 4,
    question: "What motivates you most to earn money?",
    options: [
      { text: "The creative freedom and ability to pursue my vision", archetype: "creator", weight: 3 },
      { text: "Building something bigger than myself", archetype: "ruler", weight: 2 },
      { text: "Taking care of my family and community", archetype: "nurturer", weight: 3 },
      { text: "Proving that I can succeed despite obstacles", archetype: "warrior", weight: 2 },
      { text: "Honestly, I just want others to stop controlling my finances", archetype: "victim", weight: 3 }
    ]
  },
  {
    id: 5,
    question: "When you have extra money, what's your first instinct?",
    options: [
      { text: "Invest it in something that could multiply it", archetype: "magician", weight: 2 },
      { text: "Put it straight into savings for security", archetype: "saver", weight: 3 },
      { text: "Spend it on something special for loved ones", archetype: "nurturer", weight: 3 },
      { text: "Reinvest it to grow my business or influence", archetype: "ruler", weight: 3 },
      { text: "Ask someone what they think I should do with it", archetype: "innocent", weight: 2 }
    ]
  },
  {
    id: 6,
    question: "How do you feel about taking financial risks?",
    options: [
      { text: "Calculated risks are necessary for transformation", archetype: "magician", weight: 2 },
      { text: "I avoid risks - security is more important", archetype: "saver", weight: 3 },
      { text: "I'll take risks to help others, but not for myself", archetype: "nurturer", weight: 2 },
      { text: "I take big risks to build my empire", archetype: "ruler", weight: 2 },
      { text: "I'm paralyzed by the fear of making wrong choices", archetype: "victim", weight: 3 }
    ]
  },
  {
    id: 7,
    question: "What's your relationship with budgeting?",
    options: [
      { text: "I prefer flexible systems that adapt to opportunities", archetype: "magician", weight: 2 },
      { text: "I love detailed budgets that account for everything", archetype: "saver", weight: 3 },
      { text: "I budget for others' needs first, then mine", archetype: "nurturer", weight: 2 },
      { text: "I focus on big picture strategy, not daily details", archetype: "ruler", weight: 2 },
      { text: "I work my butt off but the money still disappears somehow", archetype: "warrior", weight: 3 }
    ]
  },
  {
    id: 8,
    question: "How do you define financial success?",
    options: [
      { text: "Having the resources to manifest my dreams", archetype: "magician", weight: 3 },
      { text: "Never having to worry about money again", archetype: "saver", weight: 3 },
      { text: "Being able to give generously without sacrificing my own needs", archetype: "nurturer", weight: 2 },
      { text: "Building wealth that creates positive impact in the world", archetype: "creator", weight: 3 },
      { text: "Finally understanding how money works and feeling confident", archetype: "innocent", weight: 3 }
    ]
  },
  {
    id: 9,
    question: "What's your biggest money-related frustration?",
    options: [
      { text: "People don't understand that money is just energy", archetype: "magician", weight: 2 },
      { text: "Others think I'm too cautious, but they don't understand", archetype: "saver", weight: 2 },
      { text: "I give so much but feel guilty asking for fair compensation", archetype: "nurturer", weight: 3 },
      { text: "I work harder than anyone but still struggle financially", archetype: "warrior", weight: 3 },
      { text: "No matter what I do, something always blocks my progress", archetype: "victim", weight: 3 }
    ]
  },
  {
    id: 10,
    question: "How do you handle financial setbacks?",
    options: [
      { text: "Trust that the universe is redirecting me to something better", archetype: "magician", weight: 3 },
      { text: "Analyze what went wrong and build better safety nets", archetype: "saver", weight: 2 },
      { text: "Focus on how to protect my loved ones from being affected", archetype: "nurturer", weight: 2 },
      { text: "Get back up and fight harder than before", archetype: "warrior", weight: 3 },
      { text: "Feel like proof that I'm destined to struggle financially", archetype: "victim", weight: 3 }
    ]
  },
  {
    id: 11,
    question: "What role does money play in your relationships?",
    options: [
      { text: "Money should enhance our shared vision and dreams", archetype: "creator", weight: 3 },
      { text: "Financial stability lets me feel secure in relationships", archetype: "saver", weight: 2 },
      { text: "I often support others financially, sometimes to my detriment", archetype: "nurturer", weight: 3 },
      { text: "Money gives me the status to attract quality relationships", archetype: "ruler", weight: 3 },
      { text: "Money stress often creates tension in my relationships", archetype: "victim", weight: 2 }
    ]
  },
  {
    id: 12,
    question: "How do you approach financial education?",
    options: [
      { text: "I study manifestation and energy-based wealth principles", archetype: "magician", weight: 3 },
      { text: "I research conservative strategies and low-risk investments", archetype: "saver", weight: 3 },
      { text: "I look for advice on balancing giving with personal financial health", archetype: "nurturer", weight: 2 },
      { text: "I study successful entrepreneurs and empire builders", archetype: "ruler", weight: 3 },
      { text: "I need simple, basic information that's not overwhelming", archetype: "innocent", weight: 3 }
    ]
  },
  {
    id: 13,
    question: "What's your ideal work situation regarding money?",
    options: [
      { text: "Multiple income streams that align with my spiritual values", archetype: "magician", weight: 2 },
      { text: "Steady job with excellent benefits and retirement plan", archetype: "saver", weight: 3 },
      { text: "Work that allows me to help others while earning fairly", archetype: "nurturer", weight: 2 },
      { text: "Building my own business and creating financial independence", archetype: "ruler", weight: 2 },
      { text: "Meaningful work that serves a purpose greater than profit", archetype: "creator", weight: 3 }
    ]
  },
  {
    id: 14,
    question: "How do you feel about wealth inequality in society?",
    options: [
      { text: "There's abundance for everyone if we shift our consciousness", archetype: "magician", weight: 2 },
      { text: "It makes me want to save more to protect myself", archetype: "saver", weight: 2 },
      { text: "It motivates me to share what I have with those in need", archetype: "nurturer", weight: 3 },
      { text: "It proves why I need to build power and influence", archetype: "ruler", weight: 2 },
      { text: "It shows how the system is rigged against people like me", archetype: "victim", weight: 3 }
    ]
  },
  {
    id: 15,
    question: "What would you do with an unexpected windfall?",
    options: [
      { text: "Invest it in my biggest vision and see what happens", archetype: "magician", weight: 3 },
      { text: "Save most of it and maybe spend a little on something nice", archetype: "saver", weight: 3 },
      { text: "Share it with family and community who need it", archetype: "nurturer", weight: 3 },
      { text: "Use it to expand my business and build my empire", archetype: "ruler", weight: 3 },
      { text: "Finally feel like I could relax about money for once", archetype: "innocent", weight: 2 }
    ]
  }
];

export default function MoneyArchetypeQuizType2() {
  const [currentStep, setCurrentStep] = useState(0);
  const [scores, setScores] = useState<Record<string, number>>({});
  const [dominantArchetype, setDominantArchetype] = useState<string>('');
  const [showEmailForm, setShowEmailForm] = useState(false);
  const [email, setEmail] = useState('');

  const progress = ((currentStep + 1) / questions.length) * 100;

  const handleAnswer = (selectedOption: any) => {
    // Add to scores
    const newScores = { ...scores };
    if (newScores[selectedOption.archetype]) {
      newScores[selectedOption.archetype] += selectedOption.weight;
    } else {
      newScores[selectedOption.archetype] = selectedOption.weight;
    }
    setScores(newScores);

    // Move to next question or finish
    if (currentStep < questions.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      // Calculate dominant archetype
      let maxScore = 0;
      let dominant = '';
      for (const [archetype, score] of Object.entries(newScores)) {
        if (score > maxScore) {
          maxScore = score;
          dominant = archetype;
        }
      }
      setDominantArchetype(dominant);
    }
  };

  const resetQuiz = () => {
    setCurrentStep(0);
    setScores({});
    setDominantArchetype('');
    setShowEmailForm(false);
    setEmail('');
  };

  // Show results
  if (dominantArchetype) {
    const archetypeData = archetypes[dominantArchetype as keyof typeof archetypes];
    
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-green-50 p-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <Link href="/quizzes" className="inline-flex items-center gap-2 text-[#483D8B] hover:text-[#483D8B]/80 mb-4">
              <ArrowLeft className="w-4 h-4" />
              Back to Quizzes
            </Link>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-[#483D8B] to-[#4CAF50] bg-clip-text text-transparent mb-2">
              Your Money Archetype (Type 2)
            </h1>
          </div>

          <div className="space-y-8">
            {/* Main Result Card */}
            <Card className="overflow-hidden shadow-xl border-0">
              <CardHeader className="bg-gradient-to-r from-[#483D8B] to-[#4CAF50] text-white text-center py-12">
                <CardTitle className="text-3xl mb-4">{archetypeData.name}</CardTitle>
                <p className="text-xl opacity-90 italic">"{archetypeData.tagline}"</p>
              </CardHeader>
              <CardContent className="p-8">
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-semibold text-[#483D8B] mb-4">Core Pattern</h3>
                  <p className="text-lg text-gray-700 italic">"{archetypeData.corePattern}"</p>
                </div>
                
                <div className="prose max-w-none">
                  <p className="text-gray-700 leading-relaxed text-lg">{archetypeData.description}</p>
                </div>
              </CardContent>
            </Card>

            {/* Strengths & Challenges */}
            <div className="grid md:grid-cols-2 gap-8">
              <Card className="shadow-lg">
                <CardHeader className="bg-green-50">
                  <CardTitle className="text-green-800 flex items-center gap-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    Your Strengths
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <ul className="space-y-3">
                    {archetypeData.strengths.map((strength, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-gray-700">{strength}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <Card className="shadow-lg">
                <CardHeader className="bg-amber-50">
                  <CardTitle className="text-amber-800 flex items-center gap-2">
                    <div className="w-3 h-3 bg-amber-500 rounded-full"></div>
                    Growth Areas
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <ul className="space-y-3">
                    {archetypeData.challenges.map((challenge, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <div className="w-2 h-2 bg-amber-500 rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-gray-700">{challenge}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>

            {/* Action Steps */}
            <Card className="shadow-lg">
              <CardHeader className="bg-blue-50">
                <CardTitle className="text-blue-800 flex items-center gap-2">
                  <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                  Your Transformation Path
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="grid md:grid-cols-2 gap-4">
                  {archetypeData.tips.map((tip, index) => (
                    <div key={index} className="flex items-start gap-3 p-4 bg-blue-50 rounded-lg">
                      <div className="w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm font-semibold">
                        {index + 1}
                      </div>
                      <span className="text-gray-700">{tip}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Email Report Section */}
            <Card className="shadow-lg border-2 border-[#483D8B] bg-gradient-to-br from-purple-50 to-green-50">
              <CardContent className="p-8 text-center">
                <Mail className="w-16 h-16 text-[#483D8B] mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-[#483D8B] mb-4">
                  Get Your Complete Money Transformation Guide
                </h3>
                <p className="text-gray-700 mb-6 max-w-2xl mx-auto">
                  Receive a comprehensive PDF report with deeper insights, personalized action steps, 
                  and transformation strategies tailored specifically for your archetype.
                </p>
                
                {!showEmailForm ? (
                  <Button
                    onClick={() => setShowEmailForm(true)}
                    className="bg-gradient-to-r from-[#483D8B] to-[#4CAF50] hover:from-[#483D8B]/90 hover:to-[#4CAF50]/90 text-white px-8 py-3 text-lg"
                    data-testid="button-get-report"
                  >
                    Get Your Free Report
                  </Button>
                ) : (
                  <div className="max-w-md mx-auto space-y-4">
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
                          const response = await fetch('/api/money-archetype-type2/send-report', {
                            method: 'POST',
                            headers: {
                              'Content-Type': 'application/json',
                            },
                            body: JSON.stringify({
                              archetype: dominantArchetype,
                              email: email,
                              name: email.split('@')[0]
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
                      Send My Report
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Action Buttons */}
            <div className="flex justify-center gap-4">
              <Button
                onClick={resetQuiz}
                variant="outline"
                className="border-[#483D8B] text-[#483D8B] hover:bg-[#483D8B] hover:text-white"
                data-testid="button-retake-quiz"
              >
                Retake Quiz
              </Button>
              <Link href="/dashboard">
                <Button className="bg-[#483D8B] hover:bg-[#483D8B]/90" data-testid="button-dashboard">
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
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-green-50 p-4">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <Link href="/quizzes" className="inline-flex items-center gap-2 text-[#483D8B] hover:text-[#483D8B]/80 mb-4">
            <ArrowLeft className="w-4 h-4" />
            Back to Quizzes
          </Link>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-[#483D8B] to-[#4CAF50] bg-clip-text text-transparent mb-2">
            Money Archetype Quiz (Type 2)
          </h1>
          <p className="text-gray-600">
            Discover your deeper money patterns and beliefs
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
            <CardTitle className="text-xl text-center text-[#483D8B]">
              {currentQuestion.question}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {currentQuestion.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswer(option)}
                className="w-full p-4 text-left border border-gray-200 rounded-lg hover:border-[#483D8B] hover:bg-purple-50 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#483D8B]"
                data-testid={`option-${index}`}
              >
                <span className="text-gray-800">{option.text}</span>
              </button>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}