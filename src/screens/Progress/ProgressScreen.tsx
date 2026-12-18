import ProgressMedia from '../../components/ProgressMedia';
import React, {useEffect, useState} from 'react';
import {Text, View, Pressable, ScrollView} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {showMessage} from 'react-native-flash-message';

import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
} from 'react-native-reanimated';

import {colors, globalStyles} from '../../theme/globalStyles';
import {permissionService} from '../../services/permissions';

export default function ProgressScreen() {
  const progress = useSharedValue(0);

  const [cameraStatus, setCameraStatus] =
    useState('Not checked');

  const [microphoneStatus, setMicrophoneStatus] =
    useState('Not checked');

  useEffect(() => {
    progress.value = withTiming(60, {duration: 1200});
  }, [progress]);

  const animatedStyle = useAnimatedStyle(() => ({
    width: `${progress.value}%` as `${number}%`,
  }));

  async function handleCameraPermission() {
    try {
      const granted =
        await permissionService.requestCamera();

      setCameraStatus(
        granted ? 'Granted' : 'Not granted',
      );

      showMessage({
        message: granted
          ? 'Camera access granted'
          : 'Camera access unavailable',
        type: granted ? 'success' : 'warning',
      });
    } catch {
      showMessage({
        message: 'Camera permission error',
        type: 'danger',
      });
    }
  }

  async function handleMicrophonePermission() {
    try {
      const granted =
        await permissionService.requestMicrophone();

      setMicrophoneStatus(
        granted ? 'Granted' : 'Not granted',
      );

      showMessage({
        message: granted
          ? 'Microphone access granted'
          : 'Microphone access unavailable',
        type: granted ? 'success' : 'warning',
      });
    } catch {
      showMessage({
        message: 'Microphone permission error',
        type: 'danger',
      });
    }
  }

  return (
    <SafeAreaView
      edges={['top', 'left', 'right']}
      style={globalStyles.screen}>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          flexGrow: 1,
          paddingBottom: 20,
        }}>

        <Text style={globalStyles.heading}>Progress</Text>

        <View style={globalStyles.card}>
          <Text style={globalStyles.secondary}>
            Weekly goal
          </Text>

          <Text style={{
            color: colors.primary,
            fontSize: 36,
            fontWeight: 'bold',
            marginVertical: 12,
          }}>
            3 / 5
          </Text>

          <View style={{
            height: 10,
            borderRadius: 5,
            backgroundColor: colors.border,
            overflow: 'hidden',
          }}>
            <Animated.View
              style={[
                {
                  height: 10,
                  borderRadius: 5,
                  backgroundColor: colors.primary,
                },
                animatedStyle,
              ]}
            />
          </View>

          <Text style={[
            globalStyles.secondary,
            {marginTop: 12},
          ]}>
            Workouts completed
          </Text>
        </View>

        <View style={globalStyles.card}>
          <Text style={globalStyles.text}>
            Progress photos and videos
          </Text>

          <Text style={[
            globalStyles.secondary,
            {marginVertical: 12},
          ]}>
            Manage camera and microphone access.
          </Text>

          <Pressable
            onPress={handleCameraPermission}
            style={{
              backgroundColor: colors.primary,
              padding: 14,
              borderRadius: 12,
              marginBottom: 8,
            }}>
            <Text style={{
              color: '#101210',
              fontWeight: 'bold',
              textAlign: 'center',
            }}>
              Request camera access
            </Text>
          </Pressable>

          <Text style={[
            globalStyles.secondary,
            {marginBottom: 16},
          ]}>
            Camera: {cameraStatus}
          </Text>

          <Pressable
            onPress={handleMicrophonePermission}
            style={{
              backgroundColor: colors.primary,
              padding: 14,
              borderRadius: 12,
              marginBottom: 8,
            }}>
            <Text style={{
              color: '#101210',
              fontWeight: 'bold',
              textAlign: 'center',
            }}>
              Request microphone access
            </Text>
          </Pressable>

          <Text style={globalStyles.secondary}>
            Microphone: {microphoneStatus}
          </Text>

          <Pressable
            onPress={async () => {
              try {
                await permissionService.openAppSettings();
              } catch {
                showMessage({
                  message: 'Could not open settings',
                  type: 'danger',
                });
              }
            }}
            style={{
              borderWidth: 1,
              borderColor: colors.border,
              borderRadius: 12,
              padding: 14,
              marginTop: 16,
            }}>
            <Text style={[
              globalStyles.text,
              {textAlign: 'center'},
            ]}>
              Open app settings
            </Text>
          </Pressable>
        </View>
        <ProgressMedia />
      </ScrollView>
    </SafeAreaView>
  );
}