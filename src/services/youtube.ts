// The YouTube Data API v3 search call.
// The key is read from EXPO_PUBLIC_YOUTUBE_API_KEY. Expo loads variables that
// start with EXPO_PUBLIC_ from the .env file when it builds the app, so the key
// is never written in the code or committed to the repository.

export type VideoResult = {
  videoId: string;
  title: string;
  channel: string;
  thumbnail: string;
};

// A readable error for the screens to show.
export class YouTubeError extends Error {}

type YouTubeSearchResponse = {
  items?: {
    id?: { videoId?: string };
    snippet?: {
      title?: string;
      channelTitle?: string;
      thumbnails?: {
        medium?: { url?: string };
        default?: { url?: string };
      };
    };
  }[];
  error?: { message?: string };
};

const SEARCH_URL = 'https://www.googleapis.com/youtube/v3/search';

// Searches YouTube for a task title and returns the top results.
export async function searchYouTubeVideos(
  query: string,
  maxResults = 2
): Promise<VideoResult[]> {
  const apiKey = process.env.EXPO_PUBLIC_YOUTUBE_API_KEY;

  if (!apiKey) {
    throw new YouTubeError(
      'No YouTube API key found. Add EXPO_PUBLIC_YOUTUBE_API_KEY to your .env file, then restart the app.'
    );
  }

  const url =
    `${SEARCH_URL}?part=snippet&type=video&maxResults=${maxResults}` +
    `&q=${encodeURIComponent(query)}&key=${encodeURIComponent(apiKey)}`;

  let response: Response;

  try {
    response = await fetch(url);
  } catch {
    throw new YouTubeError(
      'Could not reach YouTube. Check your internet connection and try again.'
    );
  }

  if (!response.ok) {
    const problem = (await response.json().catch(() => null)) as
      | YouTubeSearchResponse
      | null;

    throw new YouTubeError(
      problem?.error?.message
        ? `YouTube said: ${problem.error.message}`
        : `YouTube returned an error (${response.status}).`
    );
  }

  const data = (await response.json()) as YouTubeSearchResponse;
  const items = Array.isArray(data.items) ? data.items : [];

  return items
    .filter(item => item.id?.videoId)
    .map(item => ({
      videoId: item.id?.videoId ?? '',
      title: item.snippet?.title ?? 'Untitled video',
      channel: item.snippet?.channelTitle ?? '',
      thumbnail:
        item.snippet?.thumbnails?.medium?.url ??
        item.snippet?.thumbnails?.default?.url ??
        '',
    }));
}
