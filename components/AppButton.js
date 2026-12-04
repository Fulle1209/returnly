// Importerer React.
import React from 'react';

// Importerer React Native-komponenter.
import {
  Pressable,
  Text,
  StyleSheet
} from 'react-native';

// Importerer Returnlys farver.
import Colors from '../theme/colors';


// Genbrugelig knap til hele Returnly.
export default function AppButton({
  title,
  onPress,
  variant = 'primary',
  disabled = false
}) {

  // Finder den relevante styling ud fra variant.
  const buttonStyle = [
    styles.button,
    variant === 'primary' && styles.primaryButton,
    variant === 'secondary' && styles.secondaryButton,
    variant === 'success' && styles.successButton,
    variant === 'danger' && styles.dangerButton,
    variant === 'outline' && styles.outlineButton,
    disabled && styles.disabledButton,
  ];


  // Finder tekstfarven.
  const textStyle = [
    styles.buttonText,
    variant === 'outline' && styles.outlineText,
  ];


  return (
    <Pressable
      style={({ pressed }) => [
        buttonStyle,
        pressed && !disabled && styles.pressed,
      ]}
      onPress={onPress}
      disabled={disabled}
    >
      <Text style={textStyle}>
        {title}
      </Text>
    </Pressable>
  );
}


const styles = StyleSheet.create({

  button: {
    width: '100%',
    minHeight: 52,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 14,
  },

  primaryButton: {
    backgroundColor: Colors.primary,
  },

  secondaryButton: {
    backgroundColor: Colors.secondary,
  },

  successButton: {
    backgroundColor: Colors.success,
  },

  dangerButton: {
    backgroundColor: Colors.danger,
  },

  outlineButton: {
    backgroundColor: Colors.surface,
    borderWidth: 1.5,
    borderColor: Colors.primary,
  },

  buttonText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: '700',
  },

  outlineText: {
    color: Colors.primary,
  },

  pressed: {
    opacity: 0.8,
    transform: [
      {
        scale: 0.99,
      },
    ],
  },

  disabledButton: {
    opacity: 0.45,
  },
});