export type RootStackParamList = {
  Main: undefined;
  WorkoutDetails: {workoutId: string; date?: string};
  ArticleDetails: {articleId: string};
  WebArticle: {url: string; title: string};
  Contacts: undefined;
};

export type BottomTabParamList = {
  Home: undefined;
  Workouts: undefined;
  Activity: undefined;
  Progress: undefined;
  Profile: undefined;
};
