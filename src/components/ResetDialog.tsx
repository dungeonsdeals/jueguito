import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import {
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import Svg, { Path } from 'react-native-svg';

import { colors, fonts } from '../theme';

interface ResetDialogProps {
  visible: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}

function Rule({ flip = false }: { flip?: boolean }) {
  return (
    <View style={[styles.rule, flip && styles.ruleFlip]}>
      <View style={styles.ruleLine} />
      <Svg width={8} height={8} viewBox="0 0 12 12">
        <Path d="M6 0.8 L11.2 6 L6 11.2 L0.8 6 Z" fill={colors.gold} />
      </Svg>
      <View style={styles.ruleLine} />
    </View>
  );
}

/** Confirmación antes de devolver todos los contadores y títulos a 0. */
export function ResetDialog({ visible, onCancel, onConfirm }: ResetDialogProps) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent
      onRequestClose={onCancel}
    >
      <View style={styles.overlay}>
        <Pressable
          style={StyleSheet.absoluteFill}
          onPress={onCancel}
          accessibilityRole="button"
          accessibilityLabel="Cerrar confirmación"
        />

        <View
          style={styles.panel}
          accessibilityViewIsModal
          testID="reset-dialog"
        >
          <LinearGradient
            colors={['#1D261F', '#111712', '#0B0F0C']}
            locations={[0, 0.55, 1]}
            style={StyleSheet.absoluteFill}
          />
          <View pointerEvents="none" style={styles.cornerTopLeft} />
          <View pointerEvents="none" style={styles.cornerBottomRight} />

          <View style={styles.ornamentRow}>
            <Rule />
            <Svg width={18} height={18} viewBox="0 0 20 20">
              <Path
                d="M10 1.5 L18.5 10 L10 18.5 L1.5 10 Z"
                fill="#2E2010"
                stroke={colors.gold}
                strokeWidth="1.4"
              />
              <Path d="M10 6 L14 10 L10 14 L6 10 Z" fill={colors.goldBright} />
            </Svg>
            <Rule flip />
          </View>

          <Text style={styles.eyebrow}>CONFIRMAR ACCIÓN</Text>
          <Text style={styles.title}>¿Reiniciar contadores?</Text>
          <Text style={styles.body}>
            Vueltas, Stops, Misiones exitosas, Simpatía, Propiedades, Esbirros
            derrotados, Puntos de victoria, Ataque, Defensa y Movimiento
            volverán a 0; se apagarán los títulos de victoria y los cuadros de
            misión Two crowns, Dark night, New lands y Tortuga. El jugador y la
            propiedad elegida se conservan.
          </Text>

          <View style={styles.actions}>
            <Pressable
              onPress={onCancel}
              accessibilityRole="button"
              accessibilityLabel="Cancelar y mantener los contadores"
              testID="reset-cancel"
              style={({ pressed }) => [
                styles.button,
                styles.cancelButton,
                pressed && styles.buttonPressed,
              ]}
            >
              <Text style={styles.cancelText}>CANCELAR</Text>
            </Pressable>

            <Pressable
              onPress={onConfirm}
              accessibilityRole="button"
              accessibilityLabel="Confirmar y reiniciar los contadores a 0"
              testID="reset-confirm"
              style={({ pressed }) => [
                styles.button,
                styles.confirmButton,
                pressed && styles.buttonPressed,
              ]}
            >
              <LinearGradient
                colors={['#F2D489', '#CA9A4C', '#A57437']}
                locations={[0, 0.55, 1]}
                start={{ x: 0.5, y: 0 }}
                end={{ x: 0.5, y: 1 }}
                style={styles.confirmFill}
              >
                <Text style={styles.confirmText}>REINICIAR</Text>
              </LinearGradient>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(3, 5, 4, 0.8)',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  panel: {
    width: '100%',
    maxWidth: 340,
    borderRadius: 22,
    borderWidth: 1.5,
    borderColor: '#806437',
    overflow: 'hidden',
    paddingHorizontal: 22,
    paddingTop: 20,
    paddingBottom: 22,
    shadowColor: '#000000',
    shadowOpacity: 0.65,
    shadowRadius: 24,
    shadowOffset: { width: 0, height: 12 },
    elevation: 20,
  },
  cornerTopLeft: {
    position: 'absolute',
    top: 8,
    left: 8,
    width: 16,
    height: 16,
    borderTopWidth: 1.5,
    borderLeftWidth: 1.5,
    borderColor: 'rgba(231, 191, 106, 0.55)',
    borderTopLeftRadius: 6,
  },
  cornerBottomRight: {
    position: 'absolute',
    right: 8,
    bottom: 8,
    width: 16,
    height: 16,
    borderBottomWidth: 1.5,
    borderRightWidth: 1.5,
    borderColor: 'rgba(231, 191, 106, 0.55)',
    borderBottomRightRadius: 6,
  },
  ornamentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 12,
  },
  rule: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    width: 52,
  },
  ruleFlip: {
    transform: [{ scaleX: -1 }],
  },
  ruleLine: {
    flex: 1,
    height: 1,
    backgroundColor: 'rgba(201, 157, 84, 0.55)',
  },
  eyebrow: {
    fontFamily: fonts.label,
    fontSize: 9,
    letterSpacing: 2.4,
    color: colors.gold,
    textAlign: 'center',
    marginBottom: 6,
  },
  title: {
    fontFamily: fonts.display,
    fontSize: 31,
    lineHeight: 34,
    color: '#F4E2BB',
    textAlign: 'center',
    textShadowColor: 'rgba(0, 0, 0, 0.8)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 2,
    marginBottom: 8,
  },
  body: {
    fontFamily: fonts.body,
    fontSize: 12.5,
    lineHeight: 20,
    color: colors.inkSoft,
    textAlign: 'center',
    marginBottom: 20,
  },
  actions: {
    flexDirection: 'row',
    gap: 10,
  },
  button: {
    flex: 1,
    height: 46,
    borderRadius: 13,
    overflow: 'hidden',
  },
  buttonPressed: {
    opacity: 0.86,
    transform: [{ scale: 0.98 }],
  },
  cancelButton: {
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#66553A',
    backgroundColor: 'rgba(255, 255, 255, 0.035)',
  },
  cancelText: {
    fontFamily: fonts.label,
    fontSize: 11.5,
    letterSpacing: 1.7,
    color: colors.inkSoft,
  },
  confirmButton: {
    borderWidth: 1,
    borderColor: '#F7E3AE',
  },
  confirmFill: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  confirmText: {
    fontFamily: fonts.label,
    fontSize: 11.5,
    letterSpacing: 1.7,
    color: '#2A1A08',
  },
});
