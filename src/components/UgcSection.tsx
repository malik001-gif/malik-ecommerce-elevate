import { useState, useRef } from 'react';
import { Play, Pause, Star, Quote } from 'lucide-react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

export interface UgcVideo {
  id: number;
  src: string; // CDN url — filled in when videos are uploaded
  poster?: string;
  clientName: string;
  clientRole: string;
  country: string;
  review: string;
  rating: number;
}

interface UgcSectionProps {
  videos: UgcVideo[];
}

const UgcVideoCard = ({ video }: { video: UgcVideo }) => {
  const [playing, setPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const togglePlay = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      el.play();
      setPlaying(true);
    } else {
      el.pause();
      setPlaying(false);
    }
  };

  return (
    <div className="glass-card rounded-2xl overflow-hidden hover:scale-[1.02] transition-transform duration-300 flex flex-col">
      <div className="relative aspect-[9/16] bg-foreground/5 cursor-pointer group" onClick={togglePlay}>
        <video
          ref={videoRef}
          src={video.src}
          poster={video.poster}
          className="w-full h-full object-cover"
          playsInline
          preload="metadata"
          onEnded={() => setPlaying(false)}
          onPause={() => setPlaying(false)}
          onPlay={() => setPlaying(true)}
        />
        {!playing && (
          <div className="absolute inset-0 flex items-center justify-center bg-foreground/20 group-hover:bg-foreground/30 transition-colors">
            <div className="w-14 h-14 rounded-full bg-primary flex items-center justify-center glow-teal-sm group-hover:scale-110 transition-transform">
              <Play size={24} className="text-primary-foreground ml-1" fill="currentColor" />
            </div>
          </div>
        )}
        {playing && (
          <div className="absolute bottom-3 right-3 w-10 h-10 rounded-full bg-foreground/60 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
            <Pause size={18} className="text-background" />
          </div>
        )}
      </div>

      <div className="p-5 flex-1 flex flex-col">
        <Quote size={20} className="text-primary mb-2" />
        <p className="text-sm text-muted-foreground leading-relaxed mb-4 flex-1">"{video.review}"</p>
        <div className="flex gap-0.5 mb-3">
          {[...Array(video.rating)].map((_, i) => (
            <Star key={i} size={14} className="text-yellow-400" fill="currentColor" />
          ))}
        </div>
        <div>
          <p className="font-semibold text-foreground text-sm">{video.clientName}</p>
          <p className="text-xs text-muted-foreground">{video.clientRole} · {video.country}</p>
        </div>
      </div>
    </div>
  );
};

const UgcSection = ({ videos }: UgcSectionProps) => {
  const ref = useScrollAnimation();

  if (!videos.length) return null;

  return (
    <section id="ugc" className="py-20 md:py-28 bg-background" ref={ref}>
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16 animate-fade-up">
          <p className="text-primary text-sm font-semibold uppercase tracking-widest mb-3">Client Stories</p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Hear It From My Clients</h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Real video reviews from real store owners — tap any video to play
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 animate-fade-up">
          {videos.map((video) => (
            <UgcVideoCard key={video.id} video={video} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default UgcSection;
