// Importerer React og useState-hooket.
import React, { useState } from 'react';

// Importerer React Native-komponenterne der bruges på siden.
import {
  View,
  Text,
  Alert,
  Image,
  ScrollView,
  Pressable,
  Platform
} from 'react-native';

// Importerer Expo ImagePicker.
import * as ImagePicker from 'expo-image-picker';

// Importerer Expo UI's DateTimePicker.
import DateTimePicker
  from '@expo/ui/community/datetime-picker';

// Importerer appens fælles styling.
import GlobalStyles from '../styles/GlobalStyles';

// Importerer den genbrugelige FormInput-komponent.
import FormInput from '../components/FormInput';

// Importerer Returnlys genbrugelige knap.
import AppButton from '../components/AppButton';

// Importerer funktioner til datoer.
import {
  parseDate,
  formatDate
} from '../utils/dateUtils';


// Komponenten modtager navigation samt funktionen til at tilføje et køb.
export default function AddPurchaseScreen({
  navigation,
  onAddPurchase
}) {

  // Gemmer brugerens produktnavn.
  const [product, setProduct] = useState('');

  // Gemmer brugerens butik.
  const [store, setStore] = useState('');

  // Gemmer produktets pris.
  const [price, setPrice] = useState('');

  // Gemmer købsdatoen som tekst.
  const [purchaseDate, setPurchaseDate] = useState('');

  // Gemmer returfristen som tekst.
  const [returnDeadline, setReturnDeadline] = useState('');

  // Gemmer Date-objektet for købsdatoen.
  const [purchaseDateValue, setPurchaseDateValue] =
    useState(new Date());

  // Gemmer Date-objektet for returfristen.
  const [returnDeadlineValue, setReturnDeadlineValue] =
    useState(new Date());

  // Bestemmer om datovælgeren til købsdato vises.
  const [
    showPurchaseDatePicker,
    setShowPurchaseDatePicker
  ] = useState(false);

  // Bestemmer om datovælgeren til returfrist vises.
  const [
    showReturnDeadlinePicker,
    setShowReturnDeadlinePicker
  ] = useState(false);

  // Gemmer URI'en til det valgte screenshot.
  const [receiptImage, setReceiptImage] = useState(null);


  // Åbner telefonens billedbibliotek.
  const pickReceiptImage = async () => {

    const result =
      await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        quality: 0.8,
      });

    // Gemmer billedet hvis brugeren valgte et.
    if (!result.canceled) {
      setReceiptImage(result.assets[0].uri);
    }
  };


  // Håndterer valg af købsdato.
  const handlePurchaseDateChange = (
    event,
    selectedDate
  ) => {

    if (!selectedDate) {
      return;
    }

    setPurchaseDateValue(selectedDate);
    setPurchaseDate(formatDate(selectedDate));

    if (Platform.OS === 'android') {
      setShowPurchaseDatePicker(false);
    }
  };


  // Håndterer valg af returfrist.
  const handleReturnDeadlineChange = (
    event,
    selectedDate
  ) => {

    if (!selectedDate) {
      return;
    }

    setReturnDeadlineValue(selectedDate);
    setReturnDeadline(formatDate(selectedDate));

    if (Platform.OS === 'android') {
      setShowReturnDeadlinePicker(false);
    }
  };


  // Tilføjer et nyt køb.
  const handleAddPurchase = () => {

    // Kontrollerer obligatoriske felter.
    if (!product || !store || !returnDeadline) {

      Alert.alert(
        'Manglende oplysninger',
        'Udfyld produkt, butik og returfrist.'
      );

      return;
    }


    // Validerer returfristen.
    const parsedDeadline =
      parseDate(returnDeadline);

    if (!parsedDeadline) {

      Alert.alert(
        'Ugyldig returfrist',
        'Vælg venligst en gyldig returfrist.'
      );

      return;
    }


    // Validerer købsdatoen hvis den findes.
    if (purchaseDate) {

      const parsedPurchaseDate =
        parseDate(purchaseDate);

      if (!parsedPurchaseDate) {

        Alert.alert(
          'Ugyldig købsdato',
          'Vælg venligst en gyldig købsdato.'
        );

        return;
      }


      // Returfrist må ikke være før købsdato.
      if (parsedDeadline < parsedPurchaseDate) {

        Alert.alert(
          'Ugyldig returfrist',
          'Returfristen kan ikke ligge før købsdatoen.'
        );

        return;
      }
    }


    // Opretter det nye køb.
    const newPurchase = {
      id: Date.now().toString(),
      product,
      store,
      price,
      purchaseDate,
      returnDeadline,
      receiptImage,
      returned: false,
    };


    // Sender købet til App.js.
    onAddPurchase(newPurchase);

    // Går til købsoverblikket.
    navigation.navigate('Purchases');
  };


  // Returnerer sidens interface.
  return (
    <ScrollView
      style={GlobalStyles.container}
      contentContainerStyle={GlobalStyles.formContent}
      showsVerticalScrollIndicator={false}
    >

      {/* Overskrift. */}
      <Text style={GlobalStyles.sectionTitle}>
        Tilføj køb
      </Text>

      {/* Kort forklaring. */}
      <Text style={GlobalStyles.description}>
        Registrér dit køb manuelt eller vælg et screenshot
        af din ordrebekræftelse.
      </Text>


      {/* Screenshot-import. */}
      <View style={GlobalStyles.importBox}>

        <Text style={GlobalStyles.importTitle}>
          Importér ordrebekræftelse
        </Text>

        <Text style={GlobalStyles.importDescription}>
          Vælg et screenshot fra dit billedbibliotek.
          Automatisk aflæsning kan tilføjes i en senere iteration.
        </Text>


        {/* Ny custom knap. */}
        <AppButton
          title="Vælg screenshot"
          variant="outline"
          onPress={pickReceiptImage}
        />


        {/* Preview af valgt billede. */}
        {receiptImage && (

          <View style={GlobalStyles.imagePreviewContainer}>

            <Image
              source={{ uri: receiptImage }}
              style={GlobalStyles.receiptImage}
            />

            <Text style={GlobalStyles.imageSelectedText}>
              Ordrebekræftelse valgt ✓
            </Text>

          </View>
        )}

      </View>


      {/* Manuel registrering. */}
      <Text style={GlobalStyles.manualTitle}>
        Købsoplysninger
      </Text>


      {/* Produktnavn. */}
      <FormInput
        label="Produktnavn"
        placeholder="Fx Nike Air Max"
        value={product}
        onChangeText={setProduct}
      />


      {/* Butik. */}
      <FormInput
        label="Butik"
        placeholder="Fx Zalando"
        value={store}
        onChangeText={setStore}
      />


      {/* Pris. */}
      <FormInput
        label="Pris"
        placeholder="Fx 899"
        value={price}
        onChangeText={setPrice}
        keyboardType="numeric"
      />


      {/* KØBSDATO */}

      <Text style={GlobalStyles.label}>
        Købsdato
      </Text>

      <Pressable
        style={GlobalStyles.input}
        onPress={() =>
          setShowPurchaseDatePicker(true)
        }
      >

        <Text
          style={
            purchaseDate
              ? GlobalStyles.detailValue
              : GlobalStyles.mutedText
          }
        >
          {purchaseDate || 'Vælg købsdato'}
        </Text>

      </Pressable>


      {showPurchaseDatePicker && (

        <View style={GlobalStyles.card}>

          <DateTimePicker
            value={purchaseDateValue}
            mode="date"
            onValueChange={handlePurchaseDateChange}
            onDismiss={() =>
              setShowPurchaseDatePicker(false)
            }
            presentation={
              Platform.OS === 'android'
                ? 'dialog'
                : 'inline'
            }
            maximumDate={new Date()}
          />


          {Platform.OS === 'ios' && (

            <View style={GlobalStyles.buttonContainer}>
              <AppButton
                title="Færdig"
                variant="outline"
                onPress={() =>
                  setShowPurchaseDatePicker(false)
                }
              />
            </View>

          )}

        </View>
      )}


      {/* RETURFRIST */}

      <Text style={GlobalStyles.label}>
        Returfrist
      </Text>

      <Pressable
        style={GlobalStyles.input}
        onPress={() =>
          setShowReturnDeadlinePicker(true)
        }
      >

        <Text
          style={
            returnDeadline
              ? GlobalStyles.detailValue
              : GlobalStyles.mutedText
          }
        >
          {returnDeadline || 'Vælg returfrist'}
        </Text>

      </Pressable>


      {showReturnDeadlinePicker && (

        <View style={GlobalStyles.card}>

          <DateTimePicker
            value={returnDeadlineValue}
            mode="date"
            onValueChange={handleReturnDeadlineChange}
            onDismiss={() =>
              setShowReturnDeadlinePicker(false)
            }
            presentation={
              Platform.OS === 'android'
                ? 'dialog'
                : 'inline'
            }
            minimumDate={
              purchaseDate
                ? purchaseDateValue
                : new Date()
            }
          />


          {Platform.OS === 'ios' && (

            <View style={GlobalStyles.buttonContainer}>
              <AppButton
                title="Færdig"
                variant="outline"
                onPress={() =>
                  setShowReturnDeadlinePicker(false)
                }
              />
            </View>

          )}

        </View>
      )}


      {/* Primær CTA. */}
      <View
        style={[
          GlobalStyles.buttonContainer,
          {
            marginTop: 28,
          },
        ]}
      >

        <AppButton
          title="Tilføj køb"
          onPress={handleAddPurchase}
        />

      </View>

    </ScrollView>
  );
}