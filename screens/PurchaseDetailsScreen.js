// Importerer React.
import React from 'react';

// Importerer nødvendige React Native-komponenter.
import {
  View,
  Text,
  Alert,
  ScrollView
} from 'react-native';

// Importerer fælles styling.
import GlobalStyles from '../styles/GlobalStyles';

// Importerer Returnlys genbrugelige knap.
import AppButton from '../components/AppButton';

// Importerer funktionen til dynamisk beregning
// af antal dage til returfristen.
import { calculateDaysLeft } from '../utils/dateUtils';


// Komponenten modtager købet via route
// samt funktionen til at markere det som returneret.
export default function PurchaseDetailsScreen({
  route,
  navigation,
  onMarkReturned
}) {

  // Henter det valgte køb fra navigationen.
  const { purchase } = route.params;

  // Beregner antal dage tilbage ud fra dags dato.
  const daysLeft =
    calculateDaysLeft(purchase.returnDeadline);


  // Funktionen kaldes når brugeren markerer varen som returneret.
  const handleMarkReturned = () => {

    // Opdaterer købet i App.js.
    onMarkReturned(purchase.id);

    // Viser en bekræftelse.
    Alert.alert(
      'Vare returneret',
      `${purchase.product} er markeret som returneret.`,
      [
        {
          text: 'OK',
          onPress: () => navigation.goBack(),
        },
      ]
    );
  };


  // Finder den tekst og styling der passer
  // til returfristens aktuelle status.
  const getDeadlineStatus = () => {

    // Hvis varen er returneret.
    if (purchase.returned) {

      return {
        label: 'Returneret ✓',
        style: GlobalStyles.returnedText,
      };
    }


    // Hvis returfristen ikke kan læses.
    if (daysLeft === null) {

      return {
        label: 'Ukendt returfrist',
        style: GlobalStyles.warningText,
      };
    }


    // Hvis returfristen er overskredet.
    if (daysLeft < 0) {

      return {
        label: 'Returfristen er udløbet',
        style: GlobalStyles.dangerText,
      };
    }


    // Hvis returfristen er i dag.
    if (daysLeft === 0) {

      return {
        label: 'Returfrist i dag',
        style: GlobalStyles.dangerText,
      };
    }


    // Hvis der er 1-3 dage tilbage.
    if (daysLeft <= 3) {

      return {
        label: `${daysLeft} dage tilbage`,
        style: GlobalStyles.dangerText,
      };
    }


    // Hvis der er 4-7 dage tilbage.
    if (daysLeft <= 7) {

      return {
        label: `${daysLeft} dage tilbage`,
        style: GlobalStyles.warningText,
      };
    }


    // Hvis der er mere end 7 dage tilbage.
    return {
      label: `${daysLeft} dage tilbage`,
      style: GlobalStyles.returnedText,
    };
  };


  // Henter den aktuelle status.
  const deadlineStatus =
    getDeadlineStatus();


  // Returnerer sidens interface.
  return (
    <ScrollView
      style={GlobalStyles.container}
      contentContainerStyle={GlobalStyles.formContent}
      showsVerticalScrollIndicator={false}
    >

      {/* Produktnavnet. */}
      <Text style={GlobalStyles.sectionTitle}>
        {purchase.product}
      </Text>


      {/* Butikken vises som undertekst. */}
      <Text
        style={[
          GlobalStyles.text,
          {
            marginBottom: 20,
          },
        ]}
      >
        {purchase.store}
      </Text>


      {/* Kort med købsinformation. */}
      <View style={GlobalStyles.detailCard}>

        {/* Pris. */}
        {purchase.price ? (

          <View style={GlobalStyles.detailRow}>

            <Text style={GlobalStyles.detailLabel}>
              Pris
            </Text>

            <Text style={GlobalStyles.detailValue}>
              {purchase.price} kr.
            </Text>

          </View>

        ) : null}


        {/* Købsdato. */}
        {purchase.purchaseDate ? (

          <View style={GlobalStyles.detailRow}>

            <Text style={GlobalStyles.detailLabel}>
              Købsdato
            </Text>

            <Text style={GlobalStyles.detailValue}>
              {purchase.purchaseDate}
            </Text>

          </View>

        ) : null}


        {/* Returfrist. */}
        <View style={GlobalStyles.detailRow}>

          <Text style={GlobalStyles.detailLabel}>
            Returfrist
          </Text>

          <Text style={GlobalStyles.detailValue}>
            {purchase.returnDeadline || 'Ikke angivet'}
          </Text>

        </View>


        {/* Status. */}
        <View
          style={{
            paddingTop: 10,
          }}
        >

          <Text style={GlobalStyles.detailLabel}>
            Status
          </Text>

          <Text style={deadlineStatus.style}>
            {deadlineStatus.label}
          </Text>

        </View>

      </View>


      {/* Hvis varen ikke er returneret,
          vises de relevante handlinger. */}
      {!purchase.returned && (

        <>

          {/* Påmindelse vises kun,
              hvis returfristen stadig er aktiv. */}
          {daysLeft !== null && daysLeft >= 0 && (

            <View style={GlobalStyles.buttonContainer}>

              <AppButton
                title="Indstil påmindelse"
                onPress={() =>
                  navigation.navigate(
                    'ReminderSettings',
                    { purchase }
                  )
                }
              />

            </View>

          )}


          {/* Markér varen som returneret. */}
          <View style={GlobalStyles.buttonContainer}>

            <AppButton
              title="Markér som returneret"
              variant="success"
              onPress={handleMarkReturned}
            />

          </View>

        </>

      )}

    </ScrollView>
  );
}