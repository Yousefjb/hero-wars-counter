import React from 'react';
import { Check, Shield, Sparkles, Swords } from 'lucide-react';
import type { HeroFull } from '../types/hero';

interface HeroAvatarProps {
  hero: HeroFull;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'fluid';
  selected?: boolean;
  owned?: boolean;
  showOwnedBadge?: boolean;
  showMissingOverlay?: boolean;
  showPosition?: boolean;
  showNameOverlay?: boolean;
  variant?: 'default' | 'enemy' | 'ally';
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<HeroAvatarProps['size']>, string> = {
  xs: 'w-10 h-10 rounded-lg',
  sm: 'w-16 h-16 rounded-xl',
  md: 'w-20 h-20 sm:w-24 sm:h-24 rounded-xl',
  lg: 'w-24 h-24 sm:w-28 sm:h-28 rounded-2xl',
  fluid: 'w-full aspect-[3/4] rounded-xl',
};

const STAT_RING: Record<string, string> = {
  Strength: 'ring-rose-500/45',
  Agility: 'ring-emerald-400/45',
  Intelligence: 'ring-sky-400/45',
};

export const POSITION_SHORT: Record<string, string> = {
  front_line: 'Front',
  middle_line: 'Mid',
  back_line: 'Back',
};

export const STAT_BADGE_STYLE: Record<string, string> = {
  Strength: 'bg-rose-500/15 text-rose-300 border-rose-500/30',
  Agility: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
  Intelligence: 'bg-sky-500/15 text-sky-300 border-sky-500/30',
};

export const HeroAvatar: React.FC<HeroAvatarProps> = ({
  hero,
  size = 'md',
  selected = false,
  owned = false,
  showOwnedBadge = false,
  showMissingOverlay = false,
  showPosition = false,
  showNameOverlay = false,
  variant = 'default',
  className = '',
}) => {
  const ringClass = selected
    ? variant === 'enemy'
      ? 'ring-2 ring-rose-500 shadow-[0_0_18px_rgba(244,63,94,0.5)]'
      : 'ring-2 ring-amber-400 shadow-[0_0_18px_rgba(251,191,36,0.45)]'
    : variant === 'ally'
    ? 'ring-1 ring-emerald-400/50'
    : variant === 'enemy'
    ? 'ring-2 ring-rose-500/60'
    : `ring-1 ${STAT_RING[hero.mainStat] ?? 'ring-slate-600/50'}`;

  return (
    <div
      className={`relative shrink-0 overflow-hidden bg-slate-900 select-none ${SIZE_CLASSES[size]} ${ringClass} ${className}`}
    >
      {hero.avatarUrl ? (
        <img
          src={hero.avatarUrl}
          alt={hero.name}
          loading="lazy"
          referrerPolicy="no-referrer"
          className={`w-full h-full object-cover transition-transform duration-200 group-hover:scale-[1.04] ${
            hero.avatarUrl.includes('heroes/')
              ? 'object-[50%_25%]'
              : 'object-[50%_30%]'
          } ${showMissingOverlay ? 'opacity-45 grayscale-[60%]' : ''}`}
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center bg-slate-800 text-slate-300 font-bold text-sm">
          {hero.name.slice(0, 2).toUpperCase()}
        </div>
      )}

      {/* Subtle bottom gradient for legibility */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />

      {showPosition && (
        <span className="absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded bg-black/70 backdrop-blur-[2px] text-[9px] font-bold uppercase tracking-wider text-slate-100">
          {POSITION_SHORT[hero.position] ?? ''}
        </span>
      )}

      {showOwnedBadge && owned && (
        <span
          title="Owned in My Heroes"
          className="absolute top-1.5 right-1.5 w-5 h-5 rounded-full bg-emerald-500 text-slate-950 flex items-center justify-center shadow-md"
        >
          <Check className="w-3.5 h-3.5 stroke-[3]" />
        </span>
      )}

      {showMissingOverlay && (
        <span
          title="Not in your roster yet"
          className="absolute top-1.5 right-1.5 px-1.5 py-0.5 rounded bg-amber-500/95 text-slate-950 text-[9px] font-extrabold uppercase tracking-wider shadow"
        >
          Unowned
        </span>
      )}

      {showNameOverlay && (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 px-2 pb-1.5 pt-3 text-center">
          <span className="block text-xs font-bold text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.95)] truncate">
            {hero.name}
          </span>
        </div>
      )}
    </div>
  );
};

export const RoleIcon: React.FC<{ role: string; className?: string }> = ({
  role,
  className = 'w-3.5 h-3.5',
}) => {
  if (role === 'Tank') return <Shield className={className} />;
  if (role === 'Mage' || role === 'Support' || role === 'Healer') {
    return <Sparkles className={className} />;
  }
  return <Swords className={className} />;
};
