import React, {useEffect, useRef, useState} from 'react';
import {
  SectionList,
  Text,
  View,
  Pressable,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {showMessage} from 'react-native-flash-message';

import {activities} from '../../data/activities';
import {colors, globalStyles} from '../../theme/globalStyles';
import {
  locationService,
  Coordinates,
} from '../../services/location';

import {shareService} from '../../services/share';
import {clipboardService} from '../../services/clipboard';

export default function ActivityScreen() {
  const [tracking, setTracking] = useState(false);
  const [starting, setStarting] = useState(false);
  const [position, setPosition] =
    useState<Coordinates | null>(null);
  const [distance, setDistance] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [pastedText, setPastedText] = useState('');

  const watchId = useRef<number | null>(null);
  const previousPosition = useRef<Coordinates | null>(null);
  const startedAt = useRef(0);

  useEffect(() => {
    return () => {
      if (watchId.current !== null) {
        locationService.stopWatching(watchId.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!tracking) {
      return;
    }

    const timer = setInterval(() => {
      setSeconds(
        Math.floor((Date.now() - startedAt.current) / 1000),
      );
    }, 1000);

    return () => clearInterval(timer);
  }, [tracking]);

  async function startTracking() {
    setStarting(true);

    try {
      const granted = await locationService.requestAccess();

      if (!granted) {
        showMessage({
          message: 'Location permission required',
          type: 'warning',
        });
        return;
      }

      setDistance(0);
      setSeconds(0);
      setPosition(null);
      previousPosition.current = null;
      startedAt.current = Date.now();

      watchId.current = locationService.watchPosition(
        nextPosition => {
          setPosition(nextPosition);

          if (
            nextPosition.accuracy < 0 ||
            nextPosition.accuracy > 30
          ) {
            return;
          }

          if (previousPosition.current) {
            const meters = locationService.calculateDistance(
              previousPosition.current,
              nextPosition,
            );

            if (meters < 5) {
              return;
            }

            setDistance(current => current + meters);
          }

          previousPosition.current = nextPosition;
        },
        message => {
          showMessage({
            message: 'Location error',
            description: message,
            type: 'warning',
          });
        },
      );

      setTracking(true);

      showMessage({
        message: 'Workout tracking started',
        type: 'success',
      });
    } catch {
      showMessage({
        message: 'Could not start tracking',
        type: 'danger',
      });
    } finally {
      setStarting(false);
    }
  }

  function stopTracking() {
    if (watchId.current !== null) {
      locationService.stopWatching(watchId.current);
      watchId.current = null;
    }

    setSeconds(
      Math.floor((Date.now() - startedAt.current) / 1000),
    );

    setTracking(false);

    showMessage({
      message: 'Workout tracking stopped',
      type: 'success',
    });
  }

  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;

  const workoutSummary =
    `My PULSE workout!\n` +
    `Distance: ${(distance / 1000).toFixed(2)} km\n` +
    `Duration: ${minutes}m ${remainingSeconds}s`;

  async function handleShare() {
    try {
      await shareService.shareWorkout(distance, seconds);
    } catch {
      showMessage({
        message: 'Could not share workout',
        type: 'danger',
      });
    }
  }

  function handleCopy() {
    clipboardService.copy(workoutSummary);

    showMessage({
      message: 'Workout result copied',
      type: 'success',
    });
  }

  async function handlePaste() {
    try {
      const text = await clipboardService.paste();
      setPastedText(text);

      showMessage({
        message: text ? 'Text pasted' : 'Clipboard is empty',
        type: text ? 'success' : 'warning',
      });
    } catch {
      showMessage({
        message: 'Could not read clipboard',
        type: 'danger',
      });
    }
  }

  return (
    <SafeAreaView
      edges={['top', 'left', 'right']}
      style={globalStyles.screen}>

      <Text style={globalStyles.heading}>Activity</Text>

      <SectionList
        sections={activities}
        keyExtractor={item => item.id}
        stickySectionHeadersEnabled={false}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View>
            <View style={globalStyles.card}>
              <Text style={globalStyles.text}>
                Outdoor workout
              </Text>

              <Text style={{
                color: colors.primary,
                fontSize: 36,
                fontWeight: 'bold',
                marginTop: 12,
              }}>
                {(distance / 1000).toFixed(2)} km
              </Text>

              <Text style={[
                globalStyles.text,
                {marginBottom: 12},
              ]}>
                {String(minutes).padStart(2, '0')}:
                {String(remainingSeconds).padStart(2, '0')}
              </Text>

              <Text style={globalStyles.secondary}>
                GPS: {
                  tracking
                    ? position
                      ? 'Active'
                      : 'Searching...'
                    : 'Inactive'
                }
              </Text>

              {position && (
                <>
                  <Text style={globalStyles.secondary}>
                    Latitude: {position.latitude.toFixed(5)}
                  </Text>

                  <Text style={globalStyles.secondary}>
                    Longitude: {position.longitude.toFixed(5)}
                  </Text>

                  <Text style={globalStyles.secondary}>
                    Accuracy: {Math.round(position.accuracy)} m
                  </Text>
                </>
              )}

              <Pressable
                disabled={starting}
                onPress={
                  tracking ? stopTracking : startTracking
                }
                style={{
                  backgroundColor: tracking
                    ? '#EF4444'
                    : colors.primary,
                  padding: 14,
                  borderRadius: 12,
                  marginTop: 16,
                }}>
                <Text style={{
                  color: tracking ? '#FFFFFF' : '#101210',
                  fontWeight: 'bold',
                  textAlign: 'center',
                }}>
                  {starting
                    ? 'Starting...'
                    : tracking
                      ? 'Stop workout'
                      : 'Start workout'}
                </Text>
              </Pressable>
            </View>

            <View style={globalStyles.card}>
              <Text style={[
                globalStyles.text,
                {marginBottom: 12},
              ]}>
                Share your progress
              </Text>

              <Pressable
                onPress={handleShare}
                style={{
                  backgroundColor: colors.primary,
                  padding: 14,
                  borderRadius: 12,
                  marginBottom: 10,
                }}>
                <Text style={{
                  color: '#101210',
                  fontWeight: 'bold',
                  textAlign: 'center',
                }}>
                  Share result
                </Text>
              </Pressable>

              <Pressable
                onPress={handleCopy}
                style={{
                  borderWidth: 1,
                  borderColor: colors.primary,
                  padding: 14,
                  borderRadius: 12,
                  marginBottom: 10,
                }}>
                <Text style={{
                  color: colors.primary,
                  textAlign: 'center',
                }}>
                  Copy result
                </Text>
              </Pressable>

              <Pressable
                onPress={handlePaste}
                style={{
                  borderWidth: 1,
                  borderColor: colors.border,
                  padding: 14,
                  borderRadius: 12,
                }}>
                <Text style={{
                  color: colors.text,
                  textAlign: 'center',
                }}>
                  Paste text
                </Text>
              </Pressable>

              {!!pastedText && (
                <Text style={[
                  globalStyles.secondary,
                  {marginTop: 12},
                ]}>
                  {pastedText}
                </Text>
              )}
            </View>
          </View>
        }
        renderSectionHeader={({section}) => (
          <Text style={[
            globalStyles.secondary,
            {marginBottom: 12, marginTop: 8},
          ]}>
            {section.title}
          </Text>
        )}
        renderItem={({item}) => (
          <View style={globalStyles.card}>
            <Text style={globalStyles.text}>
              {item.name}
            </Text>

            <Text style={globalStyles.secondary}>
              {item.duration} min
            </Text>
          </View>
        )}
        contentContainerStyle={{paddingBottom: 16}}
      />
    </SafeAreaView>
  );
}
