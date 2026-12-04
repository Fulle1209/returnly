// Importerer React.
import React from 'react';

// Importerer de React Native-komponenter,
// der bruges på startsiden.
import {
  View,
  Text,
  ScrollView,
  Image
} from 'react-native';

// Importerer appens fælles styling.
import GlobalStyles from '../styles/GlobalStyles';

// Importerer Returnlys genbrugelige knap.
import AppButton from '../components/AppButton';

// Importerer funktionen til at beregne
// antal dage til returfristen.
import { calculateDaysLeft } from '../utils/dateUtils';


// HomeScreen er appens startside.
export default function HomeScreen({
  navigation,
  purchases
}) {

  // Finder alle køb der endnu ikke er returneret.
  const activePurchases =
    purchases.filter(
      (purchase) => !purchase.returned
    );


  // Finder køb hvor returfristen snart udløber.
  // Her defineres "snart" som 3 dage eller mindre.
  const expiringSoon =
    activePurchases.filter((purchase) => {

      // Beregner antal dage tilbage.
      const daysLeft =
        calculateDaysLeft(
          purchase.returnDeadline
        );

      // Købet tæller som snart udløbet,
      // hvis der er 0-3 dage tilbage.
      return (
        daysLeft !== null &&
        daysLeft >= 0 &&
        daysLeft <= 3
      );
    });


  // Returnerer det interface brugeren ser på startsiden.
  return (
    <ScrollView
      style={GlobalStyles.container}
      contentContainerStyle={
        GlobalStyles.formContent
      }
      showsVerticalScrollIndicator={false}
    >

      {/* Returnlys logo. */}
      <Image
        source={
          require('../assets/returnly-logo.png')
        }
        style={{
          width: 150,
          height: 150,
          resizeMode: 'contain',
          alignSelf: 'center',
          marginTop: 4,
          marginBottom: 14,
        }}
      />


      {/* Hero-sektion med Returnlys vigtigste budskab. */}
      <View style={GlobalStyles.heroCard}>

        {/* Lille brandtekst. */}
        <Text style={GlobalStyles.heroEyebrow}>
          RETURNLY
        </Text>

        {/* Hovedbudskabet på startsiden. */}
        <Text style={GlobalStyles.heroTitle}>
          Dine returfrister.
          {'\n'}
          Under kontrol.
        </Text>

        {/* Kort forklaring af værdien. */}
        <Text style={GlobalStyles.heroText}>
          Saml dine onlinekøb ét sted og få besked,
          før returfristen udløber.
        </Text>

      </View>


      {/* Overskrift til statusområdet. */}
      <Text style={GlobalStyles.subtitle}>
        Dit overblik
      </Text>


      {/* Små statistik-cards. */}
      <View style={GlobalStyles.statsRow}>

        {/* Card for aktive køb. */}
        <View style={GlobalStyles.statCard}>

          <Text style={GlobalStyles.statNumber}>
            {activePurchases.length}
          </Text>

          <Text style={GlobalStyles.statLabel}>
            Aktive køb
          </Text>

        </View>


        {/* Card for kommende returfrister. */}
        <View style={GlobalStyles.statCard}>

          <Text style={GlobalStyles.statNumber}>
            {expiringSoon.length}
          </Text>

          <Text style={GlobalStyles.statLabel}>
            Snart udløbet
          </Text>

        </View>

      </View>


      {/* Primær handling. */}
      <View style={GlobalStyles.buttonContainer}>

        <AppButton
          title="Se mine køb"
          onPress={() =>
            navigation.navigate('Purchases')
          }
        />

      </View>


      {/* Sekundær handling. */}
      <View style={GlobalStyles.buttonContainer}>

        <AppButton
          title="Tilføj køb"
          variant="outline"
          onPress={() =>
            navigation.navigate('AddPurchase')
          }
        />

      </View>

    </ScrollView>
  );
}