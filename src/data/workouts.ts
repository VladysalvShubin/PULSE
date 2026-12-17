export type Workout = {
  id: string;
  title: string;
  category: string;
  duration: number;
  difficulty: string;
  description: string;
};

export const workouts: Workout[] = [
  {
    id: '1',
    title: 'Upper Body',
    category: 'Strength',
    duration: 45,
    difficulty: 'Intermediate',
    description: 'Train your chest, shoulders, back and arms.',
  },
  {
    id: '2',
    title: 'Full Body',
    category: 'Strength',
    duration: 60,
    difficulty: 'Intermediate',
    description: 'A complete workout for all major muscle groups.',
  },
  {
    id: '3',
    title: 'Morning Run',
    category: 'Cardio',
    duration: 30,
    difficulty: 'Beginner',
    description: 'Improve endurance and cardiovascular fitness.',
  },
  {
    id: '4',
    title: 'Recovery',
    category: 'Mobility',
    duration: 20,
    difficulty: 'Beginner',
    description: 'Improve flexibility and recover after training.',
  },
];