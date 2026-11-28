import React from 'react';

export const UNION_LOGO_PATH = '/assets/aistudio/1795580841171_8e1c7ca7.jpg';

interface UnionLogoProps {
  /** 'light' for white/light backgrounds; 'dark' adds a clean white institutional emblem container for dark/red backgrounds */
  variant?: 'light' | 'dark';
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<UnionLogoProps['size']>, string> = {
  xs: 'h-8 w-8',
  sm: 'h-10 w-10',
  md: 'h-12 w-12',
  lg: 'h-14 w-14',
  xl: 'h-16 w-16',
};

export const UnionLogo: React.FC<UnionLogoProps> = ({
  variant = 'light',
  size = 'md',
  className = '',
}) => {
  const sizeClass = SIZE_CLASSES[size];

  if (variant === 'dark') {
    return (
      <div
        className={`inline-flex items-center justify-center bg-white p-1 rounded-sm shadow-sm border border-white/25 shrink-0 overflow-hidden ${sizeClass} ${className}`}
      >
        <img
          src={UNION_LOGO_PATH}
          alt="SLPTSU Official Emblem — ශ්‍රී ලංකා තැපැල් හා විදුලි සංදේශ සේවා සංගමය"
          className="h-full w-full object-contain"
        />
      </div>
    );
  }

  return (
    <div
      className={`inline-flex items-center justify-center bg-white shrink-0 overflow-hidden ${sizeClass} ${className}`}
    >
      <img
        src={UNION_LOGO_PATH}
        alt="SLPTSU Official Emblem — ශ්‍රී ලංකා තැපැල් හා විදුලි සංදේශ සේවා සංගමය"
        className="h-full w-full object-contain"
      />
    </div>
  );
};
