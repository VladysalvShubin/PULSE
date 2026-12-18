import {ApolloClient, InMemoryCache} from '@apollo/client';
import {SchemaLink} from '@apollo/client/link/schema';
import {buildSchema, GraphQLError} from 'graphql';
import {workouts} from '../data/workouts';
import {storage} from '../services/storage';

const FAVORITES_KEY = 'pulse_favorite_workouts_v1';

const schema = buildSchema(`
  type WorkoutFavorite {
    id: ID!
    isFavorite: Boolean!
  }

  type Query {
    workoutFavorites: [WorkoutFavorite!]!
  }

  type Mutation {
    setFavorite(id: ID!, isFavorite: Boolean!, simulateFailure: Boolean!): WorkoutFavorite!
  }
`);

const delay = (ms: number) =>
  new Promise<void>(resolve => setTimeout(resolve, ms));

async function readFavorites(): Promise<Set<string>> {
  const raw = await storage.get(FAVORITES_KEY);
  if (raw === null) return new Set<string>();
  const items: unknown = JSON.parse(raw);
  if (!Array.isArray(items) || !items.every(id => typeof id === 'string')) {
    throw new GraphQLError('Invalid favorites data');
  }
  return new Set<string>(items);
}

type FavoriteArguments = {
  id: string;
  isFavorite: boolean;
  simulateFailure: boolean;
};

// Serializes writes even if the user opens another workout during a mutation.
let writeQueue: Promise<void> = Promise.resolve();

const rootValue = {
  async workoutFavorites() {
    console.log('[Apollo] Executing workoutFavorites query');
    await delay(500);
    await writeQueue;
    const favorites = await readFavorites();
    return workouts.map(workout => ({
      id: workout.id,
      isFavorite: favorites.has(workout.id),
    }));
  },

  setFavorite({id, isFavorite, simulateFailure}: FavoriteArguments) {
    const operation = writeQueue.then(async () => {
      await delay(1300);

      if (simulateFailure) {
        throw new GraphQLError('Simulated mutation failure');
      }

      if (!workouts.some(workout => workout.id === id)) {
        throw new GraphQLError('Workout not found');
      }

      const favorites = await readFavorites();
      if (isFavorite) favorites.add(id);
      else favorites.delete(id);

      await storage.set(FAVORITES_KEY, JSON.stringify([...favorites]));
      return {id, isFavorite};
    });

    writeQueue = operation.then(() => undefined, () => undefined);
    return operation;
  },
};

export const apolloClient = new ApolloClient({
  link: new SchemaLink({schema, rootValue, validate: true}),
  cache: new InMemoryCache({
    typePolicies: {
      WorkoutFavorite: {keyFields: ['id']},
    },
  }),
});
