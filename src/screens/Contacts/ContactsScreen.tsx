import React, {useState} from 'react';
import {
  Text,
  View,
  Pressable,
  FlatList,
  ActivityIndicator,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {showMessage} from 'react-native-flash-message';

import {contactsService} from '../../services/contacts';
import {shareService} from '../../services/share';
import {colors, globalStyles} from '../../theme/globalStyles';

type Contact = Awaited<
  ReturnType<typeof contactsService.getContacts>
>[number];

export default function ContactsScreen() {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [loading, setLoading] = useState(false);
  const [loaded, setLoaded] = useState(false);

  async function loadContacts() {
    setLoading(true);

    try {
      const granted = await contactsService.requestAccess();

      if (!granted) {
        showMessage({
          message: 'Contacts access required',
          type: 'warning',
        });
        return;
      }

      const result = await contactsService.getContacts();

      setContacts(result);
      setLoaded(true);

      showMessage({
        message: 'Contacts loaded',
        type: 'success',
      });
    } catch {
      showMessage({
        message: 'Could not load contacts',
        type: 'danger',
      });
    } finally {
      setLoading(false);
    }
  }

  async function invite(contact: Contact) {
    try {
      await shareService.shareText(
        `Hey ${contact.givenName || 'friend'}! ` +
        `Join me on my fitness journey with PULSE!`,
      );
    } catch {
      showMessage({
        message: 'Could not share invitation',
        type: 'danger',
      });
    }
  }

  return (
    <SafeAreaView
      edges={['left', 'right', 'bottom']}
      style={globalStyles.screen}>

      <Text style={globalStyles.heading}>
        Train together
      </Text>

      <Text style={[
        globalStyles.secondary,
        {marginBottom: 16},
      ]}>
        Invite your friends to join your fitness journey.
      </Text>

      <Pressable
        disabled={loading}
        onPress={loadContacts}
        style={{
          backgroundColor: colors.primary,
          padding: 14,
          borderRadius: 12,
          marginBottom: 16,
        }}>
        <Text style={{
          color: '#101210',
          textAlign: 'center',
          fontWeight: 'bold',
        }}>
          {loading
            ? 'Loading...'
            : loaded
              ? 'Refresh contacts'
              : 'Load contacts'}
        </Text>
      </Pressable>

      {loading ? (
        <ActivityIndicator color={colors.primary} />
      ) : (
        <FlatList
          data={contacts}
          keyExtractor={item => item.recordID}
          ListEmptyComponent={
            <Text style={globalStyles.secondary}>
              {loaded
                ? 'No contacts found'
                : 'Allow access to view your contacts'}
            </Text>
          }
          renderItem={({item}) => (
            <Pressable
              style={globalStyles.card}
              onPress={() => invite(item)}>
              <View style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}>
                <View style={{flex: 1}}>
                  <Text style={globalStyles.text}>
                    {`${item.givenName || ''} ${item.familyName || ''}`.trim()
                      || 'Unnamed contact'}
                  </Text>
                  <Text style={globalStyles.secondary}>
                    {item.phoneNumbers[0]?.number || 'No phone number'}
                  </Text>
                </View>

                <Text style={{color: colors.primary}}>
                  Invite
                </Text>
              </View>
            </Pressable>
          )}
        />
      )}
    </SafeAreaView>
  );
}
