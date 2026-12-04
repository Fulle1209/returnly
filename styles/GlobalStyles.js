// Importerer StyleSheet fra React Native.
import { StyleSheet } from 'react-native';

// Importerer Returnlys fælles farver.
import Colors from '../theme/colors';


// Fælles styling til hele Returnly.
const GlobalStyles = StyleSheet.create({


  // =========================
  // GENERELT
  // =========================

  container: {
    flex: 1,
    backgroundColor: Colors.background,
    paddingHorizontal: 20,
    paddingTop: 20,
  },

  formContent: {
    paddingBottom: 50,
  },


  // =========================
  // TYPOGRAFI
  // =========================

  sectionTitle: {
    fontSize: 26,
    fontWeight: '800',
    color: Colors.textPrimary,
    marginBottom: 12,
    letterSpacing: -0.5,
  },

  title: {
    fontSize: 32,
    fontWeight: '800',
    color: Colors.textPrimary,
    letterSpacing: -0.8,
  },

  subtitle: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.textPrimary,
  },

  text: {
    fontSize: 16,
    color: Colors.textSecondary,
    lineHeight: 23,
  },

  description: {
    fontSize: 16,
    color: Colors.textSecondary,
    lineHeight: 24,
    marginBottom: 24,
  },

  mutedText: {
    fontSize: 14,
    color: Colors.textMuted,
  },


  // =========================
  // HOME
  // =========================

  heroCard: {
    backgroundColor: Colors.primary,
    borderRadius: 24,
    padding: 24,
    marginBottom: 24,
  },

  heroEyebrow: {
    color: Colors.primaryLight,
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 8,
  },

  heroTitle: {
    color: Colors.white,
    fontSize: 30,
    fontWeight: '800',
    letterSpacing: -0.7,
    marginBottom: 10,
  },

  heroText: {
    color: '#E0E7FF',
    fontSize: 16,
    lineHeight: 23,
  },


  // =========================
  // STATISTIK
  // =========================

  statsRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 24,
  },

  statCard: {
    flex: 1,
    backgroundColor: Colors.surface,
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: Colors.border,
  },

  statNumber: {
    fontSize: 24,
    fontWeight: '800',
    color: Colors.textPrimary,
  },

  statLabel: {
    marginTop: 4,
    fontSize: 13,
    color: Colors.textSecondary,
  },


  // =========================
  // KØBSKORT
  // =========================

  purchaseCard: {
    backgroundColor: Colors.surface,
    borderRadius: 18,
    padding: 18,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: Colors.border,

    shadowColor: Colors.black,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },

  purchaseTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 4,
  },

  purchaseMeta: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginTop: 2,
  },


  // =========================
  // STATUS
  // =========================

  returnedText: {
    alignSelf: 'flex-start',
    backgroundColor: Colors.successLight,
    color: Colors.success,
    fontSize: 14,
    fontWeight: '700',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 99,
    marginTop: 10,
  },

  warningText: {
    alignSelf: 'flex-start',
    backgroundColor: Colors.warningLight,
    color: '#B45309',
    fontSize: 14,
    fontWeight: '700',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 99,
    marginTop: 10,
  },

  dangerText: {
    alignSelf: 'flex-start',
    backgroundColor: Colors.dangerLight,
    color: Colors.danger,
    fontSize: 14,
    fontWeight: '700',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 99,
    marginTop: 10,
  },


  // =========================
  // INPUTFELTER
  // =========================

  label: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 7,
    marginTop: 14,
  },

  input: {
    minHeight: 52,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: Colors.textPrimary,
  },


  // =========================
  // IMPORT / SCREENSHOT
  // =========================

  importBox: {
    backgroundColor: Colors.primaryLight,
    borderRadius: 20,
    padding: 20,
    marginBottom: 28,
    borderWidth: 1,
    borderColor: '#C7D2FE',
  },

  importTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: Colors.primaryDark,
    marginBottom: 8,
  },

  importDescription: {
    fontSize: 14,
    color: Colors.textSecondary,
    lineHeight: 21,
    marginBottom: 16,
  },

  imagePreviewContainer: {
    marginTop: 18,
  },

  receiptImage: {
    width: '100%',
    height: 220,
    borderRadius: 16,
    resizeMode: 'cover',
  },

  imageSelectedText: {
    color: Colors.success,
    fontWeight: '700',
    marginTop: 10,
  },


  // =========================
  // MANUEL REGISTRERING
  // =========================

  manualTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: Colors.textPrimary,
    marginBottom: 4,
  },


  // =========================
  // KNAPPER / LAYOUT
  // =========================

  buttonContainer: {
    marginTop: 16,
  },


  // =========================
  // DETALJER
  // =========================

  detailCard: {
    backgroundColor: Colors.surface,
    borderRadius: 20,
    padding: 20,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: Colors.border,
  },

  detailRow: {
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },

  detailLabel: {
    fontSize: 13,
    color: Colors.textMuted,
    marginBottom: 4,
  },

  detailValue: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.textPrimary,
  },


  // =========================
  // GENERELLE CARDS
  // =========================

  card: {
    backgroundColor: Colors.surface,
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: Colors.border,
  },

});

export default GlobalStyles;