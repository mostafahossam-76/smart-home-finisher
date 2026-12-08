import React, { useState } from 'react';
import {
  ActivityIndicator,
  Image,
  Linking,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import { searchYouTubeVideos, VideoResult } from '@/services/youtube';

type Props = {
  taskTitle: string;
};

// The "watch a DIY video" row on a finishing task.
// Closed it shows one button. Open it searches YouTube for the task title and
// lists the top results. Any problem is shown as a message instead of a crash.
export default function TaskVideoSearch({ taskTitle }: Props) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [videos, setVideos] = useState<VideoResult[]>([]);

  const runSearch = async () => {
    setLoading(true);
    setError(null);

    try {
      const results = await searchYouTubeVideos(taskTitle);
      setVideos(results);

      if (results.length === 0) {
        setError('No videos found for this task.');
      }
    } catch (problem) {
      setError(
        problem instanceof Error ? problem.message : 'The video search failed.'
      );
    } finally {
      setLoading(false);
    }
  };

  const toggle = () => {
    const next = !open;
    setOpen(next);

    if (next) {
      runSearch();
    }
  };

  const openVideo = (videoId: string) => {
    Linking.openURL(`https://www.youtube.com/watch?v=${videoId}`);
  };

  return (
    <View style={styles.block}>
      <TouchableOpacity
        onPress={toggle}
        accessibilityRole="button"
        accessibilityLabel={`Watch a DIY video for ${taskTitle}`}
      >
        <Text style={styles.toggleText}>
          {open ? 'Hide videos' : '▶ Watch a DIY video'}
        </Text>
      </TouchableOpacity>

      {open && loading ? (
        <ActivityIndicator color="#286747" style={styles.loading} />
      ) : null}

      {open && error ? <Text style={styles.error}>{error}</Text> : null}

      {open && !loading
        ? videos.map(video => (
            <TouchableOpacity
              key={video.videoId}
              style={styles.video}
              onPress={() => openVideo(video.videoId)}
              accessibilityRole="link"
              accessibilityLabel={`Open ${video.title} on YouTube`}
            >
              {video.thumbnail ? (
                <Image source={{ uri: video.thumbnail }} style={styles.thumb} />
              ) : null}

              <View style={styles.videoInfo}>
                <Text style={styles.videoTitle} numberOfLines={2}>
                  {video.title}
                </Text>
                <Text style={styles.channel} numberOfLines={1}>
                  {video.channel}
                </Text>
              </View>
            </TouchableOpacity>
          ))
        : null}
    </View>
  );
}

const styles = StyleSheet.create({
  block: {
    marginTop: 8,
  },
  toggleText: {
    color: '#286747',
    fontSize: 12,
    fontWeight: '800',
  },
  loading: {
    marginTop: 8,
    alignSelf: 'flex-start',
  },
  error: {
    color: '#B24747',
    fontSize: 12,
    marginTop: 6,
  },
  video: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
    gap: 9,
  },
  thumb: {
    width: 72,
    height: 54,
    borderRadius: 8,
    backgroundColor: '#EEF1EC',
  },
  videoInfo: {
    flex: 1,
  },
  videoTitle: {
    color: '#263C30',
    fontSize: 12,
    fontWeight: '700',
  },
  channel: {
    color: '#89958A',
    fontSize: 11,
    marginTop: 2,
  },
});
