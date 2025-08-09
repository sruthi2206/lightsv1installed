import { jsPDF } from 'jspdf';

interface ArchetypeReportData {
  name: string;
  tagline: string;
  corePattern: string;
  description: string;
  strengths: string[];
  challenges: string[];
  tips: string[];
  reflection: string;
  userEmail: string;
  userName?: string;
}

const archetypeReportsType2 = {
  magician: {
    corePattern: "Money is energy—I can transform it.",
    detailedDescription: `If you are The Magician, you have a natural understanding that money is not just paper or numbers in an account—it's a form of energy that can be directed, transformed, and multiplied through focused intention and aligned action. You likely have an intuitive sense of how thoughts and beliefs create financial reality, and you may be drawn to manifestation practices, visualization, and other consciousness-based approaches to wealth building.

This archetype often emerges from a combination of spiritual awareness and entrepreneurial instincts. You may have experienced moments where your intentions seemed to magnetize opportunities, or where a shift in mindset led to unexpected financial breakthroughs. You understand that scarcity is often a mental construct, and you're willing to work with both practical strategies and metaphysical principles to create abundance.

Your relationship with money is dynamic and creative—you see it as a tool for transformation, both for yourself and others.`,
    whyItMatters: `The Magician's approach to money can be incredibly powerful, but it also requires balance:

• Your ability to see opportunities others miss can lead to innovative income streams
• Your positive money mindset attracts resources and collaborators naturally  
• You're not limited by conventional thinking about what's possible financially
• Your energy and enthusiasm around money can inspire others to transform their own relationship with it

However, without grounding in practical systems, this archetype can struggle with:
• Inconsistent income due to lack of structured financial habits
• Tendency to chase "shiny objects" or get-rich-quick schemes
• Difficulty with mundane but necessary money management tasks
• Risk of magical thinking without taking concrete action

The key is balancing your visionary gifts with solid financial foundations.`,
    transformationPath: [
      "Create Daily Money Rituals: Combine your spiritual practice with practical money management—spend 10 minutes each morning reviewing finances AND setting intentions.",
      "Track Your Manifestation Results: Keep a journal of your financial intentions and their outcomes to refine your approach and build confidence in your abilities.",
      "Build Automatic Systems: Set up systems that handle routine financial tasks so you can focus your energy on creating and manifesting.",
      "Ground Big Visions: For each major financial goal, create a detailed action plan with specific steps, timelines, and accountability measures."
    ],
    journalPrompts: [
      "What patterns do I notice between my thoughts/energy and my financial results?",
      "How can I balance inspired action with consistent financial habits?",
      "What would I create if I had unlimited financial resources and complete trust in my manifesting abilities?"
    ],
    finalMessage: "Your gift as a financial magician lies in your ability to see beyond current limitations and create new realities. When you combine this vision with practical action and systems, you become unstoppable. Trust your intuition, but also honor the importance of consistent, grounded financial practices. The world needs conscious creators like you who can build wealth while staying connected to their spiritual values."
  },
  saver: {
    corePattern: "If I don't save, I'll lose everything.",
    detailedDescription: `If you are The Saver/Security Seeker, your relationship with money is fundamentally motivated by the need for safety and stability. This often stems from early experiences of financial instability, witnessing family financial stress, or a naturally cautious personality that values security above all else. You find deep peace in knowing you have a substantial emergency fund and clear safety nets in place.

Your approach to money is methodical and conservative. You're likely excellent at delaying gratification, finding deals, and avoiding unnecessary expenses. You may feel physically uncomfortable when your bank account drops below a certain threshold, and you probably research financial decisions thoroughly before acting.

While this cautious approach has likely served you well in building financial stability, it may also be limiting your potential for wealth growth and financial expansion.`,
    whyItMatters: `The Saver's conservative approach creates important strengths:

• You're naturally prepared for financial emergencies and unexpected expenses
• Your disciplined saving habits create a strong foundation for any wealth-building strategy
• You're unlikely to fall into debt traps or make impulsive financial decisions
• You understand the power of compound interest and long-term thinking

However, excessive caution can also create limitations:
• Missing growth opportunities due to fear of risk
• Money hoarding that doesn't serve your actual security needs
• Anxiety around spending even on necessities or meaningful experiences
• Potential for your money to lose value to inflation while sitting in low-yield accounts

The goal is finding the sweet spot where you feel secure while still allowing your money to grow and serve your life goals.`,
    transformationPath: [
      "Define 'Enough': Calculate exactly how much you need for true financial security, then create a plan for what to do with money beyond that amount.",
      "Start Small with Growth: Begin with very conservative investments like index funds or CDs to get comfortable with your money working for you.",
      "Create Spending Categories: Set aside specific amounts for 'fun money' and personal spending to practice enjoying your resources guilt-free.",
      "Educate Yourself Gradually: Learn about low-risk investment options that can help your savings grow faster than inflation without high risk."
    ],
    journalPrompts: [
      "What would change in my life if I felt completely financially secure?",
      "What opportunities might I be missing by being too conservative with my money?",
      "How much is 'enough' to feel truly safe, and what would I do with money beyond that?"
    ],
    finalMessage: "Your natural inclination toward financial security is a tremendous strength that many people lack. The key is using this foundation to build greater abundance, not just safety. When you find the balance between prudent saving and strategic growth, you can create not just security, but true financial freedom that allows you to live fully while always feeling safe."
  },
  nurturer: {
    corePattern: "My worth is in how much I give.",
    detailedDescription: `If you are The Nurturer/Caregiver, your financial decisions are deeply intertwined with your desire to love, support, and care for others. You likely find more joy in spending money on others than on yourself, and you may have a hard time saying no when friends or family need financial help. This archetype often develops from being raised in a family where love was expressed through giving, or from naturally empathetic personality traits.

You probably excel at stretching money to meet everyone's needs, finding great deals, and creating financial security for those you love. However, this focus on others can sometimes come at the expense of your own financial well-being, leading to resentment, burnout, or financial stress.

The challenge for the Nurturer is learning that taking care of your own financial needs isn't selfish—it's actually necessary for sustainable giving.`,
    whyItMatters: `The Nurturer's generous approach creates beautiful outcomes but also potential problems:

Strengths of this archetype include:
• Strong motivation to earn and budget when it serves loved ones
• Excellent money management skills when resources are limited
• Natural ability to find value and make money stretch further
• Deep fulfillment from using money to express love and care

However, over-giving can create challenges:
• Financial boundaries that are too loose, leading to being taken advantage of
• Neglect of personal financial goals and needs
• Enablement of others' poor financial habits instead of empowering them
• Resentment when generosity isn't appreciated or reciprocated
• Financial stress that actually reduces your ability to help others

Learning to fill your own cup first allows you to give from overflow rather than emptiness.`,
    transformationPath: [
      "Set Clear Financial Boundaries: Decide in advance how much you can afford to give or lend, and stick to those limits even when it feels uncomfortable.",
      "Create a Personal Fund: Set up a separate account just for your own needs and dreams—treat contributions to this fund as non-negotiable.",
      "Practice Asking for Fair Compensation: Whether in work or personal situations, practice requesting payment that matches the value you provide.",
      "Teach Others Financial Skills: Instead of just giving money, offer to teach budgeting or financial planning skills that empower long-term independence."
    ],
    journalPrompts: [
      "Where in my life am I giving money instead of teaching financial skills?",
      "What would I be able to give if I felt completely financially secure myself?",
      "How might my relationships change if I maintained healthy financial boundaries?"
    ],
    finalMessage: "Your generous heart is one of your greatest assets, and the world needs more people who care about others' well-being. The key insight is that sustainable generosity comes from abundance, not sacrifice. When you build your own financial strength first, you create the capacity to help others in much more meaningful and lasting ways. You deserve to be cared for too—starting with caring for yourself."
  },
  ruler: {
    corePattern: "Money is power and status.",
    detailedDescription: `If you are The Ruler/Empire Builder, you understand that money represents more than just purchasing power—it's a tool for creating influence, building legacy, and establishing your place in the world. You're likely driven by big visions and aren't satisfied with small, incremental goals. You want to build something significant that outlasts your lifetime and creates meaningful impact.

This archetype is often drawn to entrepreneurship, leadership roles, and investment opportunities that offer substantial returns. You probably think in terms of systems, leverage, and scalability rather than just personal financial security. You understand that money can buy freedom, respect, and the resources needed to make your mark on the world.

Your challenge lies in ensuring that your pursuit of financial power serves your deeper values and doesn't come at the cost of relationships or personal well-being.`,
    whyItMatters: `The Ruler's ambitious approach to money creates significant potential:

Strengths include:
• Natural leadership abilities that can create wealth through businesses and investments
• Big-picture thinking that identifies opportunities others miss
• Understanding of money as leverage for greater impact and influence
• Motivation to create systems and assets that generate ongoing wealth

However, this drive can also create challenges:
• Risk of prioritizing financial success over relationships or health
• Tendency to overspend on status symbols instead of building real wealth
• Potential to become overly competitive or comparison-focused
• May sacrifice present happiness for future financial goals

The key is aligning your wealth-building activities with your deeper values and ensuring your pursuit of power serves a purpose greater than ego.`,
    transformationPath: [
      "Define Your Legacy: Clearly articulate what you want your wealth to accomplish beyond personal comfort—what impact do you want to create?",
      "Build Systems, Not Just Income: Focus on creating assets and systems that generate wealth without requiring your constant attention.",
      "Invest in Relationships: Dedicate time and resources to maintaining the relationships that support your long-term success and happiness.",
      "Balance Present and Future: While building for tomorrow, ensure you're also enjoying the fruits of your labor today."
    ],
    journalPrompts: [
      "What do I want my financial legacy to be, and how does my current path align with that vision?",
      "How can I build wealth in a way that strengthens rather than strains my important relationships?",
      "What would I regret if I achieved all my financial goals but lost other important aspects of life?"
    ],
    finalMessage: "Your vision and drive are remarkable assets that can create extraordinary wealth and impact. The key is ensuring that your pursuit of financial power is guided by wisdom and values, not just ambition. When you build an empire that serves others while fulfilling your deepest purpose, you create a legacy that money alone could never buy. True rulers understand that lasting power comes from empowering others, not just accumulating resources."
  },
  innocent: {
    corePattern: "Money is overwhelming. I don't understand it.",
    detailedDescription: `If you are The Innocent, you likely feel confused or overwhelmed by financial matters, and this feeling might have roots in your upbringing or personality. Perhaps money wasn't discussed openly in your family, leaving you without the tools to manage it confidently. Or maybe you have a naturally trusting, simple approach to life that finds the complexity of modern finance overwhelming.

You might avoid checking bank statements, put off important financial decisions, or rely heavily on others to handle money matters for you. This isn't laziness or lack of intelligence—it's often a protective response to feeling out of your depth in a complex financial world.

The good news is that your fresh perspective and openness to learning can be tremendous assets once you gain basic financial literacy and confidence.`,
    whyItMatters: `The Innocent's approach to money has both vulnerabilities and hidden strengths:

Challenges include:
• Procrastination on important financial decisions due to feeling overwhelmed
• Vulnerability to poor financial advice or potential scams
• Missing opportunities because financial complexity feels intimidating
• Tendency to either avoid money entirely or delegate all responsibility to others

However, this archetype also has unique advantages:
• Openness to learning without preconceived notions or limiting beliefs
• Natural trust and optimism that can attract helpful mentors and opportunities
• Simplicity in lifestyle and needs, which makes financial goals more achievable
• Fresh perspective that isn't clouded by complex financial prejudices

Your journey is about building confidence through education and small, successful steps.`,
    transformationPath: [
      "Start with Basics: Begin with fundamental concepts like budgeting and saving before moving to more complex topics like investing.",
      "Find a Trusted Guide: Identify a financial mentor, advisor, or educator whose approach feels comfortable and trustworthy to you.",
      "Use Simple Tools: Take advantage of apps and tools designed to make money management easier and less overwhelming.",
      "Celebrate Small Wins: Acknowledge every step forward, no matter how small, to build confidence in your financial abilities."
    ],
    journalPrompts: [
      "What would change in my life if I felt confident and knowledgeable about money?",
      "What's one small financial step I could take today that would make me feel proud?",
      "Who in my life could I trust to help guide me in learning about money?"
    ],
    finalMessage: "Your innocence about money isn't a weakness—it's a blank slate that can be filled with healthy financial habits and beliefs. Many people struggle with money because they have to unlearn limiting beliefs; you have the advantage of starting fresh. With patience, basic education, and the right support, you can build a simple but solid financial foundation that serves you well. Trust in your ability to learn and grow."
  },
  warrior: {
    corePattern: "I have to hustle and conquer money.",
    detailedDescription: `If you are The Warrior/Achiever, you approach money with the mindset of a fighter who believes that financial success comes through sheer determination, hard work, and never giving up. You likely have incredible work ethic and are willing to make significant sacrifices to achieve your financial goals. You may view money as something to be conquered through force of will and persistent effort.

This archetype often develops from challenging circumstances that required you to fight for everything you have, or from a competitive nature that thrives on overcoming obstacles. You probably take pride in your ability to "grind it out" and may feel uncomfortable with the idea of "easy money" or passive income.

While your determination is admirable and often effective, the constant battle mentality can lead to burnout and may actually limit your long-term wealth building potential.`,
    whyItMatters: `The Warrior's approach to money creates both power and potential problems:

Strengths include:
• Incredible work ethic and persistence in pursuing financial goals
• Natural resilience when facing financial setbacks or challenges
• Strong goal-setting abilities and achievement-oriented mindset
• Willingness to make short-term sacrifices for long-term financial gain

However, the battle mentality can also create limitations:
• Risk of burnout from constant financial stress and overwork
• Tendency to sacrifice health, relationships, and happiness for money
• May resist passive income strategies because they don't feel "earned"
• Can become trapped in a cycle of working harder instead of working smarter

The key is channeling your warrior energy into strategies that create sustainable, scalable wealth.`,
    transformationPath: [
      "Work Smarter, Not Just Harder: Identify ways to increase your income that don't require proportionally more time and energy.",
      "Build Passive Income Streams: Challenge yourself to create income sources that work while you rest—it's still an achievement.",
      "Prioritize Recovery: Schedule rest, exercise, and recreation as non-negotiable parts of your wealth-building strategy.",
      "Focus on High-Impact Activities: Use your goal-setting skills to identify the 20% of activities that produce 80% of your financial results."
    ],
    journalPrompts: [
      "What would I achieve if I directed my warrior energy toward building systems instead of just working more hours?",
      "How might my financial results improve if I prioritized sustainable practices over maximum effort?",
      "What would 'victory' look like if it included both financial success and personal well-being?"
    ],
    finalMessage: "Your warrior spirit is a tremendous asset in building wealth—most people lack your determination and resilience. The evolution of your approach involves directing that same intensity toward building systems and assets that can work as hard as you do. True financial warriors understand that the ultimate victory isn't just accumulating money, but creating a lifestyle of both abundance and fulfillment. Your strength becomes even more powerful when it's strategic and sustainable."
  },
  victim: {
    corePattern: "Others control my finances. I'm stuck.",
    detailedDescription: `If you are The Victim/Martyr, you often feel powerless when it comes to money, as if external forces beyond your control determine your financial destiny. This might manifest as blaming your employer, the economy, family members, or "the system" for your financial struggles. You may feel trapped in financial situations and believe that others hold the keys to your financial freedom.

This archetype often develops from real experiences of financial powerlessness, systemic inequality, or being controlled by others financially. Your feelings aren't necessarily wrong—there are real external factors that impact financial success. However, when this perspective becomes your primary lens, it can create a self-fulfilling prophecy that limits your ability to take empowering action.

Your path involves recognizing what you can control while still acknowledging the real challenges you face.`,
    whyItMatters: `The Victim/Martyr pattern has both valid insights and limiting effects:

Valid aspects of this perspective:
• Recognition of real systemic barriers and inequalities that affect financial success
• Ability to empathize with others who face similar financial struggles
• Potential for dramatic positive transformation once empowerment is realized
• Deep motivation to create change once you connect with your personal power

However, this mindset can also create limitations:
• Tendency to focus on problems rather than solutions
• Difficulty taking personal responsibility for changeable financial behaviors
• May stay in limiting situations because change feels impossible
• Can become paralyzed by feelings of helplessness rather than taking small empowering actions

The key is shifting from "Why is this happening to me?" to "How can I respond powerfully?"`,
    transformationPath: [
      "Focus on Your Circle of Influence: Make a list of financial factors you can control, no matter how small, and take action in those areas.",
      "Start with Micro-Actions: Take the tiniest possible steps toward financial empowerment to begin building confidence and momentum.",
      "Find Empowering Community: Connect with others who have overcome similar financial challenges and can model possibility.",
      "Reframe Your Story: Practice telling your financial story from the perspective of your resilience and growth rather than your struggles."
    ],
    journalPrompts: [
      "What small financial choice could I make today that would give me a sense of empowerment?",
      "What financial skills or knowledge could I develop that would increase my sense of control?",
      "How might my financial situation change if I focused on my responses rather than my circumstances?"
    ],
    finalMessage: "Your awareness of the real challenges people face financially is valuable and important. The transformation comes in channeling that awareness into empowered action rather than resigned acceptance. Even small steps toward financial autonomy can create momentum that builds into significant change. You have more power than you realize, and recognizing that power is the first step toward financial transformation."
  },
  creator: {
    corePattern: "Money should serve a bigger purpose.",
    detailedDescription: `If you are The Creator/Visionary, you see money as a tool that should serve something larger than personal comfort or security. You're motivated by the desire to create positive impact, express your authentic gifts, or build something meaningful that contributes to the world. You may struggle with the tension between making money and staying true to your values, especially if you work in creative or service-oriented fields.

This archetype often emerges from a strong sense of purpose and a desire to align your financial life with your deeper values. You may be drawn to social entrepreneurship, creative careers, or work that serves a mission you believe in. You probably feel uncomfortable with purely profit-driven activities and want your money to reflect your ideals.

Your challenge is learning that financial success and meaningful impact can be mutually reinforcing rather than competing priorities.`,
    whyItMatters: `The Creator's approach to money has both idealistic benefits and practical challenges:

Strengths include:
• Strong sense of purpose that can attract like-minded collaborators and customers
• Natural ability to see innovative solutions and opportunities others miss
• Deep fulfillment from work because it aligns with personal values
• Potential to create impact that goes far beyond personal financial gain

However, this approach can also create difficulties:
• Tendency to undervalue creative work or charge less than market rates
• May resist business practices that feel too commercial or profit-focused
• Can struggle with the practical aspects of running a profitable venture
• Risk of financial instability while pursuing vision and ideals

The key is learning to value your contributions appropriately while building sustainable systems.`,
    transformationPath: [
      "Value Your Gifts: Research market rates for your skills and services, then price accordingly—undercharging doesn't serve anyone.",
      "Build Sustainable Models: Create business systems that allow your vision to thrive financially as well as missionally.",
      "Find Purpose-Profit Alignment: Look for ways that increasing your income also increases your positive impact.",
      "Connect with Conscious Entrepreneurs: Build relationships with others who have successfully combined profit with purpose."
    ],
    journalPrompts: [
      "How could financial abundance actually enhance my ability to create positive impact?",
      "What would I be able to create if I had complete financial freedom?",
      "Where might I be undervaluing my contributions, and how does that limit my ability to serve?"
    ],
    finalMessage: "Your desire to use money for meaningful purposes is exactly what the world needs more of. The key insight is that financial abundance and positive impact can amplify each other rather than compete. When you build wealth consciously, you create resources that can fund your vision, attract others to your mission, and create lasting change. Your creativity and values are assets—learn to value them accordingly and watch both your impact and your income grow."
  }
};

export function generateArchetypeReportType2(archetype: keyof typeof archetypeReportsType2, userEmail: string, userName?: string): Buffer {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.width;
  const pageHeight = doc.internal.pageSize.height;
  const margin = 20;
  const maxLineWidth = pageWidth - 2 * margin;
  
  let yPosition = margin;
  
  // Helper function to add text with word wrapping
  const addText = (text: string, fontSize: number = 12, fontStyle: string = 'normal', color: string = '#000000') => {
    doc.setFontSize(fontSize);
    doc.setFont('helvetica', fontStyle);
    doc.setTextColor(color);
    
    const lines = doc.splitTextToSize(text, maxLineWidth);
    
    // Check if we need a new page
    if (yPosition + (lines.length * fontSize * 0.5) > pageHeight - margin) {
      doc.addPage();
      yPosition = margin;
    }
    
    lines.forEach((line: string) => {
      doc.text(line, margin, yPosition);
      yPosition += fontSize * 0.5;
    });
    
    yPosition += 5; // Add some space after each text block
  };
  
  // Helper function to add a section header
  const addSectionHeader = (title: string) => {
    yPosition += 10;
    addText(title, 16, 'bold', '#483D8B');
    yPosition += 5;
  };
  
  const reportData = archetypeReportsType2[archetype];
  const archetypeNames = {
    magician: "The Magician",
    saver: "The Saver/Security Seeker",
    nurturer: "The Nurturer/Caregiver",
    ruler: "The Ruler/Empire Builder",
    innocent: "The Innocent",
    warrior: "The Warrior/Achiever",
    victim: "The Victim/Martyr",
    creator: "The Creator/Visionary"
  };
  
  // Title Page
  doc.setFillColor(72, 61, 139); // #483D8B
  doc.rect(0, 0, pageWidth, 60, 'F');
  
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(24);
  doc.setFont('helvetica', 'bold');
  doc.text(`${archetypeNames[archetype]}`, pageWidth / 2, 30, { align: 'center' });
  
  doc.setFontSize(16);
  doc.text('Your Money Transformation Report (Type 2)', pageWidth / 2, 45, { align: 'center' });
  
  yPosition = 80;
  
  // Personal greeting
  if (userName) {
    addText(`Dear ${userName},`, 14, 'normal');
  }
  
  addText(`Congratulations on completing your Money Archetype Type 2 assessment! This personalized report will help you understand your unique relationship with money and provide a clear path toward financial transformation.`, 12);
  
  // Core Belief Section
  addSectionHeader('Core Belief');
  addText(`"${reportData.corePattern}"`, 12, 'italic');
  
  // Understanding Your Archetype
  addSectionHeader('Understanding Your Archetype');
  addText(reportData.detailedDescription, 12);
  
  // Why This Matters
  addSectionHeader('Why This Matters');
  addText(reportData.whyItMatters, 12);
  
  // Your Transformation Path
  addSectionHeader('Your Transformation Path');
  reportData.transformationPath.forEach((step, index) => {
    addText(`${index + 1}. ${step}`, 12);
  });
  
  // Journal Prompts
  addSectionHeader('Self-Reflection Questions');
  addText('Take time to journal on these questions to deepen your understanding:', 12);
  reportData.journalPrompts.forEach((prompt, index) => {
    addText(`• ${prompt}`, 12);
  });
  
  // Final Message
  addSectionHeader('Your Path Forward');
  addText(reportData.finalMessage, 12, 'normal');
  
  yPosition += 20;
  
  // Footer
  doc.setTextColor(72, 61, 139);
  addText('This report was generated by Scattered Lights - Your AI-Powered Inner Healing Platform', 10, 'normal', '#483D8B');
  addText('For more resources and support on your healing journey, visit us at ScatteredLights.com', 10, 'normal', '#483D8B');
  
  return Buffer.from(doc.output('arraybuffer'));
}