import { StyleSheet, Text, View, Pressable } from 'react-native';
import { theme } from '../theme';
import { formatTime } from '../utils/format';
import type { StreetSound } from '../data/sounds';

interface Props {
  sound: StreetSound;
  progress: number; // 0..1
  onTogglePlay: (id: string) => void;
  onStop: () => void;
}

export function NowPlayingBar({ sound, progress, onTogglePlay, onStop }: Props) {
  const elapsed = Math.min(sound.durationSec, progress * sound.durationSec);
  const progressPct: `${number}%` = `${Math.round(Math.min(1, Math.max(0, progress)) * 100)}%`;

  return (
    <View style={styles.wrapper} accessibilityLabel="Now playing">
      <View style={styles.progressTrack}>
        <View style={[styles.progressFill, { width: progressPct }]} />
      </View>
      <View style={styles.row}>
        <Text style={styles.emoji}>{sound.emoji}</Text>
        <View style={styles.info}>
          <Text style={styles.nowPlaying}>NOW PLAYING</Text>
          <Text style={styles.title} numberOfLines={1}>
            {sound.title}
          </Text>
        </View>
        <Text style={styles.time}>
          {formatTime(elapsed)} / {formatTime(sound.durationSec)}
        </Text>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Pause"
          onPress={() => onTogglePlay(sound.id)}
          style={styles.control}
        >
          <Text style={styles.controlIcon}>❚❚</Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Stop"
          onPress={onStop}
          style={styles.control}
        >
          <Text style={styles.controlIcon}>■</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: theme.colors.surfaceAlt,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
  },
  progressTrack: {
    height: 3,
    backgroundColor: theme.colors.background,
  },
  progressFill: {
    height: '100%',
    backgroundColor: theme.colors.accent,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing(3),
    paddingHorizontal: theme.spacing(5),
    paddingVertical: theme.spacing(3),
  },
  emoji: {
    fontSize: 26,
  },
  info: {
    flex: 1,
    minWidth: 0,
  },
  nowPlaying: {
    color: theme.colors.accent,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1,
  },
  title: {
    color: theme.colors.text,
    fontSize: 15,
    fontWeight: '700',
  },
  time: {
    color: theme.colors.textMuted,
    fontSize: 12,
    fontVariant: ['tabular-nums'],
  },
  control: {
    width: 40,
    height: 40,
    borderRadius: theme.radius.pill,
    backgroundColor: theme.colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  controlIcon: {
    color: theme.colors.text,
    fontSize: 14,
    fontWeight: '900',
  },
});
