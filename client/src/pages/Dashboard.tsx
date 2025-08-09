import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/hooks/use-auth";
import { useLocation } from "wouter";
import ChakraVisualization from "@/components/ChakraVisualization";
import EmotionTracker from "@/components/EmotionTracker";
import JournalEntry from "@/components/JournalEntry";
import HealingRituals from "@/components/HealingRituals";
import DashboardOverview from "@/components/DashboardOverview";
import ProgressCharts from "@/components/ProgressCharts";
import ReferralSystem from "@/components/ReferralSystem";
import FloatingCTA from "@/components/FloatingCTA";
import EmotionAnalysisChart from "@/components/EmotionAnalysisChart";
import EmotionalJourneyLog from "@/components/EmotionalJourneyLog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";

export default function Dashboard() {
  const { user } = useAuth();
  const [, setLocation] = useLocation();
  const [activeTab, setActiveTab] = useState("overview");

  // Fetch user's chakra profile (priority 1)
  const { data: chakraProfile, isLoading: isLoadingChakraProfile } = useQuery({
    queryKey: ['/api/users', user?.id, 'chakra-profile'],
    queryFn: async () => {
      if (!user) return null;
      try {
        const res = await fetch(`/api/users/${user.id}/chakra-profile`);
        if (!res.ok) {
          if (res.status === 404) {
            return null;
          }
          throw new Error('Failed to fetch chakra profile');
        }
        return await res.json();
      } catch (error) {
        console.error('Error fetching chakra profile:', error);
        return null;
      }
    },
    enabled: !!user,
    staleTime: 5 * 60 * 1000, // Cache for 5 minutes
  });

  // Fetch user's journal entries (priority 2, delayed)
  const { data: journalEntries, isLoading: isLoadingJournalEntries } = useQuery({
    queryKey: ['/api/users', user?.id, 'journal-entries'],
    queryFn: async () => {
      if (!user) return [];
      try {
        const res = await fetch(`/api/users/${user.id}/journal-entries`);
        if (!res.ok) {
          return [];
        }
        return await res.json();
      } catch (error) {
        console.error('Error fetching journal entries:', error);
        return [];
      }
    },
    enabled: !!user && !!chakraProfile,
    staleTime: 2 * 60 * 1000, // Cache for 2 minutes
  });

  // Fetch user's emotion tracking (priority 3, only on specific tabs)
  const { data: emotionTrackings, isLoading: isLoadingEmotionTrackings } = useQuery({
    queryKey: ['/api/users', user?.id, 'emotion-tracking'],
    queryFn: async () => {
      if (!user) return [];
      try {
        const res = await fetch(`/api/users/${user.id}/emotion-tracking`);
        if (!res.ok) {
          return [];
        }
        return await res.json();
      } catch (error) {
        console.error('Error fetching emotion tracking:', error);
        return [];
      }
    },
    enabled: !!user && (activeTab === 'emotions' || activeTab === 'progress'),
    staleTime: 5 * 60 * 1000,
  });

  // Fetch user's recommendations (priority 4, lazy load)
  const { data: recommendations, isLoading: isLoadingRecommendations } = useQuery({
    queryKey: ['/api/users', user?.id, 'recommendations'],
    queryFn: async () => {
      if (!user) return [];
      try {
        const res = await fetch(`/api/users/${user.id}/recommendations`);
        if (!res.ok) {
          return [];
        }
        return await res.json();
      } catch (error) {
        console.error('Error fetching recommendations:', error);
        return [];
      }
    },
    enabled: !!user && activeTab === 'overview',
    staleTime: 10 * 60 * 1000, // Cache for 10 minutes
  });

  if (!user) {
    return null; // Don't render anything while redirecting
  }

  const isLoading = isLoadingChakraProfile || isLoadingJournalEntries || 
                    isLoadingEmotionTrackings || isLoadingRecommendations;

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-purple-50/20 pt-20 pb-16">
      <div className="container mx-auto px-4">
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-3xl font-heading font-bold mb-2 bg-clip-text text-transparent bg-gradient-to-r from-[#483D8B] to-[#008080]">
            Welcome, {user.name}
          </h1>
          <p className="text-neutral-600">Track your healing journey and discover personalized insights</p>
        </motion.div>

        <Tabs defaultValue="overview" value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="mb-8 w-full justify-start overflow-x-auto rounded-none border-b border-neutral-200 bg-transparent p-0">
            <TabsTrigger 
              value="overview" 
              className="rounded-none border-b-2 border-transparent px-6 py-3 text-sm font-medium transition-colors hover:text-neutral-900 data-[state=active]:border-[#483D8B] data-[state=active]:text-[#483D8B] data-[state=active]:shadow-none"
            >
              Overview
            </TabsTrigger>
            <TabsTrigger 
              value="assessments" 
              className="rounded-none border-b-2 border-transparent px-6 py-3 text-sm font-medium transition-colors hover:text-neutral-900 data-[state=active]:border-[#483D8B] data-[state=active]:text-[#483D8B] data-[state=active]:shadow-none"
            >
              Assessments
            </TabsTrigger>

            <TabsTrigger 
              value="journal" 
              className="rounded-none border-b-2 border-transparent px-6 py-3 text-sm font-medium transition-colors hover:text-neutral-900 data-[state=active]:border-[#483D8B] data-[state=active]:text-[#483D8B] data-[state=active]:shadow-none"
            >
              Journal Insights
            </TabsTrigger>
          
           
            <TabsTrigger 
              value="emotions" 
              className="rounded-none border-b-2 border-transparent px-6 py-3 text-sm font-medium transition-colors hover:text-neutral-900 data-[state=active]:border-[#483D8B] data-[state=active]:text-[#483D8B] data-[state=active]:shadow-none"
            >
              Emotional Journey
            </TabsTrigger>
            <TabsTrigger 
              value="progress" 
              className="rounded-none border-b-2 border-transparent px-6 py-3 text-sm font-medium transition-colors hover:text-neutral-900 data-[state=active]:border-[#483D8B] data-[state=active]:text-[#483D8B] data-[state=active]:shadow-none"
            >
              Progress
            </TabsTrigger>
          </TabsList>

          <div className="relative min-h-[60vh]">
            {isLoading ? (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="h-12 w-12 rounded-full border-4 border-t-transparent border-[#483D8B] animate-spin"></div>
              </div>
            ) : (
              <>
                <TabsContent value="overview" className="mt-0">
                  <DashboardOverview 
                    chakraProfile={chakraProfile} 
                    journalEntries={journalEntries} 
                    emotionTrackings={emotionTrackings}
                    recommendations={recommendations}
                  />
                </TabsContent>
                
                <TabsContent value="assessments" className="mt-0">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {/* Money Archetype Card */}
                    <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => setLocation('/money-archetype-quiz-type2')}>
                      <CardContent className="p-6">
                        <div className="flex items-center gap-4 mb-4">
                          <div className="w-12 h-12 bg-gradient-to-r from-[#483D8B] to-[#4CAF50] rounded-full flex items-center justify-center">
                            <span className="text-white font-bold text-lg">$</span>
                          </div>
                          <div>
                            <h3 className="font-semibold text-lg">Money Archetype</h3>
                            <p className="text-sm text-gray-600">Discover your financial personality</p>
                          </div>
                        </div>
                        <p className="text-gray-700 text-sm mb-4">
                          Understand your relationship with money through our comprehensive 20-question assessment.
                        </p>
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-gray-500">20 Questions • 5-7 minutes</span>
                          <span className="text-[#483D8B] font-medium text-sm">Take Assessment →</span>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Mindfulness Assessment Card */}
                    <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => setLocation('/mindfulness-quiz')}>
                      <CardContent className="p-6">
                        <div className="flex items-center gap-4 mb-4">
                          <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-blue-500 rounded-full flex items-center justify-center">
                            <span className="text-white font-bold text-lg">🧘</span>
                          </div>
                          <div>
                            <h3 className="font-semibold text-lg">Mindfulness Level</h3>
                            <p className="text-sm text-gray-600">Assess your present-moment awareness</p>
                          </div>
                        </div>
                        <p className="text-gray-700 text-sm mb-4">
                          Discover your current mindfulness practice level with personalized growth recommendations.
                        </p>
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-gray-500">15 Questions • 4-6 minutes</span>
                          <span className="text-green-600 font-medium text-sm">Start Assessment →</span>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Body Type Assessment Card */}
                    <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => setLocation('/ayurvedic-quiz')}>
                      <CardContent className="p-6">
                        <div className="flex items-center gap-4 mb-4">
                          <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center">
                            <span className="text-white font-bold text-lg">⚖️</span>
                          </div>
                          <div>
                            <h3 className="font-semibold text-lg">Ayurvedic Body Type</h3>
                            <p className="text-sm text-gray-600">Find your constitutional balance</p>
                          </div>
                        </div>
                        <p className="text-gray-700 text-sm mb-4">
                          Discover your dosha constitution and receive personalized wellness recommendations.
                        </p>
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-gray-500">25 Questions • 8-10 minutes</span>
                          <span className="text-orange-600 font-medium text-sm">Begin Assessment →</span>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>
                
                <TabsContent value="journal" className="mt-0">
                  <Card>
                    <CardContent className="p-6">
                      <JournalEntry entries={journalEntries} userId={user.id} />
                    </CardContent>
                  </Card>
                </TabsContent>
                

                
                <TabsContent value="emotions" className="mt-0">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <EmotionAnalysisChart />
                    <EmotionalJourneyLog />
                  </div>
                </TabsContent>
                
                <TabsContent value="progress" className="mt-0">
                  <Card>
                    <CardContent className="p-6">
                      <ProgressCharts 
                        journalEntries={journalEntries} 
                        emotionTrackings={emotionTrackings}
                        chakraProfile={chakraProfile}
                      />
                    </CardContent>
                  </Card>
                </TabsContent>
              </>
            )}
          </div>
        </Tabs>
        
        {/* Add motivational quote footer */}
        <div className="mt-12 text-center">
          <blockquote className="italic text-neutral-600 max-w-2xl mx-auto">
            "Your task is not to seek for love, but merely to seek and find all the barriers within yourself that you have built against it." - Rumi
          </blockquote>
          <div className="mt-4">
            <button 
              className="text-sm text-[#483D8B] hover:text-[#7c3aed] transition-colors"
              onClick={() => setLocation('/chakra-assessment')}
            >
              🧘 How do you feel today? <span className="underline">Open Chakra Check-In</span>
            </button>
          </div>
        </div>
        
        {/* Floating CTA button for chakra assessment */}
        <FloatingCTA />
      </div>
    </div>
  );
}
