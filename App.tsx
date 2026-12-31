import { Cinzel_500Medium } from '@expo-google-fonts/cinzel/500Medium';
import { Cinzel_600SemiBold } from '@expo-google-fonts/cinzel/600SemiBold';
import { Cinzel_700Bold } from '@expo-google-fonts/cinzel/700Bold';
import { CinzelDecorative_700Bold } from '@expo-google-fonts/cinzel-decorative/700Bold';
import { GrenzeGotisch_800ExtraBold } from '@expo-google-fonts/grenze-gotisch/800ExtraBold';
import { useFonts } from 'expo-font';
import * as Haptics from 'expo-haptics';
import { StatusBar } from 'expo-status-bar';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  BackHandler,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import {
  SafeAreaProvider,
  SafeAreaView,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg';

import { CounterCard } from './src/components/CounterCard';
import { MedievalBackdrop } from './src/components/MedievalBackdrop';
import { PropertyMenu } from './src/components/PropertyMenu';
import { PropertyScreen } from './src/components/PropertyScreen';
import { ResetDialog } from './src/components/ResetDialog';
import { Torch } from './src/components/Torch';
import {
  clampCounter,
  COUNTERS,
  INITIAL_COUNTERS,
  MAX_COUNTER,
  MIN_COUNTER,
} from './src/counters';
import { getProperty, type PropertyId } from './src/properties';
import {
  loadCounters,
  loadSelectedProperty,
  saveCounters,
  saveSelectedProperty,
} from './src/storage';
import { colors, fonts } from './src/theme';
import type { CardSize, CounterKey, CounterValues } from './src/types';

function Diamond({ size, color }: { size: number; color: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 12 12">
      <Path d="M6 0.8 L11.2 6 L6 11.2 L0.8 6 Z" fill={color} />
    </Svg>
  );
}

function ResetIcon({ size = 12, color = colors.gold }: { size?: number; color?: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 16 16">
      <Path
        d="M13.2 6.4A5.6 5.6 0 1 0 13.5 9.8"
        fill="none"
        stroke={color}
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <Path
        d="M13.8 2.7V6.7H9.8"
        fill="none"
        stroke={color}
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

/**
 * En web, el Modal devuelve el foco al botón que lo abrió al cerrarse. Si la
 * ficha nueva es más alta que la pantalla, el navegador desplaza la ficha
 * hasta ese botón (al fondo) y se pierde el principio de la descripción.
 * Quitamos el foco antes de abrir el menú para que eso no ocurra.
 */
function blurActiveElementOnWeb() {
  if (Platform.OS !== 'web') return;
  const doc = (
    globalThis as {
      document?: { activeElement?: { blur?: () => void } | null };
    }
  ).document;
  doc?.activeElement?.blur?.();
}

function playHaptic(kind: 'tick' | 'edge' | 'reset') {
  if (Platform.OS === 'web') return;
  if (kind === 'reset') {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning).catch(
      () => undefined,
    );
  } else if (kind === 'edge') {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium).catch(() => undefined);
  } else {
    Haptics.selectionAsync().catch(() => undefined);
  }
}

function LoadingScreen() {
  return (
    <View style={styles.loading}>
      <StatusBar style="light" />
      <MedievalBackdrop />
      <View style={styles.loadingCenter}>
        <ActivityIndicator size="small" color={colors.gold} />
        <Text style={styles.loadingText}>ABRIENDO LA MAZMORRA</Text>
      </View>
    </View>
  );
}

function DungeonDealsApp() {
  const [hydrated, setHydrated] = useState(false);
  const [values, setValues] = useState<CounterValues>({ ...INITIAL_COUNTERS });
  const [selectedId, setSelectedId] = useState<PropertyId | null>(null);
  const [screen, setScreen] = useState<'home' | 'property'>('home');
  const [menuVisible, setMenuVisible] = useState(false);
  const [resetVisible, setResetVisible] = useState(false);
  const valuesRef = useRef<CounterValues>({ ...INITIAL_COUNTERS });
  const { width, height } = useWindowDimensions();
  const insets = useSafeAreaInsets();

  // Tamaño de las barras según el alto realmente disponible (descontando las
  // zonas seguras del teléfono) para que las cuatro quepan sin apretarse.
  const usableHeight = height - insets.top - insets.bottom;
  const size: CardSize =
    usableHeight < 700 || width < 340
      ? 'tiny'
      : usableHeight < 820 || width < 372
        ? 'compact'
        : 'regular';
  const compact = size !== 'regular';
  const tiny = size === 'tiny';

  // Carga inicial de contadores y propiedad seleccionada.
  useEffect(() => {
    let cancelled = false;
    Promise.all([loadCounters(), loadSelectedProperty()]).then(
      ([storedCounters, storedProperty]) => {
        if (cancelled) return;
        valuesRef.current = storedCounters;
        setValues(storedCounters);
        setSelectedId(storedProperty);
        setHydrated(true);
      },
    );
    return () => {
      cancelled = true;
    };
  }, []);

  // Guardado automático tras hidratar.
  useEffect(() => {
    if (!hydrated) return;
    void saveCounters(values);
  }, [values, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    void saveSelectedProperty(selectedId);
  }, [selectedId, hydrated]);

  // Botón físico «atrás» de Android: desde la descripción vuelve a los contadores.
  useEffect(() => {
    if (Platform.OS !== 'android' || screen !== 'property') return;
    const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
      setMenuVisible(false);
      setScreen('home');
      return true;
    });
    return () => subscription.remove();
  }, [screen]);

  const handleChange = useCallback((key: CounterKey, requestedValue: number) => {
    const previous = valuesRef.current[key];
    const next = clampCounter(requestedValue);
    if (next === previous) return;

    const updated = { ...valuesRef.current, [key]: next };
    valuesRef.current = updated;
    setValues(updated);
    playHaptic(next === MIN_COUNTER || next === MAX_COUNTER ? 'edge' : 'tick');
  }, []);

  const openReset = useCallback(() => {
    playHaptic('tick');
    setResetVisible(true);
  }, []);

  const closeReset = useCallback(() => {
    setResetVisible(false);
  }, []);

  const confirmReset = useCallback(() => {
    const reset: CounterValues = { ...INITIAL_COUNTERS };
    valuesRef.current = reset;
    setValues(reset);
    setResetVisible(false);
    playHaptic('reset');
  }, []);

  const openMenu = useCallback(() => {
    blurActiveElementOnWeb();
    playHaptic('tick');
    setMenuVisible(true);
  }, []);

  const closeMenu = useCallback(() => {
    setMenuVisible(false);
  }, []);

  const handleSelectProperty = useCallback((id: PropertyId) => {
    setSelectedId(id);
    setMenuVisible(false);
    setScreen('property');
    playHaptic('tick');
  }, []);

  const goHome = useCallback(() => {
    setMenuVisible(false);
    setScreen('home');
    playHaptic('tick');
  }, []);

  const selectedProperty = getProperty(selectedId);
  const showingProperty = screen === 'property' && selectedProperty !== null;

  if (!hydrated) {
    return <LoadingScreen />;
  }

  return (
    <View style={styles.root}>
      <StatusBar style="light" />

      {showingProperty && selectedProperty ? (
        <PropertyScreen
          property={selectedProperty}
          onBack={goHome}
          onChangeProperty={openMenu}
        />
      ) : (
        <>
          <MedievalBackdrop />

          <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
            <ScrollView
              style={styles.scroll}
              contentContainerStyle={styles.scrollContent}
              showsVerticalScrollIndicator={false}
              bounces={false}
              overScrollMode="never"
            >
              <View
                style={[
                  styles.page,
                  compact && styles.pageCompact,
                  tiny && styles.pageTiny,
                ]}
              >
                <View style={styles.header}>
                  <View style={styles.titleRow}>
                    <Torch idPrefix="torch-left" size={size} />
                    <View
                      style={styles.titleBlock}
                      accessibilityRole="header"
                      accessibilityLabel="Dungeon Deals"
                    >
                      <Text
                        style={[
                          styles.titleTop,
                          compact && styles.titleTopCompact,
                          tiny && styles.titleTopTiny,
                        ]}
                        maxFontSizeMultiplier={1.15}
                        numberOfLines={1}
                      >
                        DUNGEON
                      </Text>
                      <Text
                        style={[
                          styles.titleBottom,
                          compact && styles.titleBottomCompact,
                          tiny && styles.titleBottomTiny,
                        ]}
                        maxFontSizeMultiplier={1.15}
                        numberOfLines={1}
                      >
                        DEALS
                      </Text>
                    </View>
                    <Torch idPrefix="torch-right" size={size} />
                  </View>

                  <View
                    style={[
                      styles.subtitleRow,
                      compact && styles.subtitleRowCompact,
                      tiny && styles.subtitleRowTiny,
                    ]}
                  >
                    <View style={styles.subtitleRule} />
                    <Diamond size={compact ? 5 : 6} color={colors.goldDeep} />
                    <Text
                      style={[
                        styles.subtitle,
                        compact && styles.subtitleCompact,
                        tiny && styles.subtitleTiny,
                      ]}
                      numberOfLines={1}
                      maxFontSizeMultiplier={1.2}
                    >
                      EL CONTADOR DE LA MAZMORRA
                    </Text>
                    <Diamond size={compact ? 5 : 6} color={colors.goldDeep} />
                    <View style={styles.subtitleRule} />
                  </View>
                </View>

                <View
                  style={[
                    styles.counters,
                    compact && styles.countersCompact,
                    tiny && styles.countersTiny,
                  ]}
                >
                  {COUNTERS.map((config) => {
                    const isProperties = config.key === 'propiedades';
                    return (
                      <CounterCard
                        key={config.key}
                        config={config}
                        value={values[config.key]}
                        onChange={(next) => handleChange(config.key, next)}
                        size={size}
                        title={
                          isProperties && selectedProperty
                            ? selectedProperty.name
                            : undefined
                        }
                        onTitlePress={isProperties ? openMenu : undefined}
                        titleOpen={isProperties && menuVisible}
                        titleAccessibilityLabel={
                          isProperties
                            ? selectedProperty
                              ? `Propiedad ${selectedProperty.name}. Abrir lista de propiedades`
                              : 'Abrir lista de propiedades'
                            : undefined
                        }
                      />
                    );
                  })}
                </View>

                <View
                  style={[
                    styles.footer,
                    compact && styles.footerCompact,
                    tiny && styles.footerTiny,
                  ]}
                >
                  <View style={styles.footerStatus}>
                    <View style={styles.savedDot} />
                    <Text
                      style={[
                        styles.footerText,
                        compact && styles.footerTextCompact,
                        tiny && styles.footerTextTiny,
                      ]}
                      numberOfLines={1}
                    >
                      GUARDADO EN TU DISPOSITIVO
                    </Text>
                  </View>
                  <View style={styles.footerDivider} />
                  <Pressable
                    onPress={openReset}
                    accessibilityRole="button"
                    accessibilityLabel="Reiniciar los cuatro contadores a 1"
                    testID="open-reset"
                    hitSlop={10}
                    style={({ pressed }) => [
                      styles.resetButton,
                      tiny && styles.resetButtonTiny,
                      pressed && styles.resetPressed,
                    ]}
                  >
                    <ResetIcon size={tiny ? 11 : 12} />
                    <Text
                      style={[
                        styles.resetText,
                        compact && styles.footerTextCompact,
                        tiny && styles.footerTextTiny,
                      ]}
                    >
                      REINICIAR
                    </Text>
                  </Pressable>
                </View>
              </View>
            </ScrollView>
          </SafeAreaView>
        </>
      )}

      <PropertyMenu
        visible={menuVisible}
        selectedId={selectedId}
        onSelect={handleSelectProperty}
        onClose={closeMenu}
      />

      <ResetDialog
        visible={resetVisible}
        onCancel={closeReset}
        onConfirm={confirmReset}
      />
    </View>
  );
}

export default function App() {
  const [fontsLoaded, fontError] = useFonts({
    Cinzel_500Medium,
    Cinzel_600SemiBold,
    Cinzel_700Bold,
    CinzelDecorative_700Bold,
    GrenzeGotisch_800ExtraBold,
  });

  if (!fontsLoaded && !fontError) {
    return (
      <View style={styles.fontLoading}>
        <StatusBar style="light" />
        <ActivityIndicator size="small" color={colors.gold} />
      </View>
    );
  }

  return (
    <SafeAreaProvider>
      <DungeonDealsApp />
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.background,
  },
  safe: {
    flex: 1,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    alignItems: 'center',
  },
  page: {
    flexGrow: 1,
    width: '100%',
    maxWidth: 460,
    paddingHorizontal: 18,
    paddingTop: 4,
    paddingBottom: 3,
    justifyContent: 'space-between',
  },
  pageCompact: {
    paddingHorizontal: 16,
    paddingTop: 2,
    paddingBottom: 2,
  },
  pageTiny: {
    paddingHorizontal: 14,
    paddingTop: 2,
    paddingBottom: 2,
  },
  header: {
    alignItems: 'center',
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 1,
  },
  titleBlock: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 2,
  },
  titleTop: {
    fontFamily: fonts.display,
    fontSize: 52,
    lineHeight: 53,
    letterSpacing: 1.2,
    color: '#F3E6C9',
    textAlign: 'center',
    textShadowColor: 'rgba(0, 0, 0, 0.9)',
    textShadowOffset: { width: 0, height: 3 },
    textShadowRadius: 2,
    marginBottom: -7,
  },
  titleTopCompact: {
    fontSize: 42,
    lineHeight: 43,
    letterSpacing: 1,
    marginBottom: -6,
  },
  titleTopTiny: {
    fontSize: 36,
    lineHeight: 37,
    letterSpacing: 0.9,
    marginBottom: -5,
  },
  titleBottom: {
    fontFamily: fonts.display,
    fontSize: 62,
    lineHeight: 61,
    letterSpacing: 2.2,
    color: '#EDBF66',
    textAlign: 'center',
    textShadowColor: 'rgba(0, 0, 0, 0.9)',
    textShadowOffset: { width: 0, height: 3 },
    textShadowRadius: 2,
    paddingHorizontal: 4,
  },
  titleBottomCompact: {
    fontSize: 50,
    lineHeight: 49,
    letterSpacing: 1.8,
  },
  titleBottomTiny: {
    fontSize: 43,
    lineHeight: 42,
    letterSpacing: 1.6,
    paddingHorizontal: 2,
  },
  subtitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
    marginTop: 5,
    paddingHorizontal: 2,
    alignSelf: 'stretch',
  },
  subtitleRowCompact: {
    gap: 6,
    marginTop: 4,
  },
  subtitleRowTiny: {
    gap: 5,
    marginTop: 3,
  },
  subtitleRule: {
    flex: 1,
    height: 1,
    maxWidth: 58,
    backgroundColor: 'rgba(176, 143, 86, 0.42)',
  },
  subtitle: {
    fontFamily: fonts.labelSoft,
    fontSize: 9.5,
    letterSpacing: 2,
    color: '#BFA97E',
    textAlign: 'center',
    textShadowColor: 'rgba(0, 0, 0, 0.7)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 1,
  },
  subtitleCompact: {
    fontSize: 8.5,
    letterSpacing: 1.6,
  },
  subtitleTiny: {
    fontSize: 7.5,
    letterSpacing: 1.4,
  },
  counters: {
    width: '100%',
    gap: 10,
    marginVertical: 6,
  },
  countersCompact: {
    gap: 8,
    marginVertical: 5,
  },
  countersTiny: {
    gap: 7,
    marginVertical: 4,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 11,
    paddingTop: 2,
    paddingBottom: 1,
    minHeight: 22,
  },
  footerCompact: {
    gap: 9,
    paddingTop: 1,
    paddingBottom: 0,
    minHeight: 20,
  },
  footerTiny: {
    gap: 8,
    paddingTop: 0,
    paddingBottom: 0,
    minHeight: 18,
  },
  footerStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  savedDot: {
    width: 5,
    height: 5,
    borderRadius: 3,
    backgroundColor: '#7CB072',
    shadowColor: '#7CB072',
    shadowOpacity: 0.7,
    shadowRadius: 3,
    shadowOffset: { width: 0, height: 0 },
  },
  footerText: {
    fontFamily: fonts.labelSoft,
    fontSize: 8.5,
    letterSpacing: 1.35,
    color: '#9C927D',
    textTransform: 'uppercase',
  },
  footerTextCompact: {
    fontSize: 8,
    letterSpacing: 1.05,
  },
  footerTextTiny: {
    fontSize: 7.2,
    letterSpacing: 0.85,
  },
  footerDivider: {
    width: 1,
    height: 11,
    backgroundColor: 'rgba(152, 130, 90, 0.45)',
  },
  resetButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingVertical: 4,
  },
  resetButtonTiny: {
    gap: 4,
    paddingVertical: 3,
  },
  resetPressed: {
    opacity: 0.65,
    transform: [{ scale: 0.97 }],
  },
  resetText: {
    fontFamily: fonts.label,
    fontSize: 8.5,
    letterSpacing: 1.35,
    color: colors.gold,
  },
  loading: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loadingCenter: {
    alignItems: 'center',
    gap: 12,
  },
  loadingText: {
    fontFamily: fonts.labelSoft,
    fontSize: 9,
    letterSpacing: 2.6,
    color: '#BFA97E',
  },
  fontLoading: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
