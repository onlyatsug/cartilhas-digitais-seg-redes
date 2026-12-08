import { useEffect, useRef, useState } from 'react';
import { Headphones, Pause, Play, RotateCcw, RotateCw, Volume2 } from 'lucide-react';
import type { Booklet } from '../data/booklets';

interface AudiobookPlayerProps {
  booklet: Booklet;
  onTimeUpdate?: (seconds: number) => void;
}

const SPEEDS = [0.75, 1, 1.25, 1.5, 2] as const;

function formatTime(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '00:00';
  const mins = Math.floor(sec / 60);
  const secs = Math.floor(sec % 60);
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

/**
 * Player de Audiobook WCAG 2.2.
 * Quando `booklet.audiobook.available` é `false` (estado atual enquanto os áudios
 * não foram gravados), exibe a interface completa em estado visualmente inativado
 * e transparente para leitores de tela.
 */
export function AudiobookPlayer({ booklet, onTimeUpdate }: AudiobookPlayerProps) {
  const { available, audioUrl, durationLabel, unavailableReason } = booklet.audiobook;
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [speedIndex, setSpeedIndex] = useState(1);

  useEffect(() => {
    setPlaying(false);
    setCurrentTime(0);
    setDuration(0);
  }, [booklet.id]);

  useEffect(() => {
    if (!available || !('mediaSession' in navigator)) return;
    navigator.mediaSession.metadata = new MediaMetadata({
      title: booklet.title,
      artist: 'Segurança de Redes · IC/UFMT',
      album: `Cartilha — ${booklet.shortCategory}`,
    });
  }, [available, booklet]);

  const togglePlay = () => {
    if (!available || !audioRef.current) return;
    if (playing) {
      audioRef.current.pause();
      setPlaying(false);
    } else {
      void audioRef.current.play();
      setPlaying(true);
    }
  };

  const skipBy = (delta: number) => {
    if (!available || !audioRef.current) return;
    const next = Math.min(Math.max(0, audioRef.current.currentTime + delta), duration || 0);
    audioRef.current.currentTime = next;
    setCurrentTime(next);
  };

  const cycleSpeed = () => {
    if (!available || !audioRef.current) return;
    const nextIdx = (speedIndex + 1) % SPEEDS.length;
    setSpeedIndex(nextIdx);
    audioRef.current.playbackRate = SPEEDS[nextIdx];
  };

  return (
    <section
      aria-label={`Player de audiobook da cartilha ${booklet.title}`}
      aria-describedby={`audiobook-status-${booklet.id}`}
      className={`rounded-xl border p-4 sm:p-5 ${
        available
          ? 'border-border-token bg-subtle'
          : 'border-dashed border-border-token bg-subtle/70 opacity-75'
      }`}
    >
      {available && (
        <audio
          ref={audioRef}
          src={audioUrl}
          preload="metadata"
          onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
          onTimeUpdate={(e) => {
            const t = e.currentTarget.currentTime;
            setCurrentTime(t);
            onTimeUpdate?.(t);
          }}
          onEnded={() => setPlaying(false)}
        />
      )}

      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="flex h-9 w-9 items-center justify-center rounded-lg bg-surface text-ink-accent"
          >
            <Headphones className="h-5 w-5" aria-hidden="true" focusable="false" />
          </span>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-ink-accent">
              Audiobook Narrado (Pré-processado)
            </p>
            <p className="text-sm font-semibold text-ink-primary">{booklet.title}</p>
          </div>
        </div>

        <span className="rounded-full border border-border-token bg-surface px-3 py-1 text-xs font-bold uppercase tracking-wider text-ink-secondary">
          {available ? durationLabel : 'Inativado · Em breve'}
        </span>
      </div>

      {/* Controles de áudio (WCAG 2.2: alvos >= 44×44px, desativados visualmente sem áudio) */}
      <div className="mt-4 flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          onClick={togglePlay}
          disabled={!available}
          aria-disabled={!available}
          aria-label={
            available
              ? playing
                ? 'Pausar narração do audiobook'
                : 'Reproduzir narração do audiobook'
              : 'Reproduzir audiobook (indisponível no momento)'
          }
          className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 rounded-lg px-4 text-sm font-bold ${
            available
              ? 'bg-cta-bg text-cta-text hover:bg-cta-hover'
              : 'cursor-not-allowed border border-border-token bg-surface text-ink-secondary'
          }`}
        >
          {playing ? (
            <Pause className="h-4 w-4" aria-hidden="true" focusable="false" />
          ) : (
            <Play className="h-4 w-4" aria-hidden="true" focusable="false" />
          )}
          <span>{playing ? 'Pausar' : 'Ouvir'}</span>
        </button>

        <button
          type="button"
          onClick={() => skipBy(-10)}
          disabled={!available}
          aria-disabled={!available}
          aria-label="Voltar 10 segundos no audiobook"
          className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1 rounded-lg border border-border-token px-3 text-xs font-bold ${
            available
              ? 'bg-surface text-ink-primary hover:bg-page'
              : 'cursor-not-allowed bg-surface/70 text-ink-secondary'
          }`}
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" focusable="false" />
          -10s
        </button>

        <button
          type="button"
          onClick={() => skipBy(10)}
          disabled={!available}
          aria-disabled={!available}
          aria-label="Avançar 10 segundos no audiobook"
          className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1 rounded-lg border border-border-token px-3 text-xs font-bold ${
            available
              ? 'bg-surface text-ink-primary hover:bg-page'
              : 'cursor-not-allowed bg-surface/70 text-ink-secondary'
          }`}
        >
          +10s
          <RotateCw className="h-4 w-4" aria-hidden="true" focusable="false" />
        </button>

        <div className="flex min-w-[160px] flex-1 items-center gap-2.5 px-1">
          <span className="text-xs font-mono text-ink-secondary">
            {available ? formatTime(currentTime) : '00:00'}
          </span>
          <input
            type="range"
            min={0}
            max={duration || 100}
            value={currentTime}
            disabled={!available}
            aria-label="Progresso da narração do audiobook"
            onChange={(e) => {
              if (!available || !audioRef.current) return;
              const next = Number(e.target.value);
              audioRef.current.currentTime = next;
              setCurrentTime(next);
            }}
            className="h-2 w-full cursor-pointer accent-navy-header disabled:cursor-not-allowed"
          />
          <span className="text-xs font-mono text-ink-secondary">
            {available ? formatTime(duration) : '--:--'}
          </span>
        </div>

        <button
          type="button"
          onClick={cycleSpeed}
          disabled={!available}
          aria-disabled={!available}
          aria-label={`Velocidade da narração: ${SPEEDS[speedIndex]}x`}
          className={`inline-flex min-h-[44px] min-w-[56px] items-center justify-center gap-1 rounded-lg border border-border-token px-3 text-xs font-bold ${
            available
              ? 'bg-surface text-ink-primary hover:bg-page'
              : 'cursor-not-allowed bg-surface/70 text-ink-secondary'
          }`}
        >
          <Volume2 className="h-3.5 w-3.5" aria-hidden="true" focusable="false" />
          {SPEEDS[speedIndex]}x
        </button>
      </div>

      {!available && (
        <p
          id={`audiobook-status-${booklet.id}`}
          className="mt-3 text-xs leading-relaxed text-ink-secondary"
        >
          {unavailableReason}
        </p>
      )}
    </section>
  );
}
