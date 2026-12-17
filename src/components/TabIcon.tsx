import React from 'react';
import Svg, {Path} from 'react-native-svg';
import {BottomTabParamList} from '../navigation/types';

type Props = {
  name: keyof BottomTabParamList;
  color: string;
  size: number;
};

const paths: Record<keyof BottomTabParamList, string> = {
  Home: 'M3 10L12 3L21 10V21H15V14H9V21H3Z',
  Workouts: 'M3 8V16M7 5V19M7 12H17M17 5V19M21 8V16',
  Activity: 'M2 12H6L9 4L15 20L18 12H22',
  Progress: 'M4 20V14M10 20V10M16 20V6M22 20V2',
  Profile: 'M16 7A4 4 0 1 1 8 7A4 4 0 1 1 16 7M4 21V19A8 8 0 0 1 20 19V21',
};

export default function TabIcon({name, color, size}: Props) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path
        d={paths[name]}
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </Svg>
  );
}