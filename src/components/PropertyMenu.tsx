import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg';

import { ACCENTS } from '../accents';
import {
  PROPERTIES,
  propertyMeta,
  type PropertyId,
} from '../properties';
import { fonts } from '../theme';
import { PropertyGlyph } from './PropertyGlyph';

interface PropertyMenuProps {
  visible: boolean;
  selectedId: PropertyId | null;
  onSelect: (id: PropertyId) => void;
  onClose: () => void;
}

function CloseIcon() {
  return (
    <Svg width={13} height={13} viewBox="0 0 16 16">
      <Path
        d="M3.2 3.2 L12.8 12.8 M12.8 3.2 L3.2 12.8"
        fill="none"
        stroke="#E9D7AE"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </Svg>
  );
}

function RowChevron({ color }: { color: string }) {
  return (
    <Svg width={7} height={12} viewBox="0 0 8 14">
      <Path
        d="M1.6 1.6 L6.4 7 L1.6 12.4"
        fill="none"
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

function Diamond({ color }: { color: string }) {
  return (
    <Svg width={6} height={6} viewBox="0 0 12 12">
      <Path d="M6 0.8 L11.2 6 L6 11.2 L0.8 6 Z" fill={color} />
    </Svg>
  );
}

/**
 * Menú desplegable del título «Propiedades»: muestra las diez propiedades y,
 * al tocar una, la selecciona y abre su pantalla de descripción.
 */
export function PropertyMenu({
  visible,
  selectedId,
  onSelect,
  onClose,
}: PropertyMenuProps) {
  const { width, height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const horizontalPadding = width < 360 ? 12 : 18;
  const panelMaxHeight = Math.max(
    280,
    height - insets.top - insets.bottom - 28,
  );
  const compactRows = width < 350 || height < 660;

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent
      onRequestClose={onClose}
    >
      <View
        style={[
          styles.overlay,
          {
            paddingHorizontal: horizontalPadding,
            paddingTop: Math.max(14, insets.top + 6),
            paddingBottom: Math.max(14, insets.bottom + 6),
          },
        ]}
      >
        <Pressable
          style={StyleSheet.absoluteFill}
          onPress={onClose}
          accessibilityRole="button"
          accessibilityLabel="Cerrar el menú de propiedades"
        />

        <View
          style={[styles.panel, { maxHeight: panelMaxHeight }]}
          accessibilityViewIsModal
          testID="property-menu"
        >
          <LinearGradient
            colors={['#1C251E', '#111712', '#0B0F0C']}
            locations={[0, 0.55, 1]}
            style={StyleSheet.absoluteFill}
          />
          <View pointerEvents="none" style={styles.cornerTopLeft} />
          <View pointerEvents="none" style={styles.cornerBottomRight} />

          <View style={styles.header}>
            <View style={styles.topBar}>
              <View style={styles.closeSpacer} />
              <View style={styles.eyebrowRow}>
                <Diamond color="#B8D59A" />
                <Text style={styles.eyebrow}>PROPIEDADES</Text>
                <Diamond color="#B8D59A" />
              </View>
              <Pressable
                onPress={onClose}
                accessibilityRole="button"
                accessibilityLabel="Cerrar el menú de propiedades"
                testID="property-menu-close"
                hitSlop={10}
                style={({ pressed }) => [
                  styles.closeButton,
                  pressed && styles.closeButtonPressed,
                ]}
              >
                <CloseIcon />
              </Pressable>
            </View>

            <Text style={styles.title} maxFontSizeMultiplier={1.1}>
              Elige una propiedad
            </Text>
            <Text style={styles.subtitle}>
              Toca un título para ver su descripción.
            </Text>
            <View style={styles.divider}>
              <View style={styles.dividerLine} />
              <Diamond color="#8A6B3C" />
              <View style={styles.dividerLine} />
            </View>
          </View>

          <ScrollView
            style={styles.list}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
            bounces={false}
            overScrollMode="never"
          >
            {PROPERTIES.map((property) => {
              const accent = ACCENTS[property.accentKey];
              const selected = property.id === selectedId;
              const meta = propertyMeta(property);
              const longName = property.name.length > 20;
              const mediumName = property.name.length > 15;

              return (
                <Pressable
                  key={property.id}
                  onPress={() => onSelect(property.id)}
                  accessibilityRole="button"
                  accessibilityLabel={`${property.name}. ${meta}. Ver descripción`}
                  accessibilityState={{ selected }}
                  aria-selected={selected}
                  testID={`property-option-${property.id}`}
                  style={({ pressed }) => [
                    styles.row,
                    compactRows && styles.rowCompact,
                    selected && {
                      backgroundColor: accent.crestTop,
                      borderColor: accent.titleSoft,
                    },
                    pressed && styles.rowPressed,
                  ]}
                >
                  <View
                    style={[
                      styles.medallion,
                      compactRows && styles.medallionCompact,
                      {
                        backgroundColor: accent.bannerTop,
                        borderColor: accent.border,
                      },
                    ]}
                  >
                    <PropertyGlyph
                      name={property.glyph}
                      size={compactRows ? 17 : 19}
                      color={accent.title}
                    />
                  </View>

                  <View style={styles.rowText}>
                    <Text
                      style={[
                        styles.rowName,
                        {
                          color: selected ? accent.title : '#F1E6CF',
                          fontSize: longName ? 10.7 : mediumName ? 11.5 : 12.4,
                          letterSpacing: longName ? 0.55 : mediumName ? 0.8 : 1,
                        },
                      ]}
                      numberOfLines={1}
                      maxFontSizeMultiplier={1.1}
                    >
                      {property.name}
                    </Text>
                    <Text
                      style={[
                        styles.rowMeta,
                        selected && { color: accent.titleSoft },
                      ]}
                      numberOfLines={1}
                      maxFontSizeMultiplier={1.1}
                    >
                      {meta}
                    </Text>
                  </View>

                  {selected ? (
                    <View
                      style={[
                        styles.selectedMark,
                        { backgroundColor: accent.title },
                      ]}
                    />
                  ) : (
                    <RowChevron color="#9C907B" />
                  )}
                </Pressable>
              );
            })}
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(3, 5, 4, 0.82)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  panel: {
    width: '100%',
    maxWidth: 402,
    borderRadius: 24,
    borderWidth: 1.5,
    borderColor: '#806437',
    overflow: 'hidden',
    backgroundColor: '#0B0F0C',
    shadowColor: '#000000',
    shadowOpacity: 0.7,
    shadowRadius: 26,
    shadowOffset: { width: 0, height: 14 },
    elevation: 24,
  },
  cornerTopLeft: {
    position: 'absolute',
    top: 8,
    left: 8,
    width: 16,
    height: 16,
    borderTopWidth: 1.5,
    borderLeftWidth: 1.5,
    borderColor: 'rgba(231, 191, 106, 0.5)',
    borderTopLeftRadius: 6,
    zIndex: 2,
  },
  cornerBottomRight: {
    position: 'absolute',
    right: 8,
    bottom: 8,
    width: 16,
    height: 16,
    borderBottomWidth: 1.5,
    borderRightWidth: 1.5,
    borderColor: 'rgba(231, 191, 106, 0.5)',
    borderBottomRightRadius: 6,
    zIndex: 2,
  },
  header: {
    paddingHorizontal: 18,
    paddingTop: 12,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 32,
  },
  closeSpacer: {
    width: 32,
    height: 32,
  },
  eyebrowRow: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  eyebrow: {
    fontFamily: fonts.label,
    fontSize: 9,
    letterSpacing: 2.6,
    color: '#C6DDA9',
  },
  closeButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#66553A',
    backgroundColor: 'rgba(255, 255, 255, 0.04)',
  },
  closeButtonPressed: {
    opacity: 0.7,
    transform: [{ scale: 0.94 }],
  },
  title: {
    fontFamily: fonts.display,
    fontSize: 31,
    lineHeight: 33,
    color: '#F4E2BB',
    textAlign: 'center',
    textShadowColor: 'rgba(0, 0, 0, 0.8)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 2,
    marginTop: 4,
  },
  subtitle: {
    fontFamily: fonts.body,
    fontSize: 11.5,
    lineHeight: 17,
    color: '#B3A891',
    textAlign: 'center',
    marginTop: 3,
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 11,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: 'rgba(167, 123, 61, 0.36)',
  },
  list: {
    flexShrink: 1,
  },
  listContent: {
    paddingHorizontal: 12,
    paddingTop: 10,
    paddingBottom: 12,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    minHeight: 52,
    paddingVertical: 7,
    paddingHorizontal: 9,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
    backgroundColor: 'rgba(255, 255, 255, 0.028)',
    marginBottom: 6,
  },
  rowCompact: {
    minHeight: 46,
    paddingVertical: 5,
    marginBottom: 5,
  },
  rowPressed: {
    opacity: 0.82,
    transform: [{ scale: 0.992 }],
  },
  medallion: {
    width: 34,
    height: 34,
    borderRadius: 17,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  medallionCompact: {
    width: 30,
    height: 30,
    borderRadius: 15,
  },
  rowText: {
    flex: 1,
    minWidth: 0,
  },
  rowName: {
    fontFamily: fonts.label,
    lineHeight: 16,
  },
  rowMeta: {
    fontFamily: fonts.body,
    fontSize: 8.6,
    letterSpacing: 1.05,
    lineHeight: 12,
    color: '#A2977F',
    textTransform: 'uppercase',
    marginTop: 1.5,
  },
  selectedMark: {
    width: 8,
    height: 8,
    borderRadius: 2,
    marginRight: 4,
    transform: [{ rotate: '45deg' }],
  },
});
