import React from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link, useLocation } from "wouter";
import ChakraWheel from "@/components/ChakraWheel";
import { formatDistanceToNow } from "date-fns";
import { Badge } from "@/components/ui/badge";
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip } from "recharts";
import { Calendar, CheckCircle, Info, ExternalLink, Activity, Sparkles, ClipboardList } from "lucide-react";
import WorkshopVideo from "@/components/WorkshopVideo";
import { useQuizResults } from "@/hooks/useQuizResults";

interface DashboardOverviewProps {
  chakraProfile?: any;
  journalEntries?: any[];
  emotionTrackings?: any[];
  recommendations?: any[];
}

export default function DashboardOverview({ 
  chakraProfile, 
  journalEntries = [], 
  emotionTrackings = [],
  recommendations = []
}: DashboardOverviewProps) {
  const [, setLocation] = useLocation();
  const { results: quizResults, isLoading: quizLoading } = useQuizResults();

  // Check if profile is just a default one
  const isDefaultProfile = (profile: any) => {
    return profile && 
      profile.crownChakra === 5 && 
      profile.thirdEyeChakra === 5 && 
      profile.throatChakra === 5 && 
      profile.heartChakra === 5 && 
      profile.solarPlexusChakra === 5 && 
      profile.sacralChakra === 5 && 
      profile.rootChakra === 5;
  };

  // Calculate average chakra balance (1-10 scale)
  const getAverageChakraBalance = (profile: any) => {
    if (!profile) return 0;
    
    const values = [
      profile.crownChakra,
      profile.thirdEyeChakra,
      profile.throatChakra,
      profile.heartChakra,
      profile.solarPlexusChakra,
      profile.sacralChakra,
      profile.rootChakra
    ];
    
    return values.reduce((sum, val) => sum + val, 0) / values.length;
  };
  
  // Get chakra values for visualization
  const getChakraValues = () => {
    // Only provide values if this is not a default profile
    if (!chakraProfile || isDefaultProfile(chakraProfile)) return undefined;
    
    return {
      crown: chakraProfile.crownChakra,
      thirdEye: chakraProfile.thirdEyeChakra,
      throat: chakraProfile.throatChakra,
      heart: chakraProfile.heartChakra,
      solarPlexus: chakraProfile.solarPlexusChakra,
      sacral: chakraProfile.sacralChakra,
      root: chakraProfile.rootChakra
    };
  };
  
  // Format date for display
  const formatDate = (dateString: string) => {
    try {
      return formatDistanceToNow(new Date(dateString), { addSuffix: true });
    } catch (e) {
      return "Invalid date";
    }
  };
  
  // Get completed rituals count
  const getCompletedRitualsCount = () => {
    return recommendations.filter(rec => rec.completed).length;
  };
  
  // Get top emotion tags
  const getTopEmotionTags = () => {
    const tags: Record<string, number> = {};
    
    journalEntries.forEach(entry => {
      if (entry.emotionTags) {
        entry.emotionTags.forEach((tag: string) => {
          tags[tag] = (tags[tag] || 0) + 1;
        });
      }
    });
    
    return Object.entries(tags)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([tag]) => tag);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {/* First Column - Chakra Overview */}
      <div className="space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Card className="shadow-md p-4 bg-white rounded-2xl hover:shadow-lg transition-all">
            <CardHeader className="pb-2">
              <CardTitle>Chakra Balance</CardTitle>
              <CardDescription>
                Your energy centers visualization
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex justify-center mb-4">
                <ChakraWheel size={180} values={getChakraValues()} animated={true} />
              </div>
              
              <div className="space-y-3 mt-4">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-neutral-600">Overall Balance</span>
                  <span className="font-medium">
                    {chakraProfile && !isDefaultProfile(chakraProfile) ? 
                      Math.round(getAverageChakraBalance(chakraProfile) * 10) + "%" : 
                      "Not assessed"}
                  </span>
                </div>
                
                <Button 
                  className="w-full bg-gradient-to-r from-purple-700 to-indigo-700 hover:from-purple-800 hover:to-indigo-800 shadow-md"
                  onClick={() => setLocation('/chakra-assessment')}
                >
                  <ClipboardList className="h-4 w-4 mr-2" />
                  Start Chakra Assessment
                </Button>
                
                <div className="text-center">
                  <Link href="/chakra-report">
                    <Button 
                      variant="link" 
                      size="sm" 
                      className="text-[#483D8B] p-0 h-auto hover:text-[#7c3aed]"
                    >
                      View Details
                    </Button>
                  </Link>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
      
      {/* Second Column - Healing Journey */}
      <div className="space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <Card className="shadow-md p-4 bg-white rounded-2xl hover:shadow-lg transition-all">
            <CardHeader className="pb-2">
              <div className="flex justify-between items-center">
                <div>
                  <CardTitle>Your Healing Journey</CardTitle>
                  <CardDescription>
                    Recent insights and progress
                  </CardDescription>
                </div>
                <Link href="/journal">
                  <Button variant="outline" size="sm">
                    <ExternalLink className="h-4 w-4 mr-2" />
                    Journal
                  </Button>
                </Link>
              </div>
            </CardHeader>
            <CardContent>
              {journalEntries.length > 0 ? (
                <div className="space-y-4">
                  {journalEntries.slice(0, 2).map((entry) => (
                    <div 
                      key={entry.id}
                      className="border-b border-neutral-100 pb-4 last:border-0 last:pb-0"
                    >
                      <div className="flex justify-between items-center mb-2">
                        <div className="flex items-center text-sm text-neutral-500">
                          <Calendar className="h-3 w-3 mr-1" />
                          <span>{formatDate(entry.createdAt)}</span>
                        </div>
                        <div className="text-xs">
                          Sentiment: <span className="font-medium">{entry.sentimentScore}/10</span>
                        </div>
                      </div>
                      
                      <p className="text-sm mb-2 line-clamp-2">
                        {entry.content}
                      </p>
                      
                      <div className="flex flex-wrap gap-1">
                        {entry.emotionTags?.slice(0, 3).map((tag: string, i: number) => (
                          <Badge key={`emotion-${i}`} variant="secondary" className="text-xs bg-[#FF69B4]/10 text-[#FF69B4] hover:bg-[#FF69B4]/20">
                            {tag}
                          </Badge>
                        ))}
                        
                        {entry.chakraTags?.slice(0, 2).map((tag: string, i: number) => (
                          <Badge key={`chakra-${i}`} variant="secondary" className="text-xs bg-[#483D8B]/10 text-[#483D8B] hover:bg-[#483D8B]/20">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-4">
                  <div className="text-sm text-neutral-500 mb-3">No journal entries yet</div>
                  <Link href="/journal">
                    <Button className="bg-[#483D8B] hover:bg-opacity-90">
                      Start Journaling
                    </Button>
                  </Link>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>
        
        {/* Quiz Results Cards */}
        <div className="grid grid-cols-1 gap-4">
          {/* Money Archetype Result Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Card className="shadow-md p-4 bg-white rounded-2xl hover:shadow-lg transition-all cursor-pointer" onClick={() => setLocation('/money-archetype-quiz-type2')}>
              <CardContent className="p-4">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-gradient-to-r from-[#483D8B] to-[#4CAF50] rounded-full flex items-center justify-center">
                    <span className="text-white font-bold">$</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">Money Archetype</h3>
                    <p className="text-sm text-gray-600">Your financial personality</p>
                  </div>
                </div>
                {quizLoading ? (
                  <div className="text-center py-2">
                    <div className="h-4 w-4 rounded-full border-2 border-t-transparent border-[#483D8B] animate-spin mx-auto mb-2"></div>
                    <p className="text-xs text-gray-500">Loading...</p>
                  </div>
                ) : quizResults.moneyArchetype ? (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Primary Type:</span>
                      <Badge className="bg-[#483D8B] text-white">
                        {quizResults.moneyArchetype.primary || quizResults.moneyArchetype.archetype}
                      </Badge>
                    </div>
                    {quizResults.moneyArchetype.secondary && (
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">Secondary:</span>
                        <Badge variant="outline" className="border-[#4CAF50] text-[#4CAF50]">
                          {quizResults.moneyArchetype.secondary}
                        </Badge>
                      </div>
                    )}
                    <p className="text-xs text-gray-500 mt-2">Click to retake assessment</p>
                  </div>
                ) : (
                  <div className="text-center py-2">
                    <p className="text-sm text-gray-600 mb-2">Quiz not yet taken</p>
                    <p className="text-xs text-gray-500">Take quiz to know your money personality</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>

          {/* Mindfulness Assessment Result Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Card className="shadow-md p-4 bg-white rounded-2xl hover:shadow-lg transition-all cursor-pointer" onClick={() => setLocation('/mindfulness-quiz')}>
              <CardContent className="p-4">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-blue-500 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold">🧘</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">Mindfulness Level</h3>
                    <p className="text-sm text-gray-600">Present-moment awareness</p>
                  </div>
                </div>
                {quizLoading ? (
                  <div className="text-center py-2">
                    <div className="h-4 w-4 rounded-full border-2 border-t-transparent border-green-500 animate-spin mx-auto mb-2"></div>
                    <p className="text-xs text-gray-500">Loading...</p>
                  </div>
                ) : quizResults.mindfulness ? (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Level:</span>
                      <Badge className={
                        quizResults.mindfulness.level?.includes('Beginning') ? 'bg-red-100 text-red-700' :
                        quizResults.mindfulness.level?.includes('Developing') ? 'bg-yellow-100 text-yellow-700' :
                        'bg-green-100 text-green-700'
                      }>
                        {quizResults.mindfulness.level?.replace('Mindfulness ', '') || 'Advanced'}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Score:</span>
                      <span className="text-sm font-bold text-blue-600">{quizResults.mindfulness.score}/45</span>
                    </div>
                    <p className="text-xs text-gray-500 mt-2">Click to retake assessment</p>
                  </div>
                ) : (
                  <div className="text-center py-2">
                    <p className="text-sm text-gray-600 mb-2">Quiz not yet taken</p>
                    <p className="text-xs text-gray-500">Take quiz to assess your mindfulness level</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>

          {/* Ayurvedic Body Type Result Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <Card className="shadow-md p-4 bg-white rounded-2xl hover:shadow-lg transition-all cursor-pointer" onClick={() => setLocation('/ayurvedic-quiz')}>
              <CardContent className="p-4">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold">⚖️</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">Body Type</h3>
                    <p className="text-sm text-gray-600">Ayurvedic constitution</p>
                  </div>
                </div>
                {quizLoading ? (
                  <div className="text-center py-2">
                    <div className="h-4 w-4 rounded-full border-2 border-t-transparent border-orange-500 animate-spin mx-auto mb-2"></div>
                    <p className="text-xs text-gray-500">Loading...</p>
                  </div>
                ) : quizResults.ayurvedic ? (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Primary Dosha:</span>
                      <Badge className={
                        (quizResults.ayurvedic.primaryDosha || quizResults.ayurvedic.dosha)?.toLowerCase().includes('vata') ? 'bg-blue-100 text-blue-700' :
                        (quizResults.ayurvedic.primaryDosha || quizResults.ayurvedic.dosha)?.toLowerCase().includes('pitta') ? 'bg-red-100 text-red-700' :
                        (quizResults.ayurvedic.primaryDosha || quizResults.ayurvedic.dosha)?.toLowerCase().includes('kapha') ? 'bg-green-100 text-green-700' :
                        'bg-orange-100 text-orange-700'
                      }>
                        {quizResults.ayurvedic.primaryDosha || quizResults.ayurvedic.dosha || 'Mixed'}
                      </Badge>
                    </div>
                    {quizResults.ayurvedic.secondaryDosha && (
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">Secondary:</span>
                        <Badge variant="outline" className="border-orange-500 text-orange-600">
                          {quizResults.ayurvedic.secondaryDosha}
                        </Badge>
                      </div>
                    )}
                    <p className="text-xs text-gray-500 mt-2">Click to retake assessment</p>
                  </div>
                ) : (
                  <div className="text-center py-2">
                    <p className="text-sm text-gray-600 mb-2">Quiz not yet taken</p>
                    <p className="text-xs text-gray-500">Take quiz to discover your body type</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </div>
        
       
      </div>
      
      {/* Third Column - User Stats and Rewards */}
      <div className="space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <Card className="shadow-md p-4 bg-white rounded-2xl hover:shadow-lg transition-all">
            <CardHeader className="pb-2">
              <CardTitle>Your Journey Stats</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gradient-to-br from-lavender/30 to-blue-100/30 p-3 rounded-xl text-center shadow-sm">
                    <div className="text-2xl font-bold text-[#483D8B]">
                      {journalEntries.length}
                    </div>
                    <div className="text-xs text-neutral-600">Journal Entries</div>
                  </div>
                  
                  <div className="bg-gradient-to-br from-lavender/30 to-blue-100/30 p-3 rounded-xl text-center shadow-sm">
                    <div className="text-2xl font-bold text-[#008080]">
                      {emotionTrackings.length}
                    </div>
                    <div className="text-xs text-neutral-600">Emotions Tracked</div>
                  </div>
                  
                  <div className="bg-gradient-to-br from-lavender/30 to-blue-100/30 p-3 rounded-xl text-center shadow-sm">
                    <div className="text-2xl font-bold text-[#7DF9FF]">
                      {getCompletedRitualsCount()}
                    </div>
                    <div className="text-xs text-neutral-600">Rituals Completed</div>
                  </div>
                  
                  <div className="bg-gradient-to-br from-lavender/30 to-blue-100/30 p-3 rounded-xl text-center shadow-sm">
                    <div className="text-2xl font-bold text-[#FF69B4]">
                      {getTopEmotionTags().length}
                    </div>
                    <div className="text-xs text-neutral-600">Emotions Processed</div>
                  </div>
                </div>
                
                {getTopEmotionTags().length > 0 && (
                  <div>
                    <div className="text-sm font-medium mb-2">Top Emotions</div>
                    <div className="flex flex-wrap gap-1">
                      {getTopEmotionTags().map((tag, index) => (
                        <Badge 
                          key={index} 
                          variant="secondary" 
                          className="bg-[#FF69B4]/10 text-[#FF69B4] hover:bg-[#FF69B4]/20"
                        >
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
                
                <Link href="/dashboard?tab=progress">
                 
                </Link>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
