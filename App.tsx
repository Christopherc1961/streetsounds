import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  Platform,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';

import { theme } from './src/theme';
import { CATEGORIES, SOUNDS, type StreetSound } from './src/data/sounds';
import { CategoryFilter, type CategoryOption } from './src/components/CategoryFilter';
import { SoundCard } from './src/components/SoundCard';
import { NowPlayingBar } from './src/components/NowPlayingBar';

const FILTER_OPTIONS: readonly CategoryOption[] = ['All', ...CATEGORIES];
const TICK_MS = 250;

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryOption>('All');
  const [favorites, setFavorites] = useState<Set<string>>(new Set());
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const playingSound: StreetSound | undefined = useMemo(
    () => SOUNDS.find((s) => s.id === playingId),
    [playingId],
  );

  const visibleSounds = useMemo(() => {
    if (selectedCategory === 'All') return SOUNDS;
    return SOUNDS.filter((s) => s.category === selectedCategory);
  }, [selectedCategory]);

  useEffect(() => {
    if (!playingSound) {
      if (intervalRef.current) clearInterval(intervalRef.current);
      intervalRef.current = null;
      return;
    }

    const step = TICK_MS / 1000 / playingSound.durationSec;
    intervalRef.current = setInterval(() => {
      setProgress((prev) => {
        const next = prev + step;
        if (next >= 1) {
          // Loop the clip so the demo keeps a visible steady state.
          return 0;
        }
        return next;
      });
    }, TICK_MS);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      intervalRef.current = null;
    };
  }, [playingSound]);

  const handleTogglePlay = (id: string) => {
    setPlayingId((current) => {
      if (current === id) return null; // pause
      setProgress(0);
      return id;
    });
  };

  const handleStop = () => {
    setPlayingId(null);
    setProgress(0);
  };

  const handleToggleFavorite = (id: string) => {
    setFavorites((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="light" />
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <View>
            <Text style={styles.brand}>Street Sounds</Text>
            <Text style={styles.tagline}>Field recordings from city streets</Text>
          </View>
          <View style={styles.favBadge}>
            <Text style={styles.favBadgeIcon}>♥</Text>
            <Text style={styles.favBadgeCount} accessibilityLabel="Favorites count">
              {favorites.size}
            </Text>
          </View>
        </View>
      </View>

      <CategoryFilter
        options={FILTER_OPTIONS}
        selected={selectedCategory}
        onSelect={setSelectedCategory}
      />

      <ScrollView
        style={styles.list}
        contentContainerStyle={styles.listContent}
      >
        {visibleSounds.length === 0 ? (
          <Text style={styles.empty}>No sounds in this category yet.</Text>
        ) : (
          visibleSounds.map((item) => (
            <SoundCard
              key={item.id}
              sound={item}
              isPlaying={item.id === playingId}
              isFavorite={favorites.has(item.id)}
              progress={item.id === playingId ? progress : 0}
              onTogglePlay={handleTogglePlay}
              onToggleFavorite={handleToggleFavorite}
            />
          ))
        )}
      </ScrollView>

      {playingSound && (
        <NowPlayingBar
          sound={playingSound}
          progress={progress}
          onTogglePlay={handleTogglePlay}
          onStop={handleStop}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: theme.colors.background,
    ...(Platform.OS === 'web' ? { paddingTop: theme.spacing(3) } : null),
  },
  header: {
    paddingHorizontal: theme.spacing(5),
    paddingTop: theme.spacing(4),
    paddingBottom: theme.spacing(1),
  },
  headerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  brand: {
    color: theme.colors.text,
    fontSize: 28,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  tagline: {
    color: theme.colors.textMuted,
    fontSize: 14,
    marginTop: 2,
  },
  favBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing(1),
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.pill,
    paddingHorizontal: theme.spacing(3),
    paddingVertical: theme.spacing(2),
  },
  favBadgeIcon: {
    color: theme.colors.accent,
    fontSize: 16,
  },
  favBadgeCount: {
    color: theme.colors.text,
    fontSize: 15,
    fontWeight: '700',
    fontVariant: ['tabular-nums'],
  },
  list: {
    flex: 1,
  },
  listContent: {
    paddingTop: theme.spacing(1),
    paddingBottom: theme.spacing(4),
  },
  empty: {
    color: theme.colors.textMuted,
    textAlign: 'center',
    marginTop: theme.spacing(10),
  },
});
