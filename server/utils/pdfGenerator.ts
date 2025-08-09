import jsPDF from 'jspdf';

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

const archetypeReports = {
  undeserving: {
    corePattern: "Deep down, you don't feel worthy of financial success or abundance.",
    detailedDescription: `If you are The Undeserving, you may have a quiet but persistent inner voice telling you that you don't deserve financial ease, success, or recognition. This belief often forms early in life — sometimes from subtle messages in childhood, sometimes from a lifetime of comparing yourself to others. You might have been taught, directly or indirectly, that your worth comes only from doing more, being better, or proving yourself.

The result? When opportunities come your way — a promotion, a high-value client, a chance to charge more for your work — you hesitate. You might downplay your skills or convince yourself someone else is better suited. Over time, this creates a cycle where your financial reality reinforces your belief that you aren't worthy of more.

But here's the truth: your worth is not measured by how much you do, how perfect you are, or how much you give to others. You are inherently worthy.`,
    whyItMatters: `Feeling undeserving is more than an emotional hurdle — it's a practical barrier to abundance. When you believe you aren't enough, you unconsciously:

• Set your prices or salary lower than market value
• Avoid negotiating for fear of seeming greedy
• Over-deliver without charging for the extra work
• Talk yourself out of applying for big opportunities

Over years, this can lead to financial strain, burnout, and a deep frustration that you're "working so hard but getting nowhere."

The good news? The undeserving belief is not who you are — it's just a learned script. And scripts can be rewritten.`,
    transformationPath: [
      "Reframe Your Worth: Start affirming your value daily: 'I deserve abundance because I exist, not because I've earned it.'",
      "Audit Your Numbers: Look at where you're undervaluing yourself — in pricing, in salary, or in unpaid labor. Choose one area to adjust.",
      "Practice Receiving: Whether it's a compliment, a gift, or payment, accept without deflecting or apologizing.",
      "Claim Your Space: Speak up in meetings. Publish your work. Apply for the opportunity you think is 'too big' for you."
    ],
    journalPrompts: [
      "What would I do differently if I fully believed I was worthy of success?",
      "Where have I seen proof that my work changes lives?",
      "What's one bold money move I can take this month to honor my worth?"
    ],
    finalMessage: "You are not 'becoming' worthy — you already are. The journey ahead is simply about letting your outer reality reflect that truth. When you embody your value, you not only invite abundance into your own life but also model self-worth for everyone around you."
  },
  overgiver: {
    corePattern: "You feel compelled to give constantly to feel valued and loved.",
    detailedDescription: `If you are The Overgiver, you've likely built your identity around being needed, helpful, and generous. You might be the person everyone turns to for support, the one who always says yes to requests for your time and energy. While this comes from a beautiful, caring heart, it often stems from a deep belief that your worth comes from what you give to others.

This pattern may have started in childhood, where you learned that love was conditional on being helpful, or where taking care of others felt like the safest way to secure your place in relationships. Over time, this creates an exhausting cycle where you give more than you receive, often at your own financial and emotional expense.

The challenge is that constant giving without receiving creates resentment, burnout, and a distorted relationship with money where you feel guilty asking for fair compensation.`,
    whyItMatters: `The overgiver pattern impacts your finances in very real ways:

• You undercharge for services because you feel guilty asking for money
• You give away your time and expertise for free
• You avoid negotiating salaries or rates
• You prioritize others' financial needs over your own
• You feel guilty spending money on yourself

This can lead to chronic financial stress, exhaustion, and ironically, less capacity to help others in meaningful ways.`,
    transformationPath: [
      "Set Healthy Boundaries: Practice saying no to requests that drain you without reciprocal value.",
      "Value Your Time: Start charging appropriately for your expertise and time.",
      "Practice Self-Care: Schedule and budget for your own needs without guilt.",
      "Seek Reciprocity: Look for relationships and opportunities where giving and receiving are balanced."
    ],
    journalPrompts: [
      "How might my relationships change if I received as much as I gave?",
      "Where am I giving away my value for free?",
      "What would change if I believed I was worthy of care and support?"
    ],
    finalMessage: "True generosity comes from overflow, not emptiness. When you fill your own cup first, you have infinitely more to give to others — and you model healthy boundaries for everyone around you."
  },
  'starving-artist': {
    corePattern: "You believe pursuing money corrupts your passion and creativity.",
    detailedDescription: `If you are The Starving Artist, you likely have a deep passion for your craft — whether it's literal art, writing, music, or any creative pursuit that feels like your soul's calling. You may have internalized the romantic notion that "true artists suffer for their art" or that focusing on money somehow compromises the purity of your creative expression.

This archetype often develops from cultural messages that suggest money and creativity are incompatible, or from experiences where you felt pressured to create things that didn't align with your vision. The result is a push-pull relationship with abundance: you want financial freedom, but you fear that actively pursuing it will corrupt your authentic voice.

The truth is, money is simply a tool — and when used consciously, it can actually amplify your creative impact rather than diminish it.`,
    whyItMatters: `The starving artist mindset creates real financial challenges:

• Inconsistent income that makes planning difficult
• Undervaluing your creative work in the marketplace
• Avoiding "business" aspects of creative work
• Feast-or-famine cycles that create stress and limit creativity
• Missing opportunities to reach wider audiences with your gifts

When you're constantly worried about money, it's actually much harder to create freely and authentically.`,
    transformationPath: [
      "Value Your Creative Work: Price your art, writing, or services at market rates that honor your skill and experience.",
      "Learn Business Basics: Understand the business side of creativity — marketing, pricing, contracts.",
      "Create Multiple Income Streams: Develop various ways to monetize your creativity.",
      "Reframe Abundance: See money as fuel for greater creative expression, not a corruption of it."
    ],
    journalPrompts: [
      "What if abundance actually supported my creative expression?",
      "How could financial stability enhance rather than limit my art?",
      "What would I create if money wasn't a concern?"
    ],
    finalMessage: "The world needs your creative gifts, and you deserve to be supported while sharing them. Abundance and authenticity aren't opposites — they're partners in creating meaningful impact."
  },
  'scarcity-keeper': {
    corePattern: "You live in constant fear that there's not enough money to go around.",
    detailedDescription: `If you are The Scarcity Keeper, you may have learned early that resources are limited and must be carefully guarded. Perhaps you grew up in a household where money was always tight, or experienced financial trauma that taught you to prepare for the worst. While being careful with money isn't inherently negative, the scarcity keeper takes it to an extreme that can actually block abundance.

You might find yourself hoarding money even when you have enough, avoiding investments that could grow your wealth, or making decisions from fear rather than possibility. The irony is that holding too tightly to what you have can prevent more from flowing to you.

This pattern often stems from a deep-seated belief that there isn't enough to go around, so you must take whatever you can get and protect it fiercely.`,
    whyItMatters: `The scarcity keeper mindset impacts your financial life in several ways:

• Chronic anxiety about money, even when you have sufficient funds
• Missing investment opportunities due to fear
• Hoarding money instead of using it strategically
• Making fear-based rather than growth-oriented financial decisions
• Difficulty enjoying the fruits of your labor

This creates a self-fulfilling prophecy where your fear of scarcity actually creates more limitation in your life.`,
    transformationPath: [
      "Challenge Scarcity Thoughts: Question fearful thoughts about money with evidence of abundance in your life.",
      "Practice Gratitude: Regularly acknowledge the resources and opportunities you already have.",
      "Take Calculated Risks: Start small with investments or opportunities that could grow your wealth.",
      "Build Confidence Gradually: Take incremental steps toward more abundant thinking and action."
    ],
    journalPrompts: [
      "What opportunities might open up if I trusted in abundance?",
      "Where have I seen evidence of plenty in my life?",
      "What would I do differently if I knew resources were unlimited?"
    ],
    finalMessage: "Abundance is not about having everything — it's about trusting that there is enough. When you release the grip of scarcity, you create space for prosperity to flow naturally into your life."
  },
  rebel: {
    corePattern: "You resist traditional financial systems and feel conflicted about wealth.",
    detailedDescription: `If you are The Rebel, you likely have a strong sense of justice and authenticity that makes you question traditional approaches to money and wealth. You may see how financial systems can perpetuate inequality, and you don't want to be part of what you perceive as exploitation or corruption.

This archetype often develops from witnessing injustice or feeling disillusioned with how wealth is typically acquired and used. While your values are admirable, the challenge comes when you reject all paths to financial success, even those that align with your principles.

The key insight is that you can build wealth in a way that honors your values — in fact, having money often gives you more power to create positive change in the world.`,
    whyItMatters: `The rebel's resistance to traditional wealth-building can create:

• Self-sabotage when opportunities for success arise
• Limited income due to rejecting "mainstream" approaches
• Financial instability that actually reduces your ability to help others
• Isolation from communities that could support your goals
• Missed opportunities to create change from a position of strength

Your rebellion becomes most powerful when it's channeled constructively.`,
    transformationPath: [
      "Find Aligned Income Sources: Seek work and opportunities that match your values while providing good compensation.",
      "Channel Rebellion Constructively: Use your independent spirit to create innovative approaches to wealth.",
      "Seek Like-Minded Communities: Connect with others who share your values and have found success.",
      "Create Your Own Rules: Build wealth through methods that feel authentic and ethical to you."
    ],
    journalPrompts: [
      "How could I build wealth in a way that honors my values?",
      "What positive changes could I make if I had more financial resources?",
      "How can my rebellion serve abundance rather than limit it?"
    ],
    finalMessage: "Your values are your strength, not your limitation. The world needs conscious rebels who can build wealth while maintaining their integrity — and use that wealth to create positive change."
  },
  avoider: {
    corePattern: "You avoid dealing with money because it feels overwhelming or stressful.",
    detailedDescription: `If you are The Avoider, you likely find money management overwhelming, confusing, or simply uninteresting. You may have grown up in a family where money wasn't discussed openly, leaving you without the tools to manage it confidently. Or perhaps you've had negative experiences with money that make you want to avoid thinking about it altogether.

The avoider often operates from a "if I don't look at it, it's not a problem" mentality. You might avoid checking bank balances, put off financial planning, or let bills pile up until they become urgent. While this reduces immediate stress, it often creates much bigger problems down the road.

The good news is that money management can be much simpler than you think, and small consistent actions can create big improvements.`,
    whyItMatters: `Avoiding money management creates real consequences:

• Financial chaos that creates stress and missed opportunities
• Lack of financial planning that affects long-term security
• Missed deadlines on bills or payments
• No clear picture of where money is going or coming from
• Increased anxiety when forced to deal with financial issues

The avoidance actually creates more stress than facing the issues directly would.`,
    transformationPath: [
      "Start Small: Begin with simple steps like checking your account balance daily.",
      "Automate Finances: Set up automatic payments and transfers to reduce manual management.",
      "Get Support: Work with a financial advisor or use apps that simplify money management.",
      "Simplify Everything: Reduce the number of accounts and complexity in your financial life."
    ],
    journalPrompts: [
      "What would feel different if money management was simple and stress-free?",
      "What's one small step I could take today to improve my financial awareness?",
      "How might my life change if I felt confident about my finances?"
    ],
    finalMessage: "Money management doesn't have to be complicated or stressful. With the right systems and support, you can create financial peace of mind while focusing on what matters most to you."
  },
  martyr: {
    corePattern: "You sacrifice your financial well-being for others and feel guilty about personal wealth.",
    detailedDescription: `If you are The Martyr, you likely have a strong sense of social justice and empathy that makes you acutely aware of others' suffering. You may feel guilty about having money when others are struggling, or believe that accumulating wealth is somehow selfish or morally wrong.

This archetype often develops from religious or cultural teachings that suggest poverty is virtuous, or from witnessing significant inequality that creates guilt around personal prosperity. While your compassion is beautiful, the martyr pattern can actually limit your ability to help others in meaningful ways.

The truth is that taking care of your financial well-being often increases your capacity to serve others, rather than detracts from it.`,
    whyItMatters: `The martyr's financial self-sacrifice can create:

• Personal financial instability that increases stress and reduces effectiveness
• Resentment toward those you're sacrificing for
• Modeling unhealthy financial relationships for your children
• Reduced ability to help others due to your own financial constraints
• Guilt cycles that prevent you from enjoying any abundance

When you're constantly struggling, you have less to give to others, not more.`,
    transformationPath: [
      "Practice Self-Compassion: Treat your financial needs with the same care you show others.",
      "Set Healthy Boundaries: Learn to say no to requests that compromise your financial well-being.",
      "Reframe Wealth as Service: See financial stability as a tool that increases your ability to help others.",
      "Fill Your Own Cup First: Take care of your financial needs so you can serve from overflow, not emptiness."
    ],
    journalPrompts: [
      "How might taking care of my finances actually help me serve others better?",
      "What would I be able to give if I felt financially secure?",
      "Where am I sacrificing my well-being in ways that don't actually help anyone?"
    ],
    finalMessage: "True service comes from strength, not sacrifice. When you build your own financial foundation, you create a platform from which you can lift others up more effectively than ever before."
  }
};

export function generateArchetypeReport(archetype: keyof typeof archetypeReports, userEmail: string, userName?: string): Buffer {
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
  
  const reportData = archetypeReports[archetype];
  const archetypeNames = {
    undeserving: "The Undeserving",
    overgiver: "The Overgiver",
    'starving-artist': "The Starving Artist",
    'scarcity-keeper': "The Scarcity Keeper",
    rebel: "The Rebel",
    avoider: "The Avoider",
    martyr: "The Martyr"
  };
  
  // Title Page
  doc.setFillColor(72, 61, 139); // #483D8B
  doc.rect(0, 0, pageWidth, 60, 'F');
  
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(24);
  doc.setFont('helvetica', 'bold');
  doc.text(`${archetypeNames[archetype]}`, pageWidth / 2, 30, { align: 'center' });
  
  doc.setFontSize(16);
  doc.text('Your Money Transformation Report', pageWidth / 2, 45, { align: 'center' });
  
  yPosition = 80;
  
  // Personal greeting
  if (userName) {
    addText(`Dear ${userName},`, 14, 'normal');
  }
  
  addText(`Congratulations on completing your Money Archetype assessment! This personalized report will help you understand your unique relationship with money and provide a clear path toward financial transformation.`, 12);
  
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