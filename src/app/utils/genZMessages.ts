export const greetings = {
  morning: [
    "Rise and shine, bestie! ☀️",
    "Good morning, champ! 🌅",
    "Wakey wakey! Time to slay! 💅",
    "Morning vibes! Let's get it! ✨",
    "GM! Ready to crush today? 💪"
  ],
  afternoon: [
    "Hey there, superstar! 🌟",
    "Good afternoon, legend! 🔥",
    "Afternoon check-in! You're doing amazing! 💖",
    "Still going strong! 🚀",
    "Keep that energy up! ⚡"
  ],
  evening: [
    "Good evening, champ! 🌙",
    "Almost done! You got this! 💪",
    "Evening grind! Let's finish strong! ✨",
    "Nighttime hustle! 🌟",
    "Wind down time! You earned it! 😌"
  ]
};

export const motivationalQuotes = [
  "You're absolutely slaying today! 🔥",
  "Main character energy! 💅",
  "Periodt! Keep going! 💯",
  "No cap, you're doing amazing! 🎯",
  "Living your best life! ✨",
  "That's the vibe! Keep it up! 🌟",
  "Literally unstoppable! 💪",
  "Slay the day away! 👑",
  "You're on fire today! 🚀",
  "Crushing it! No cap! 💎",
  "Iconic behavior! Keep going! ⭐",
  "You're literally glowing! ✨",
  "Boss energy activated! 💼",
  "Today's your day! Own it! 🎉",
  "Vibing and thriving! 🌈"
];

export const taskCompletionMessages = [
  "Yasss! That's fire! 🔥",
  "Slay bestie! 💅",
  "Periodt! ✨",
  "You ate that! 💯",
  "No cap, that was smooth! 🎯",
  "Living for this energy! ⚡",
  "Absolutely iconic! 👑",
  "Chef's kiss! 👨‍🍳💋",
  "It's giving productivity! ✨",
  "Slayed! Next! 🚀"
];

export const celebrationMessages = [
  "OMG! All done! You're a legend! 🏆",
  "PERIODT! Everything complete! 💯",
  "Main character moment! All tasks SLAYED! 👑",
  "No cap, you killed it today! 🔥",
  "Absolutely ICONIC day! Everything done! ⭐",
  "You ATE and left NO crumbs! 💅",
  "100% complete! That's how we do it! ✨",
  "Literally perfection! All done! 💎"
];

export function getRandomGreeting(timeOfDay: 'morning' | 'afternoon' | 'evening'): string {
  const messages = greetings[timeOfDay];
  return messages[Math.floor(Math.random() * messages.length)];
}

export function getRandomMotivation(): string {
  return motivationalQuotes[Math.floor(Math.random() * motivationalQuotes.length)];
}

export function getRandomTaskCompletion(): string {
  return taskCompletionMessages[Math.floor(Math.random() * taskCompletionMessages.length)];
}

export function getRandomCelebration(): string {
  return celebrationMessages[Math.floor(Math.random() * celebrationMessages.length)];
}
