import React, {useState} from 'react';
import {
  View,
  Text,
  Image,
  Pressable,
  ActivityIndicator,
} from 'react-native';
import {Asset} from 'react-native-image-picker';
import {showMessage} from 'react-native-flash-message';

import {cameraService} from '../services/camera';
import {colors, globalStyles} from '../theme/globalStyles';

export default function ProgressMedia() {
  const [media, setMedia] = useState<Asset | null>(null);
  const [busy, setBusy] = useState(false);

  async function handleMedia(
    action: () => Promise<Asset | null>,
  ) {
    setBusy(true);

    try {
      const result = await action();

      if (result) {
        setMedia(result);

        showMessage({
          message: 'Media captured successfully',
          type: 'success',
        });
      }
    } catch (error) {
      showMessage({
        message: 'Media unavailable',
        description:
          error instanceof Error ? error.message : 'Try again',
        type: 'warning',
      });
    } finally {
      setBusy(false);
    }
  }

  const actions = [
    {title: 'Take photo', action: cameraService.takePhoto},
    {title: 'Record video', action: cameraService.recordVideo},
    {title: 'Choose from gallery', action: cameraService.chooseFromGallery},
  ];

  return (
    <View style={globalStyles.card}>
      <Text style={globalStyles.text}>
        Progress photos & videos
      </Text>

      <Text style={[globalStyles.secondary, {marginVertical: 8}]}>
        Capture your fitness journey.
      </Text>

      {media?.uri && (
        <View style={{marginVertical: 12}}>
          {media.type?.startsWith('image/') ? (
            <Image
              source={{uri: media.uri}}
              style={{
                width: '100%',
                height: 240,
                borderRadius: 12,
              }}
              resizeMode="cover"
            />
          ) : (
            <Text style={globalStyles.text}>
              Video selected
            </Text>
          )}

          <Text style={[globalStyles.secondary, {marginTop: 8}]}>
            {media.fileName || 'Progress media'}
          </Text>

          {media.duration !== undefined && (
            <Text style={globalStyles.secondary}>
              Duration: {Math.round(media.duration)}s
            </Text>
          )}
        </View>
      )}

      {busy && <ActivityIndicator color={colors.primary} />}

      {actions.map(item => (
        <Pressable
          key={item.title}
          disabled={busy}
          onPress={() => handleMedia(item.action)}
          style={{
            borderWidth: 1,
            borderColor: colors.primary,
            borderRadius: 12,
            padding: 14,
            marginTop: 10,
            opacity: busy ? 0.5 : 1,
          }}>
          <Text
            style={{
              color: colors.primary,
              textAlign: 'center',
              fontWeight: '600',
            }}>
            {item.title}
          </Text>
        </Pressable>
      ))}
    </View>
  );
}
