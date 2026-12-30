import { parseYouTubeVideoId, getYouTubeEmbedUrl, getYouTubeThumbnailUrl } from './youtube';

export type VideoSource = 'youtube' | 'instagram';
export type InstagramMediaType = 'reel' | 'p' | 'tv';

export interface ParsedVideoInfo {
  source: VideoSource | null;
  videoId: string | null;
  instagramType?: InstagramMediaType;
  canonicalUrl?: string;
  isValid: boolean;
  error?: string;
}

const INSTAGRAM_SHORTCODE_REGEX = /^[a-zA-Z0-9_-]{5,64}$/;

/**
 * Parses an Instagram Reel / Post / TV URL and extracts the shortcode and media type.
 * Supports:
 * - https://www.instagram.com/reel/<id>/
 * - https://www.instagram.com/reels/<id>/
 * - https://www.instagram.com/p/<id>/
 * - https://www.instagram.com/tv/<id>/
 * - https://www.instagram.com/<username>/reel/<id>/
 * - https://instagr.am/reel/<id>/
 */
export function parseInstagramUrl(input: string): ParsedVideoInfo {
  if (!input || typeof input !== 'string') {
    return { source: null, videoId: null, isValid: false, error: 'Input is required.' };
  }

  const trimmed = input.trim();
  const lower = trimmed.toLowerCase();

  if (!lower.includes('instagram.com') && !lower.includes('instagr.am')) {
    return { source: null, videoId: null, isValid: false, error: 'Not an Instagram URL.' };
  }

  try {
    const urlString =
      trimmed.startsWith('http://') || trimmed.startsWith('https://')
        ? trimmed
        : `https://${trimmed}`;

    const url = new URL(urlString);
    const host = url.hostname.toLowerCase();

    if (!host.endsWith('instagram.com') && !host.endsWith('instagr.am')) {
      return { source: null, videoId: null, isValid: false, error: 'Invalid Instagram domain.' };
    }

    const segments = url.pathname.split('/').filter(Boolean);

    for (let i = 0; i < segments.length - 1; i++) {
      const seg = segments[i].toLowerCase();
      if (seg === 'reel' || seg === 'reels' || seg === 'p' || seg === 'tv') {
        const candidate = segments[i + 1];
        if (candidate && INSTAGRAM_SHORTCODE_REGEX.test(candidate)) {
          const instagramType: InstagramMediaType =
            seg === 'p' ? 'p' : seg === 'tv' ? 'tv' : 'reel';
          return {
            source: 'instagram',
            videoId: candidate,
            instagramType,
            canonicalUrl: `https://www.instagram.com/${instagramType}/${candidate}/`,
            isValid: true,
          };
        }
      }
    }
  } catch {
    // Fallback regex below
  }

  const regexMatch = trimmed.match(
    /(?:instagram\.com|instagr\.am)\/(?:[a-zA-Z0-9_.]+\/)?(reel|reels|p|tv)\/([a-zA-Z0-9_-]{5,64})/i
  );

  if (regexMatch && regexMatch[1] && regexMatch[2]) {
    const rawType = regexMatch[1].toLowerCase();
    const instagramType: InstagramMediaType =
      rawType === 'p' ? 'p' : rawType === 'tv' ? 'tv' : 'reel';
    const shortcode = regexMatch[2];
    return {
      source: 'instagram',
      videoId: shortcode,
      instagramType,
      canonicalUrl: `https://www.instagram.com/${instagramType}/${shortcode}/`,
      isValid: true,
    };
  }

  return {
    source: null,
    videoId: null,
    isValid: false,
    error: 'Invalid Instagram Reel or Post URL.',
  };
}

/**
 * Parses either a YouTube URL/ID (including Shorts) or an Instagram Reel/Post URL.
 */
export function parseVideoSource(input: string): ParsedVideoInfo {
  if (!input || typeof input !== 'string' || !input.trim()) {
    return {
      source: null,
      videoId: null,
      isValid: false,
      error: 'Video URL is required.',
    };
  }

  const trimmed = input.trim();
  const lower = trimmed.toLowerCase();

  if (lower.includes('instagram.com') || lower.includes('instagr.am')) {
    return parseInstagramUrl(trimmed);
  }

  const yt = parseYouTubeVideoId(trimmed);
  if (yt.isValid && yt.videoId) {
    return {
      source: 'youtube',
      videoId: yt.videoId,
      canonicalUrl: `https://www.youtube.com/shorts/${yt.videoId}`,
      isValid: true,
    };
  }

  return {
    source: null,
    videoId: null,
    isValid: false,
    error: 'Please enter a valid YouTube (Shorts/Watch) or Instagram (Reel/Post) URL.',
  };
}

export function detectVideoSource(
  url?: string,
  explicitSource?: string
): VideoSource {
  if (explicitSource === 'instagram' || explicitSource === 'youtube') {
    return explicitSource;
  }
  if (url) {
    const lower = url.toLowerCase();
    if (lower.includes('instagram.com') || lower.includes('instagr.am')) {
      return 'instagram';
    }
  }
  return 'youtube';
}

export function getInstagramTypeFromUrl(url?: string): InstagramMediaType {
  if (!url) return 'reel';
  const parsed = parseInstagramUrl(url);
  return parsed.instagramType || 'reel';
}

export function getInstagramEmbedUrl(shortcode: string, sourceUrl?: string): string {
  const mediaType = getInstagramTypeFromUrl(sourceUrl);
  return `https://www.instagram.com/${mediaType}/${shortcode}/embed/`;
}

export function getInstagramWatchUrl(shortcode: string, sourceUrl?: string): string {
  const mediaType = getInstagramTypeFromUrl(sourceUrl);
  return `https://www.instagram.com/${mediaType}/${shortcode}/`;
}

export { getYouTubeEmbedUrl, getYouTubeThumbnailUrl };
