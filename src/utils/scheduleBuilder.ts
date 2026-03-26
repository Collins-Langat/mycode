import { Goal } from '../data/goals';

export type DayBlock = {
  time: string;
  task: string;
};

export type DayPlan = {
  day: string;
  blocks: DayBlock[];
};

const templates: Record<string, DayBlock[]> = {
  Monday: [
    { time: '6:25 AM', task: 'Reading (20-25 min)' },
    { time: '6:15 PM', task: 'AI tools practice (deep focus)' },
    { time: '9:20 PM', task: 'Finance concepts + notes' },
  ],
  Tuesday: [
    { time: '6:25 AM', task: 'Reading (20-25 min)' },
    { time: '6:15 PM', task: 'Job application sprint' },
    { time: '9:20 PM', task: 'Light review + planning' },
  ],
  Wednesday: [
    { time: '6:25 AM', task: 'Reading (20-25 min)' },
    { time: '6:15 PM', task: 'Make.com automation session' },
    { time: '9:20 PM', task: 'Finance concepts + case practice' },
  ],
  Thursday: [
    { time: '6:25 AM', task: 'Reading (20-25 min)' },
    { time: '6:00 PM', task: 'AI tools build sprint (longer)' },
    { time: '8:00 PM', task: 'Job application sprint' },
  ],
  Friday: [
    { time: '6:25 AM', task: 'Reading (20-25 min)' },
    { time: '6:15 PM', task: 'Comedy writing + rehearsal' },
    { time: '9:10 PM', task: 'Weekly reflection (15 min)' },
  ],
  Saturday: [
    { time: '10:00 AM', task: 'Job application power hour' },
    { time: '12:00 PM', task: 'Make.com automation build' },
    { time: '4:30 PM', task: 'Comedy material expansion' },
  ],
  Sunday: [
    { time: '10:00 AM', task: 'Finance analyst interview prep' },
    { time: '12:00 PM', task: 'AI exploration / project polish' },
    { time: '8:00 PM', task: 'Plan next week (20 min)' },
  ],
};

export function buildWeeklySchedule(goals: Goal[]): DayPlan[] {
  const plans = Object.entries(templates).map(([day, blocks]) => ({ day, blocks: [...blocks] }));

  const goalTitles = new Set(goals.map((goal) => goal.title));
  return plans.map((plan) => ({
    ...plan,
    blocks: plan.blocks.filter((block) => {
      if (block.task.toLowerCase().includes('reading')) {
        return goalTitles.has('Read intentionally');
      }
      return true;
    }),
  }));
}
