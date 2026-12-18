import {gql} from '@apollo/client';

export type WorkoutFavorite = {
  __typename: 'WorkoutFavorite';
  id: string;
  isFavorite: boolean;
};

export type FavoritesData = {
  workoutFavorites: WorkoutFavorite[];
};

export type SetFavoriteData = {
  setFavorite: WorkoutFavorite;
};

export type SetFavoriteVariables = {
  id: string;
  isFavorite: boolean;
  simulateFailure: boolean;
};

export const GET_FAVORITES = gql`
  query WorkoutFavorites {
    workoutFavorites {
      __typename
      id
      isFavorite
    }
  }
`;

export const SET_FAVORITE = gql`
  mutation SetFavorite($id: ID!, $isFavorite: Boolean!, $simulateFailure: Boolean!) {
    setFavorite(id: $id, isFavorite: $isFavorite, simulateFailure: $simulateFailure) {
      __typename
      id
      isFavorite
    }
  }
`;
