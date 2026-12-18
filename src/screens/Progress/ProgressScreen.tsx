import {useTranslation} from 'react-i18next';
import {useSelector} from 'react-redux';
import type {RootState} from '../../redux/store';
import {weeklyCount} from '../../redux/progressSlice';
import ProgressSyncStatus from '../../components/ProgressSyncStatus';
import {observer} from 'mobx-react-lite';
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

function ProgressScreen() {
  const {t} = useTranslation();
  const progress = useSharedValue(0);
  const {completed, status} = useSelector((state: RootState) => state.progress);
  const count = weeklyCount(completed);
  const goal = 5;

  const [cameraStatus, setCameraStatus] =
    useState('Not checked');

  const [microphoneStatus, setMicrophoneStatus] =
    useState('Not checked');

  useEffect(() => {
    progress.value = withTiming(Math.min(100, count / goal * 100), {duration: 1200});
  }, [progress, count, goal]);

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
          ? t("Camera access granted")
          : t("Camera access unavailable"),
        type: granted ? 'success' : 'warning',
      });
    } catch {
      showMessage({
        message: t("Camera permission error"),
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
          ? t("Microphone access granted")
          : t("Microphone access unavailable"),
        type: granted ? 'success' : 'warning',
      });
    } catch {
      showMessage({
        message: t("Microphone permission error"),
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

        <Text style={globalStyles.heading}>{t("progress")}</Text>

        <View style={globalStyles.card}>
          <Text style={globalStyles.secondary}>
            {t("Weekly goal")}
          </Text>

          <Text style={{
            color: colors.primary,
            fontSize: 36,
            fontWeight: 'bold',
            marginVertical: 12,
          }}>
            {status === 'ready' ? count : '—'} / {goal}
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
            {t("Workouts completed")}
          </Text>
          <ProgressSyncStatus />
        </View>

        <View style={globalStyles.card}>
          <Text style={globalStyles.text}>
            {t("Progress photos and videos")}
          </Text>

          <Text style={[
            globalStyles.secondary,
            {marginVertical: 12},
          ]}>
            {t("Manage camera and microphone access.")}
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
              color: colors.buttonText,
              fontWeight: 'bold',
              textAlign: 'center',
            }}>
              {t("Request camera access")}
            </Text>
          </Pressable>

          <Text style={[
            globalStyles.secondary,
            {marginBottom: 16},
          ]}>
            {t("Camera:")} {t(cameraStatus)}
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
              color: colors.buttonText,
              fontWeight: 'bold',
              textAlign: 'center',
            }}>
              {t("Request microphone access")}
            </Text>
          </Pressable>

          <Text style={globalStyles.secondary}>
            {t("Microphone:")} {t(microphoneStatus)}
          </Text>

          <Pressable
            onPress={async () => {
              try {
                await permissionService.openAppSettings();
              } catch {
                showMessage({
                  message: t("Could not open settings"),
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
              {t("Open app settings")}
            </Text>
          </Pressable>
        </View>
        <ProgressMedia />
      </ScrollView>
    </SafeAreaView>
  );
}
export default observer(ProgressScreen);
