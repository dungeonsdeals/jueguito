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
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';

import { CountersScreen } from './src/components/CountersScreen';
import { GameplayScreen } from './src/components/GameplayScreen';
import { HubScreen } from './src/components/HubScreen';
import { MedievalBackdrop } from './src/components/MedievalBackdrop';
import { PlayerSelectScreen } from './src/components/PlayerSelectScreen';
import { PropertyMenu } from './src/components/PropertyMenu';
import { PropertyScreen } from './src/components/PropertyScreen';
import { ResetDialog } from './src/components/ResetDialog';
import { TarotScreen } from './src/components/TarotScreen';
import {
  clampCounter,
  getCounterRange,
  INITIAL_COUNTERS,
} from './src/counters';
import { getProperty, type PropertyId } from './src/properties';
import {
  loadCounters,
  loadPlayer,
  loadSelectedProperty,
  loadVictorySelection,
  saveCounters,
  savePlayer,
  saveSelectedProperty,
  saveVictorySelection,
} from './src/storage';
import type { TarotCategoryId } from './src/tarot';
import { colors, fonts } from './src/theme';
import type {
  CardSize,
  CounterKey,
  CounterValues,
  PlayerNumber,
} from './src/types';
import {
  getVictoryPoints,
  toggleVictoryChoice,
  type VictoryChoiceId,
  type VictorySelection,
  type VictoryTitleId,
} from './src/victory';

type Screen =
  | 'player'
  | 'hub'
  | 'counters'
  | 'property'
  | 'tarot'
  | 'gameplay';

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
  const [player, setPlayer] = useState<PlayerNumber>(1);
  const [selectedId, setSelectedId] = useState<PropertyId | null>(null);
  const [victorySelection, setVictorySelection] = useState<VictorySelection>({});
  // La app siempre abre primero en la selección de jugador.
  const [screen, setScreen] = useState<Screen>('player');
  const [tarotCategory, setTarotCategory] = useState<TarotCategoryId | null>(null);
  const [combatOpen, setCombatOpen] = useState(false);
  const [modifiersOpen, setModifiersOpen] = useState(false);
  const [menuVisible, setMenuVisible] = useState(false);
  const [resetVisible, setResetVisible] = useState(false);
  const valuesRef = useRef<CounterValues>({ ...INITIAL_COUNTERS });
  const victoryRef = useRef<VictorySelection>({});
  const { width, height } = useWindowDimensions();
  const insets = useSafeAreaInsets();

  // Tamaño de las barras según el alto realmente disponible (descontando las
  // zonas seguras del teléfono). Con seis barras principales se favorece un
  // tamaño compacto para que la pantalla de contadores no quede apretada.
  const usableHeight = height - insets.top - insets.bottom;
  const size: CardSize =
    usableHeight < 720 || width < 350
      ? 'tiny'
      : usableHeight < 880 || width < 392
        ? 'compact'
        : 'regular';

  // Carga inicial de contadores, jugador, propiedad y títulos de victoria.
  useEffect(() => {
    let cancelled = false;
    Promise.all([
      loadCounters(),
      loadSelectedProperty(),
      loadPlayer(),
      loadVictorySelection(),
    ]).then(([storedCounters, storedProperty, storedPlayer, storedVictory]) => {
      if (cancelled) return;
      const synced: CounterValues = {
        ...storedCounters,
        puntos_victoria: getVictoryPoints(storedVictory),
      };
      valuesRef.current = synced;
      victoryRef.current = storedVictory;
      setValues(synced);
      setVictorySelection(storedVictory);
      setSelectedId(storedProperty);
      setPlayer(storedPlayer);
      setHydrated(true);
    });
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

  useEffect(() => {
    if (!hydrated) return;
    void savePlayer(player);
  }, [player, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    void saveVictorySelection(victorySelection);
  }, [victorySelection, hydrated]);

  // Botón físico «atrás» de Android: cada pantalla vuelve a su origen.
  useEffect(() => {
    if (Platform.OS !== 'android' || screen === 'player') return;
    const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
      if (screen === 'property') {
        setMenuVisible(false);
        setScreen('counters');
        return true;
      }
      if (screen === 'counters') {
        setMenuVisible(false);
        setScreen('hub');
        return true;
      }
      if (screen === 'tarot') {
        if (tarotCategory !== null) setTarotCategory(null);
        else setScreen('hub');
        return true;
      }
      if (screen === 'gameplay') {
        if (combatOpen) setCombatOpen(false);
        else setScreen('hub');
        return true;
      }
      if (screen === 'hub') {
        setScreen('player');
        return true;
      }
      return false;
    });
    return () => subscription.remove();
  }, [screen, tarotCategory, combatOpen]);

  const handleChange = useCallback((key: CounterKey, requestedValue: number) => {
    const previous = valuesRef.current[key];
    const next = clampCounter(key, requestedValue);
    if (next === previous) return;

    const updated = { ...valuesRef.current, [key]: next };
    valuesRef.current = updated;
    setValues(updated);
    const range = getCounterRange(key);
    playHaptic(next === range.min || next === range.max ? 'edge' : 'tick');
  }, []);

  const handleToggleVictory = useCallback(
    (titleId: VictoryTitleId, choiceId: VictoryChoiceId) => {
      const current = victoryRef.current;
      const nextSelection = toggleVictoryChoice(current, titleId, choiceId);
      if (nextSelection === current) {
        playHaptic('edge');
        return;
      }
      const nextPoints = getVictoryPoints(nextSelection);
      if (nextPoints === getVictoryPoints(current)) {
        playHaptic('tick');
      } else {
        playHaptic(nextPoints >= 5 || nextPoints === 0 ? 'edge' : 'tick');
      }
      victoryRef.current = nextSelection;
      setVictorySelection(nextSelection);
      const updated: CounterValues = {
        ...valuesRef.current,
        puntos_victoria: nextPoints,
      };
      valuesRef.current = updated;
      setValues(updated);
    },
    [],
  );

  const handleChangePlayer = useCallback((next: PlayerNumber) => {
    setPlayer((current) => {
      if (current === next) return current;
      playHaptic('tick');
      return next;
    });
  }, []);

  const confirmPlayer = useCallback(() => {
    setMenuVisible(false);
    setScreen('hub');
    playHaptic('tick');
  }, []);

  const goPlayerSelect = useCallback(() => {
    setMenuVisible(false);
    setScreen('player');
    playHaptic('tick');
  }, []);

  const goHub = useCallback(() => {
    setMenuVisible(false);
    setScreen('hub');
    playHaptic('tick');
  }, []);

  const openCounters = useCallback(() => {
    setMenuVisible(false);
    setScreen('counters');
    playHaptic('tick');
  }, []);

  const openTarot = useCallback(() => {
    setTarotCategory(null);
    setScreen('tarot');
    playHaptic('tick');
  }, []);

  const selectTarotCategory = useCallback((id: TarotCategoryId) => {
    setTarotCategory(id);
    playHaptic('tick');
  }, []);

  const backToTarotCategories = useCallback(() => {
    setTarotCategory(null);
    playHaptic('tick');
  }, []);

  const openGameplay = useCallback(() => {
    setCombatOpen(false);
    setScreen('gameplay');
    playHaptic('tick');
  }, []);

  const openCombat = useCallback(() => {
    setCombatOpen(true);
    playHaptic('tick');
  }, []);

  const closeCombat = useCallback(() => {
    setCombatOpen(false);
    playHaptic('tick');
  }, []);

  const toggleModifiers = useCallback(() => {
    playHaptic('tick');
    setModifiersOpen((open) => !open);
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
    victoryRef.current = {};
    setValues(reset);
    setVictorySelection({});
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

  const goCountersFromProperty = useCallback(() => {
    setMenuVisible(false);
    setScreen('counters');
    playHaptic('tick');
  }, []);

  const selectedProperty = getProperty(selectedId);

  if (!hydrated) {
    return <LoadingScreen />;
  }

  return (
    <View style={styles.root}>
      <StatusBar style="light" />

      {screen === 'player' ? (
        <PlayerSelectScreen
          player={player}
          onChangePlayer={handleChangePlayer}
          onConfirm={confirmPlayer}
        />
      ) : screen === 'hub' ? (
        <HubScreen
          player={player}
          size={size}
          onOpenCounters={openCounters}
          onOpenTarot={openTarot}
          onOpenGameplay={openGameplay}
          onChangePlayer={goPlayerSelect}
        />
      ) : screen === 'property' && selectedProperty ? (
        <PropertyScreen
          property={selectedProperty}
          onBack={goCountersFromProperty}
          onChangeProperty={openMenu}
        />
      ) : screen === 'tarot' ? (
        <TarotScreen
          category={tarotCategory}
          onSelectCategory={selectTarotCategory}
          onBackToCategories={backToTarotCategories}
          onBackToHub={goHub}
        />
      ) : screen === 'gameplay' ? (
        <GameplayScreen
          combatOpen={combatOpen}
          onOpenCombat={openCombat}
          onCloseCombat={closeCombat}
          onBackToHub={goHub}
        />
      ) : (
        <CountersScreen
          player={player}
          values={values}
          size={size}
          selectedProperty={selectedProperty}
          propertyMenuOpen={menuVisible}
          modifiersOpen={modifiersOpen}
          victorySelection={victorySelection}
          onToggleModifiers={toggleModifiers}
          onChange={handleChange}
          onOpenPropertyMenu={openMenu}
          onPlayerChange={goPlayerSelect}
          onBack={goHub}
          onReset={openReset}
          onToggleVictory={handleToggleVictory}
        />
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
