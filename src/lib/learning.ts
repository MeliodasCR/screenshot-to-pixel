export const wordExercises = [
  { prompt: "They were not playing. They were studying.", hint: "Build a sentence in the past continuous.", words: ['studying.', 'they', "weren’t", 'were', 'playing,', 'They'], answer: ['They', "weren’t", 'playing,', 'they', 'were', 'studying.'] },
  { prompt: 'An action in progress when another action happened.', hint: 'Start with “I”.', words: ['called.', 'when', 'was', 'you', 'reading', 'I'], answer: ['I', 'was', 'reading', 'when', 'you', 'called.'] },
  { prompt: 'Ask about an action happening yesterday evening.', hint: 'Start with “What”.', words: ['you', 'evening?', 'doing', 'What', 'yesterday', 'were'], answer: ['What', 'were', 'you', 'doing', 'yesterday', 'evening?'] },
];
export function isCorrectOrder(selected: string[], answer: string[]) { return selected.length === answer.length && selected.every((word, i) => word === answer[i]); }
export function earnedCoins(correctAnswers: number) { return Math.max(0, correctAnswers) * 5; }
export function goalPercent(completed: number, goal: number) { return goal > 0 ? Math.min(100, Math.max(0, completed / goal * 100)) : 0; }
export const lessonCatalog = [
  { id: 'everyday-listening', title: 'A little everyday conversation', subtitle: 'Tune your ear to real-world English', skill: 'listening', level: 'A2', minutes: 8, theme: 'blue', icon: 'headphones' },
  { id: 'past-continuous', title: 'Make sense of the past', subtitle: 'Put your grammar into practice', skill: 'word-order', level: 'A2', minutes: 10, theme: 'mint', icon: 'blocks' },
  { id: 'reading-stories', title: 'Small stories, big discoveries', subtitle: 'Read a story. Find a new perspective.', skill: 'reading', level: 'B1', minutes: 12, theme: 'peach', icon: 'book' },
];
export const questions = {
  reading: { title: 'A new beginning', passage: 'When Maya moved to London, she knew very few people. Every Saturday, she visited a small café near her flat. One day, the owner asked her to join a local book club. At first, Maya was nervous, but she decided to go. Three months later, she had made new friends and discovered a love for reading. Sometimes, a small step can change your whole world.', question: 'What helped Maya make new friends?', options: ['Joining a book club', 'Moving to a bigger flat', 'Starting a new job'], correct: 0, explanation: 'The café owner invited Maya to a local book club, where she made friends.' },
  listening: { title: 'At the coffee shop', passage: 'Hello! Could I have a large coffee and a cheese sandwich, please? Of course. Would you like milk with your coffee? Yes, a little milk, but no sugar. That will be seven pounds fifty. Thank you!', question: 'How does the customer want their coffee?', options: ['With milk, without sugar', 'With sugar, without milk', 'Black, without sugar'], correct: 0, explanation: 'The customer says “a little milk, but no sugar”.' },
};
