import { StyleSheet, Text, View, Pressable } from 'react-native';
import { theme } from '../theme';
import { formatTime } from '../utils/format';
import type { StreetSound } from '../data/sounds';

interface Props {
  sound: StreetSound;
  isPlaying: boolean;
  isFavorite: boolean;
  progress: number; // 0..1, only meaningful while playing
  onTogglePlay: (id: string) => void;
  onToggleFavorite: (id: string) => void;
}

export function SoundCard({
  sound,
  isPlaying,
  isFavorite,
  progress,
  onTogglePlay,
  onToggleFavorite,
}: Props) {
  const progressPct: `${number}%` = `${Math.round(Math.min(1, Math.max(0, progress)) * 100)}%`;

  return (
    <View style={[styles.card, isPlaying && styles.cardActive]}>
      <View style={styles.emojiBadge}>
        <Text style={styles.emoji}>{sound.emoji}</Text>
      </View>

      <View style={styles.body}>
        <Text style={styles.title} numberOfLines={1}>
          {sound.title}
        </Text>
        <Text style={styles.location} numberOfLines={1}>
          {sound.location}
        </Text>

        <View style={styles.metaRow}>
          <View style={styles.tag}>
            <Text style={styles.tagText}>{sound.category}</Text>
          </View>
          <Text style={styles.duration}>{formatTime(sound.durationSec)}</Text>
        </View>

        {isPlaying && (
          <View style={styles.progressTrack} accessibilityRole="progressbar">
            <View style={[styles.progressFill, { width: progressPct }]} />
          </View>
        )}
      </View>

      <View style={styles.actions}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={
            isFavorite ? `Remove ${sound.title} from favorites` : `Add ${sound.title} to favorites`
          }
          onPress={() => onToggleFavorite(sound.id)}
          style={styles.iconButton}
        >
          <Text style={[styles.favIcon, isFavorite && styles.favIconActive]}>
            {isFavorite ? '♥' : '♡'}
          </Text>
        </Pressable>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel={isPlaying ? `Pause ${sound.title}` : `Play ${sound.title}`}
          onPress={() => onTogglePlay(sound.id)}
          style={[styles.playButton, isPlaying && styles.playButtonActive]}
        >
          <Text style={[styles.playIcon, isPlaying && styles.playIconActive]}>
            {isPlaying ? '❚❚' : '►'}
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing(3),
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    padding: theme.spacing(3),
    marginHorizontal: theme.spacing(5),
    marginVertical: theme.spacing(1.5),
  },
  cardActive: {
    borderColor: theme.colors.primary,
    backgroundColor: theme.colors.surfaceAlt,
  },
  emojiBadge: {
    width: 52,
    height: 52,
    borderRadius: theme.radius.sm,
    backgroundColor: theme.colors.surfaceAlt,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emoji: {
    fontSize: 26,
  },
  body: {
    flex: 1,
    minWidth: 0,
  },
  title: {
    color: theme.colors.text,
    fontSize: 16,
    fontWeight: '700',
  },
  location: {
    color: theme.colors.textMuted,
    fontSize: 13,
    marginTop: 2,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing(2),
    marginTop: theme.spacing(2),
  },
  tag: {
    paddingHorizontal: theme.spacing(2),
    paddingVertical: 2,
    borderRadius: theme.radius.pill,
    backgroundColor: theme.colors.background,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  tagText: {
    color: theme.colors.primary,
    fontSize: 11,
    fontWeight: '700',
  },
  duration: {
    color: theme.colors.textMuted,
    fontSize: 12,
    fontVariant: ['tabular-nums'],
  },
  progressTrack: {
    height: 4,
    borderRadius: 2,
    backgroundColor: theme.colors.background,
    marginTop: theme.spacing(2),
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 2,
    backgroundColor: theme.colors.primary,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing(1),
  },
  iconButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  favIcon: {
    fontSize: 22,
    color: theme.colors.textMuted,
  },
  favIconActive: {
    color: theme.colors.accent,
  },
  playButton: {
    width: 44,
    height: 44,
    borderRadius: theme.radius.pill,
    backgroundColor: theme.colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  playButtonActive: {
    backgroundColor: theme.colors.accent,
  },
  playIcon: {
    color: theme.colors.background,
    fontSize: 16,
    fontWeight: '900',
    marginLeft: 2,
  },
  playIconActive: {
    color: theme.colors.text,
    marginLeft: 0,
  },
});
