import {useTranslation} from 'react-i18next';
import {observer} from 'mobx-react-lite';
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

function ActivityScreen() {
  const {t} = useTranslation();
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
          message: t("Location permission required"),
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
            message: t("Location error"),
            description: message,
            type: 'warning',
          });
        },
      );

      setTracking(true);

      showMessage({
        message: t("Workout tracking started"),
        type: 'success',
      });
    } catch {
      showMessage({
        message: t("Could not start tracking"),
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
      message: t("Workout tracking stopped"),
      type: 'success',
    });
  }

  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;

  const workoutSummary =
    t("My PULSE workout!") + "\n" +
    t("Distance:") + " " + (distance / 1000).toFixed(2) + " " + t("km") + "\n" +
    t("Duration:") + " " + minutes + " " + t("min") + " " + remainingSeconds + " " + t("sec");

  async function handleShare() {
    try {
      await shareService.shareWorkout(distance, seconds);
    } catch {
      showMessage({
        message: t("Could not share workout"),
        type: 'danger',
      });
    }
  }

  function handleCopy() {
    clipboardService.copy(workoutSummary);

    showMessage({
      message: t("Workout result copied"),
      type: 'success',
    });
  }

  async function handlePaste() {
    try {
      const text = await clipboardService.paste();
      setPastedText(text);

      showMessage({
        message: text ? t("Text pasted") : t("Clipboard is empty"),
        type: text ? 'success' : 'warning',
      });
    } catch {
      showMessage({
        message: t("Could not read clipboard"),
        type: 'danger',
      });
    }
  }

  return (
    <SafeAreaView
      edges={['top', 'left', 'right']}
      style={globalStyles.screen}>

      <Text style={globalStyles.heading}>{t("activity")}</Text>

      <SectionList
        sections={activities}
        extraData={t}
        keyExtractor={item => item.id}
        stickySectionHeadersEnabled={false}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View>
            <View style={globalStyles.card}>
              <Text style={globalStyles.text}>
                {t("Outdoor workout")}
              </Text>

              <Text style={{
                color: colors.primary,
                fontSize: 36,
                fontWeight: 'bold',
                marginTop: 12,
              }}>
                {(distance / 1000).toFixed(2)} {t("km")}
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
                      ? t("Active")
                      : t("Searching...")
                    : t("Inactive")
                }
              </Text>

              {position && (
                <>
                  <Text style={globalStyles.secondary}>
                    {t("Latitude:")} {position.latitude.toFixed(5)}
                  </Text>

                  <Text style={globalStyles.secondary}>
                    {t("Longitude:")} {position.longitude.toFixed(5)}
                  </Text>

                  <Text style={globalStyles.secondary}>
                    {t("Accuracy:")} {Math.round(position.accuracy)} {t("m")}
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
                  color: tracking ? '#FFFFFF' : colors.buttonText,
                  fontWeight: 'bold',
                  textAlign: 'center',
                }}>
                  {starting
                    ? t("Starting...")
                    : tracking
                      ? t("Stop workout")
                      : t("Start workout")}
                </Text>
              </Pressable>
            </View>

            <View style={globalStyles.card}>
              <Text style={[
                globalStyles.text,
                {marginBottom: 12},
              ]}>
                {t("Share your progress")}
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
                  color: colors.buttonText,
                  fontWeight: 'bold',
                  textAlign: 'center',
                }}>
                  {t("Share result")}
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
                  {t("Copy result")}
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
                  {t("Paste text")}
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
            {t(section.title)}
          </Text>
        )}
        renderItem={({item}) => (
          <View style={globalStyles.card}>
            <Text style={globalStyles.text}>
              {t(item.name)}
            </Text>

            <Text style={globalStyles.secondary}>
              {item.duration} {t("min")}
            </Text>
          </View>
        )}
        contentContainerStyle={{paddingBottom: 16}}
      />
    </SafeAreaView>
  );
}

export default observer(ActivityScreen);
