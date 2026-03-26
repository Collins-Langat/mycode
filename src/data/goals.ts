export type Goal = {
  id: string;
  title: string;
  preferredSlot: 'morning' | 'after_work' | 'night' | 'weekend';
  weeklySessions: number;
  durationMinutes: number;
};

export const seedGoals: Goal[] = [
  {
    id: 'ai-builder',
    title: 'Learn AI tools to build + explore',
    preferredSlot: 'after_work',
    weeklySessions: 3,
    durationMinutes: 60,
  },
  {
    id: 'finance-learning',
    title: 'Finance analyst prep (concept learning)',
    preferredSlot: 'night',
    weeklySessions: 4,
    durationMinutes: 45,
  },
  {
    id: 'job-apps',
    title: 'Apply for jobs',
    preferredSlot: 'night',
    weeklySessions: 4,
    durationMinutes: 45,
  },
  {
    id: 'make-automations',
    title: 'Build automations in Make.com',
    preferredSlot: 'after_work',
    weeklySessions: 2,
    durationMinutes: 60,
  },
  {
    id: 'comedy-writing',
    title: 'Write/rehearse comedy bits',
    preferredSlot: 'weekend',
    weeklySessions: 2,
    durationMinutes: 75,
  },
  {
    id: 'reading',
    title: 'Read intentionally',
    preferredSlot: 'morning',
    weeklySessions: 5,
    durationMinutes: 25,
  },
];
