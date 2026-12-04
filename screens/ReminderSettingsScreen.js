// Importerer React og useState.
import React, { useState } from 'react';

// Importerer React Native-komponenter.
import {
  View,
  Text,
  Alert,
  Pressable,
  ScrollView
} from 'react-native';

// Importerer Expo Notifications.
import * as Notifications from 'expo-notifications';

// Importerer fælles styling.
import GlobalStyles from '../styles/GlobalStyles';

// Importerer Returnlys genbrugelige knap.
import AppButton from '../components/AppButton';

// Importerer Returnlys farver.
import Colors from '../theme/colors';


// Bestemmer hvordan notifikationer vises,
// hvis appen er åben, når notifikationen kommer.
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});


// ReminderSettingsScreen modtager det valgte køb via navigation.
export default function ReminderSettingsScreen({
  route,
  navigation
}) {

  // Henter købet fra den forrige screen.
  const { purchase } = route.params;

  // Gemmer hvor mange dage før returfristen
  // brugeren ønsker en påmindelse.
  const [daysBefore, setDaysBefore] = useState(3);


  // Konverterer en dato fra DD/MM/YYYY
  // til et JavaScript Date-objekt.
  const parseDate = (dateString) => {

    // Deler datoen ved "/".
    const parts = dateString.split('/');

    // Stopper hvis formatet ikke er korrekt.
    if (parts.length !== 3) {
      return null;
    }

    // Henter dag, måned og år.
    const day = Number(parts[0]);
    const month = Number(parts[1]);
    const year = Number(parts[2]);

    // Kontrollerer at værdierne er tal.
    if (
      Number.isNaN(day) ||
      Number.isNaN(month) ||
      Number.isNaN(year)
    ) {
      return null;
    }

    // Opretter datoen.
    // Notifikationen sættes til kl. 10.00.
    return new Date(
      year,
      month - 1,
      day,
      10,
      0,
      0
    );
  };


  // Beder brugeren om tilladelse til notifikationer.
  const requestNotificationPermission = async () => {

    // Henter den nuværende tilladelse.
    const currentPermission =
      await Notifications.getPermissionsAsync();

    // Hvis tilladelsen allerede er givet.
    if (currentPermission.granted) {
      return true;
    }

    // Ellers spørges brugeren om tilladelse.
    const newPermission =
      await Notifications.requestPermissionsAsync();

    // Returnerer true hvis brugeren accepterede.
    return newPermission.granted;
  };


  // Planlægger en rigtig påmindelse før returfristen.
  const scheduleReminder = async () => {

    try {

      // Beder først om tilladelse.
      const permissionGranted =
        await requestNotificationPermission();

      // Stopper hvis brugeren ikke gav tilladelse.
      if (!permissionGranted) {

        Alert.alert(
          'Notifikationer er slået fra',
          'Returnly skal have tilladelse til at sende påmindelser.'
        );

        return;
      }


      // Konverterer returfristen til en JavaScript-dato.
      const deadline =
        parseDate(purchase.returnDeadline);

      // Stopper hvis datoen ikke kunne læses.
      if (!deadline) {

        Alert.alert(
          'Ugyldig returfrist',
          'Returfristen kunne ikke læses.'
        );

        return;
      }


      // Kopierer returfristen.
      const reminderDate =
        new Date(deadline);

      // Trækker det valgte antal dage fra returfristen.
      reminderDate.setDate(
        reminderDate.getDate() - daysBefore
      );


      // Henter tidspunktet lige nu.
      const now = new Date();

      // Kontrollerer at påmindelsen ligger i fremtiden.
      if (reminderDate <= now) {

        Alert.alert(
          'Påmindelsen ligger i fortiden',
          'Vælg færre dage før returfristen.'
        );

        return;
      }


      // Planlægger notifikationen.
      await Notifications.scheduleNotificationAsync({

        // Indholdet i notifikationen.
        content: {

          title: 'Returnly – returfrist nærmer sig',

          body:
            `${purchase.product} fra ${purchase.store} ` +
            `skal returneres om ${daysBefore} dage.`,

          data: {
            purchaseId: purchase.id,
          },

          sound: true,
        },


        // Trigger til en bestemt dato.
        trigger: {
          type:
            Notifications
              .SchedulableTriggerInputTypes
              .DATE,

          date: reminderDate,
        },
      });


      // Viser bekræftelse.
      Alert.alert(
        'Påmindelse aktiveret',
        `Du bliver mindet om ${purchase.product} ` +
        `${daysBefore} dage før returfristen.`,
        [
          {
            text: 'OK',
            onPress: () => navigation.goBack(),
          },
        ]
      );

    } catch (error) {

      console.log(
        'Fejl ved oprettelse af påmindelse:',
        error
      );

      Alert.alert(
        'Der opstod en fejl',
        'Påmindelsen kunne ikke oprettes.'
      );
    }
  };


  // Laver en testnotifikation om 10 sekunder.
  const testNotification = async () => {

    try {

      // Beder om tilladelse.
      const permissionGranted =
        await requestNotificationPermission();

      if (!permissionGranted) {
        return;
      }


      // Planlægger testnotifikationen.
      await Notifications.scheduleNotificationAsync({

        content: {
          title: 'Returnly test',

          body:
            `Husk returfristen på ${purchase.product}.`,

          sound: true,

          data: {
            purchaseId: purchase.id,
          },
        },


        // Udløses efter 10 sekunder.
        trigger: {
          type:
            Notifications
              .SchedulableTriggerInputTypes
              .TIME_INTERVAL,

          seconds: 10,
        },
      });


      Alert.alert(
        'Test planlagt',
        'Du modtager en Returnly-notifikation om 10 sekunder.'
      );

    } catch (error) {

      console.log(
        'Fejl ved testnotifikation:',
        error
      );

      Alert.alert(
        'Der opstod en fejl',
        'Testnotifikationen kunne ikke oprettes.'
      );
    }
  };


  // Lille genbrugelig komponent til valg af reminder.
  const ReminderOption = ({
    days,
    title,
    description
  }) => {

    // Kontrollerer om denne mulighed er valgt.
    const isSelected =
      daysBefore === days;

    return (
      <Pressable
        onPress={() => setDaysBefore(days)}
        style={({ pressed }) => ({
          backgroundColor:
            isSelected
              ? Colors.primaryLight
              : Colors.surface,

          borderWidth:
            isSelected
              ? 2
              : 1,

          borderColor:
            isSelected
              ? Colors.primary
              : Colors.border,

          borderRadius: 16,
          padding: 16,
          marginBottom: 12,

          opacity:
            pressed
              ? 0.85
              : 1,
        })}
      >

        {/* Øverste linje. */}
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >

          <Text
            style={{
              fontSize: 16,
              fontWeight: '700',
              color: Colors.textPrimary,
            }}
          >
            {title}
          </Text>


          {/* Lille visuelt checkmark. */}
          {isSelected && (

            <View
              style={{
                width: 26,
                height: 26,
                borderRadius: 13,
                backgroundColor: Colors.primary,
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >

              <Text
                style={{
                  color: Colors.white,
                  fontSize: 15,
                  fontWeight: '800',
                }}
              >
                ✓
              </Text>

            </View>

          )}

        </View>


        {/* Forklarende tekst. */}
        <Text
          style={{
            marginTop: 6,
            color: Colors.textSecondary,
            fontSize: 14,
            lineHeight: 20,
          }}
        >
          {description}
        </Text>

      </Pressable>
    );
  };


  // Returnerer skærmens interface.
  return (
    <ScrollView
      style={GlobalStyles.container}
      contentContainerStyle={GlobalStyles.formContent}
      showsVerticalScrollIndicator={false}
    >

      {/* Overskrift. */}
      <Text style={GlobalStyles.sectionTitle}>
        Påmindelse
      </Text>


      {/* Kort forklaring. */}
      <Text style={GlobalStyles.description}>
        Vælg hvornår Returnly skal minde dig om,
        at returfristen nærmer sig.
      </Text>


      {/* Kort med produktinformation. */}
      <View style={GlobalStyles.detailCard}>

        <View style={GlobalStyles.detailRow}>

          <Text style={GlobalStyles.detailLabel}>
            Produkt
          </Text>

          <Text style={GlobalStyles.detailValue}>
            {purchase.product}
          </Text>

        </View>


        <View>

          <Text style={GlobalStyles.detailLabel}>
            Returfrist
          </Text>

          <Text style={GlobalStyles.detailValue}>
            {purchase.returnDeadline}
          </Text>

        </View>

      </View>


      {/* Titel til valg. */}
      <Text
        style={[
          GlobalStyles.subtitle,
          {
            marginBottom: 14,
          },
        ]}
      >
        Hvornår vil du påmindes?
      </Text>


      {/* Reminder-valg. */}
      <ReminderOption
        days={1}
        title="1 dag før"
        description="God til varer du allerede har besluttet at returnere."
      />


      <ReminderOption
        days={3}
        title="3 dage før"
        description="Giver dig lidt ekstra tid til at pakke og sende varen."
      />


      <ReminderOption
        days={7}
        title="7 dage før"
        description="God hvis du vil have god tid til at tage stilling."
      />


      {/* Primær CTA. */}
      <View
        style={[
          GlobalStyles.buttonContainer,
          {
            marginTop: 14,
          },
        ]}
      >

        <AppButton
          title="Aktivér påmindelse"
          onPress={scheduleReminder}
        />

      </View>


      {/* Sekundær testfunktion. */}
      <View style={GlobalStyles.buttonContainer}>

        <AppButton
          title="Test notifikation"
          variant="outline"
          onPress={testNotification}
        />

      </View>

    </ScrollView>
  );
}