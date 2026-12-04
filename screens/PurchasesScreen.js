// Importerer React.
import React from 'react';

// Importerer komponenterne til listen.
import {
  View,
  Text,
  FlatList,
  Pressable
} from 'react-native';

// Importerer fælles styling.
import GlobalStyles from '../styles/GlobalStyles';

// Importerer Returnlys farver.
import Colors from '../theme/colors';

// Importerer funktionen der beregner antal dage
// til returfristen ud fra dags dato.
import { calculateDaysLeft } from '../utils/dateUtils';


// Komponenten modtager navigation og køb fra App.js.
export default function PurchasesScreen({
  navigation,
  purchases
}) {

  // Returnerer den tekst og styling,
  // der passer til købets aktuelle status.
  const getStatus = (item) => {

    // Beregner antal dage tilbage.
    const daysLeft =
      calculateDaysLeft(item.returnDeadline);


    // Hvis varen allerede er returneret.
    if (item.returned) {

      return {
        label: 'Returneret ✓',
        style: GlobalStyles.returnedText,
        daysLeft,
      };
    }


    // Hvis returfristen ikke kan læses.
    if (daysLeft === null) {

      return {
        label: 'Ukendt returfrist',
        style: GlobalStyles.warningText,
        daysLeft,
      };
    }


    // Hvis returfristen er overskredet.
    if (daysLeft < 0) {

      return {
        label: 'Returfrist udløbet',
        style: GlobalStyles.dangerText,
        daysLeft,
      };
    }


    // Hvis returfristen er i dag.
    if (daysLeft === 0) {

      return {
        label: 'Returfrist i dag',
        style: GlobalStyles.dangerText,
        daysLeft,
      };
    }


    // Hvis der er 1-3 dage tilbage.
    if (daysLeft <= 3) {

      return {
        label: `${daysLeft} dage tilbage`,
        style: GlobalStyles.dangerText,
        daysLeft,
      };
    }


    // Hvis der er 4-7 dage tilbage.
    if (daysLeft <= 7) {

      return {
        label: `${daysLeft} dage tilbage`,
        style: GlobalStyles.warningText,
        daysLeft,
      };
    }


    // Hvis der er mere end 7 dage tilbage.
    return {
      label: `${daysLeft} dage tilbage`,
      style: GlobalStyles.returnedText,
      daysLeft,
    };
  };


  // Returnerer skærmens interface.
  return (
    <View style={GlobalStyles.container}>

      {/* Overskrift. */}
      <Text style={GlobalStyles.sectionTitle}>
        Mine køb
      </Text>


      {/* Kort forklaring. */}
      <Text style={GlobalStyles.description}>
        Se dine aktive køb, returfrister og tidligere returneringer.
      </Text>


      {/* Hvis brugeren ikke har nogen køb endnu. */}
      {purchases.length === 0 ? (

        <View style={GlobalStyles.card}>

          <Text style={GlobalStyles.subtitle}>
            Ingen køb endnu
          </Text>

          <Text style={GlobalStyles.text}>
            Tilføj dit første køb for at begynde
            at holde styr på dine returfrister.
          </Text>

        </View>

      ) : (

        // Viser alle køb.
        <FlatList
          data={purchases}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}

          // Giver lidt luft nederst på listen.
          contentContainerStyle={{
            paddingBottom: 40,
          }}

          renderItem={({ item }) => {

            // Henter status for det konkrete køb.
            const status =
              getStatus(item);

            return (

              // Hele kortet kan trykkes på.
              <Pressable
                style={({ pressed }) => [
                  GlobalStyles.purchaseCard,

                  // Giver visuel feedback når kortet trykkes.
                  pressed && {
                    opacity: 0.85,
                    transform: [
                      {
                        scale: 0.99,
                      },
                    ],
                  },
                ]}
                onPress={() =>
                  navigation.navigate(
                    'PurchaseDetails',
                    {
                      purchase: item,
                    }
                  )
                }
              >

                {/* Øverste del af kortet. */}
                <View
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                  }}
                >

                  {/* Produkt og butik. */}
                  <View
                    style={{
                      flex: 1,
                      paddingRight: 12,
                    }}
                  >

                    <Text style={GlobalStyles.purchaseTitle}>
                      {item.product}
                    </Text>

                    <Text style={GlobalStyles.purchaseMeta}>
                      {item.store}
                    </Text>

                  </View>


                  {/* Lille pil for at vise at kortet kan åbnes. */}
                  <Text
                    style={{
                      fontSize: 22,
                      color: Colors.textMuted,
                      fontWeight: '600',
                    }}
                  >
                    ›
                  </Text>

                </View>


                {/* Returfrist. */}
                <View
                  style={{
                    marginTop: 16,
                  }}
                >

                  <Text style={GlobalStyles.detailLabel}>
                    Returfrist
                  </Text>

                  <Text style={GlobalStyles.detailValue}>
                    {item.returnDeadline || 'Ikke angivet'}
                  </Text>

                </View>


                {/* Status-badge. */}
                <Text style={status.style}>
                  {status.label}
                </Text>

              </Pressable>
            );
          }}
        />

      )}

    </View>
  );
}