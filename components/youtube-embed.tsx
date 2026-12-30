'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Play, AlertCircle, Loader2, ExternalLink } from 'lucide-react';
import {
  VideoSource,
  detectVideoSource,
  getYouTubeEmbedUrl,
  getYouTubeThumbnailUrl,
  getInstagramEmbedUrl,
  getInstagramWatchUrl,
} from '@/lib/video';
import { InstagramIcon, YouTubeIcon } from './brand-icons';

interface YouTubeEmbedProps {
  videoId: string;
  title: string;
  source?: VideoSource;
  sourceUrl?: string;
  customThumbnail?: string;
  autoPlayOnClick?: boolean;
}

export function YouTubeEmbed({
  videoId,
  title,
  source,
  sourceUrl,
  customThumbnail,
  autoPlayOnClick = true,
}: YouTubeEmbedProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [useFallbackThumb, setUseFallbackThumb] = useState(false);

  const resolvedSource = detectVideoSource(sourceUrl, source);
  const isInstagram = resolvedSource === 'instagram';

  const thumbSrc =
    customThumbnail && !useFallbackThumb
      ? customThumbnail
      : !isInstagram
        ? getYouTubeThumbnailUrl(videoId, 'hq')
        : null;

  const embedUrl = isInstagram
    ? getInstagramEmbedUrl(videoId, sourceUrl)
    : getYouTubeEmbedUrl(videoId, autoPlayOnClick);

  const externalWatchUrl = isInstagram
    ? getInstagramWatchUrl(videoId, sourceUrl)
    : `https://www.youtube.com/watch?v=${videoId}`;

  const handlePlay = () => {
    setIsLoading(true);
    setHasError(false);
    setIsPlaying(true);
  };

  const handleIframeLoad = () => {
    setIsLoading(false);
  };

  const handleImageError = () => {
    if (customThumbnail && !useFallbackThumb) {
      setUseFallbackThumb(true);
    }
  };

  return (
    <div
      className="relative w-full bg-[#09090B] rounded-xl overflow-hidden border border-[var(--border-subtle)] group"
      style={{ position: 'relative', aspectRatio: '9/16' }}
    >
      {!isPlaying ? (
        <div
          onClick={handlePlay}
          className="relative w-full h-full cursor-pointer flex items-center justify-center overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF3030]"
          style={{ position: 'relative', width: '100%', height: '100%' }}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              handlePlay();
            }
          }}
          aria-label={`Play ${isInstagram ? 'Instagram reel' : 'video'}: ${title}`}
        >
          {thumbSrc ? (
            <Image
              src={thumbSrc}
              alt={title}
              fill
              unoptimized
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              onError={handleImageError}
              priority={false}
            />
          ) : (
            /* Branded Studio Poster for Instagram Reels without custom thumbnail */
            <div className="absolute inset-0 bg-gradient-to-br from-[#190B14] via-[#0B0B0F] to-[#1A080C] flex flex-col justify-between p-4">
              <div
                className="absolute inset-0 opacity-20 pointer-events-none"
                style={{
                  backgroundImage: 'radial-gradient(#ff3030 1px, transparent 1px)',
                  backgroundSize: '18px 18px',
                }}
              />
              <div className="relative z-10 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-[10px] font-semibold text-white uppercase tracking-wider">
                  <InstagramIcon className="w-3 h-3 text-[#FF3030]" />
                  <span>Instagram Reel</span>
                </span>
              </div>
              <div className="relative z-10 text-left">
                <p className="text-xs font-bold text-white/90 line-clamp-2 leading-snug mb-1">
                  {title}
                </p>
                <span className="text-[10px] font-medium uppercase tracking-widest text-[#FF3030]">
                  Tap to play reel
                </span>
              </div>
            </div>
          )}

          {/* Source Badge over Image Thumbnail */}
          {thumbSrc && (
            <div className="absolute top-2.5 left-2.5 z-20">
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-black/70 backdrop-blur-md border border-white/15 text-[9px] font-semibold text-white uppercase tracking-wider">
                {isInstagram ? (
                  <>
                    <InstagramIcon className="w-2.5 h-2.5 text-[#FF3030]" />
                    <span>IG Reel</span>
                  </>
                ) : (
                  <>
                    <YouTubeIcon className="w-2.5 h-2.5 text-[#FF3030]" />
                    <span>YouTube</span>
                  </>
                )}
              </span>
            </div>
          )}

          {/* Dark Overlay with Gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/90 via-[#050505]/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity pointer-events-none" />

          {/* Red Play Button */}
          <div className="relative z-10 w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#FF3030] group-hover:bg-[#A90F20] text-white flex items-center justify-center shadow-[0_0_25px_rgba(255,48,48,0.5)] transform group-hover:scale-110 transition-all duration-300">
            <Play className="w-6 h-6 sm:w-7 sm:h-7 fill-current ml-1" />
          </div>

          {/* Hover Subtle Border Glow */}
          <div className="absolute inset-0 border-2 border-transparent group-hover:border-[#FF3030]/60 rounded-xl transition-colors pointer-events-none" />
        </div>
      ) : (
        <div
          className="relative w-full h-full bg-black"
          style={{ position: 'relative', width: '100%', height: '100%' }}
        >
          {isLoading && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#101012] z-10 text-[#B8B8C2]">
              <Loader2 className="w-8 h-8 text-[#FF3030] animate-spin mb-2" />
              <span className="text-xs font-semibold uppercase tracking-wider">
                Loading {isInstagram ? 'Reel' : 'Player'}...
              </span>
            </div>
          )}

          {isInstagram && !hasError && (
            <a
              href={externalWatchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute top-2.5 right-2.5 z-20 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/80 hover:bg-[#FF3030] backdrop-blur-md border border-white/20 text-[10px] font-semibold text-white uppercase tracking-wider transition-colors"
              title="Open directly on Instagram"
            >
              <span>Open IG</span>
              <ExternalLink className="w-2.5 h-2.5" />
            </a>
          )}

          {hasError ? (
            <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center bg-[#101012] z-20">
              <AlertCircle className="w-10 h-10 text-[#FF3030] mb-2" />
              <p className="text-xs text-white font-bold mb-1">Video Player Unavailable</p>
              <p className="text-[11px] text-[#B8B8C2] mb-3">
                This video may be private, restricted, or unavailable for external embed.
              </p>
              <a
                href={externalWatchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-md bg-[#262626] hover:bg-[#FF3030] text-white text-xs font-semibold tracking-wider transition-colors"
              >
                Watch on {isInstagram ? 'Instagram' : 'YouTube'}
              </a>
            </div>
          ) : (
            <iframe
              src={embedUrl}
              title={title}
              className={`w-full h-full border-0 ${isInstagram ? 'bg-white' : 'bg-black'}`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              loading="lazy"
              onLoad={handleIframeLoad}
              onError={() => setHasError(true)}
            />
          )}
        </div>
      )}
    </div>
  );
}
