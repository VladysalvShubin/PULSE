export type Article = {
  id: string;
  title: string;
  category: string;
  html: string;
  url: string;
};

export const articles: Article[] = [
  {
    id: '1',
    title: 'Build muscle effectively',
    category: 'Strength',
    html: `
      <h2>Build muscle effectively</h2>
      <p>Consistent strength training is the foundation of muscle growth.</p>
      <h3>Key principles</h3>
      <ul>
        <li>Progressive overload</li>
        <li>Balanced nutrition</li>
        <li>Proper recovery</li>
        <li>Consistent training</li>
      </ul>
      <p>Track your workouts and gradually improve your performance.</p>
    `,
    url: 'https://www.healthline.com/nutrition',
  },
  {
    id: '2',
    title: 'Improve your recovery',
    category: 'Recovery',
    html: `
      <h2>Improve your recovery</h2>
      <p>Recovery is an important part of every training program.</p>
      <ul>
        <li>Get enough sleep</li>
        <li>Stay hydrated</li>
        <li>Eat balanced meals</li>
        <li>Schedule rest days</li>
      </ul>
      <p>Give your body enough time to recover between intense workouts.</p>
    `,
    url: 'https://www.healthline.com/health/exercise-fitness/muscle-recovery',
  },
];
