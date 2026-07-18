import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  iconOnly?: boolean;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  withText?: boolean;
}

export function Logo({ className, iconOnly = false, size = 'md', withText = true }: LogoProps) {
  const sizeClasses = {
    sm: "h-6 w-6",
    md: "h-8 w-8",
    lg: "h-12 w-12",
    xl: "h-20 w-20"
  };

  const textClasses = {
    sm: "text-lg",
    md: "text-xl",
    lg: "text-3xl",
    xl: "text-5xl"
  };

  return (
    <div className={cn("flex items-center gap-3 group", className)}>
      <div className={cn("relative flex items-center justify-center shrink-0 transition-transform duration-500 group-hover:scale-110", sizeClasses[size])}>
        {/* Light Mode SVG */}
        <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-xl">
          {/* Left side of the V - vibrant purple */}
          <path d="M22 25 C 22 20, 38 18, 42 28 L 54 68 C 55 72, 53 78, 48 82 L 45 84 C 40 88, 32 82, 30 75 L 18 32 C 16 26, 18 25, 22 25 Z" fill="url(#purple-grad-light)" />
          
          {/* Right side of the V - overlapping */}
          <path d="M78 25 C 78 20, 62 18, 58 28 L 46 68 C 45 72, 47 78, 52 82 L 55 84 C 60 88, 68 82, 70 75 L 82 32 C 84 26, 82 25, 78 25 Z" fill="url(#purple-dark-grad-light)" />
          
          {/* The Feather / Quill - Gold */}
          <path d="M48 65 C 55 50, 75 25, 88 12 C 92 8, 88 18, 83 24 C 88 23, 85 28, 78 34 C 84 32, 78 39, 68 48 C 62 54, 55 60, 50 68 C 46 74, 45 68, 48 65 Z" fill="url(#gold-grad-light)" />
          
          {/* 4-Pointed Star */}
          <path d="M50 5 Q 53 14, 62 17 Q 53 20, 50 29 Q 47 20, 38 17 Q 47 14, 50 5 Z" fill="url(#gold-grad-light)" />
          
          <defs>
            <linearGradient id="purple-grad-light" x1="18" y1="20" x2="54" y2="84" gradientUnits="userSpaceOnUse">
              <stop stopColor="#A855F7" />
              <stop offset="0.5" stopColor="#8B5CF6" />
              <stop offset="1" stopColor="#4C1D95" />
            </linearGradient>
            <linearGradient id="purple-dark-grad-light" x1="82" y1="20" x2="46" y2="84" gradientUnits="userSpaceOnUse">
              <stop stopColor="#8B5CF6" />
              <stop offset="0.3" stopColor="#6D28D9" />
              <stop offset="1" stopColor="#3B0764" />
            </linearGradient>
            <linearGradient id="gold-grad-light" x1="48" y1="12" x2="88" y2="68" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FEF08A" />
              <stop offset="0.3" stopColor="#FDE047" />
              <stop offset="0.6" stopColor="#F59E0B" />
              <stop offset="1" stopColor="#B45309" />
            </linearGradient>
          </defs>
        </svg>

        {/* Dark Mode SVG */}
        <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-[0_0_15px_rgba(168,85,247,0.3)] hidden dark:block">
          {/* Left side of the V - luminous purple */}
          <path d="M22 25 C 22 20, 38 18, 42 28 L 54 68 C 55 72, 53 78, 48 82 L 45 84 C 40 88, 32 82, 30 75 L 18 32 C 16 26, 18 25, 22 25 Z" fill="url(#purple-grad-dark)" />
          
          {/* Right side of the V - overlapping lighter */}
          <path d="M78 25 C 78 20, 62 18, 58 28 L 46 68 C 45 72, 47 78, 52 82 L 55 84 C 60 88, 68 82, 70 75 L 82 32 C 84 26, 82 25, 78 25 Z" fill="url(#purple-light-grad-dark)" />
          
          {/* The Feather / Quill - bright Gold */}
          <path d="M48 65 C 55 50, 75 25, 88 12 C 92 8, 88 18, 83 24 C 88 23, 85 28, 78 34 C 84 32, 78 39, 68 48 C 62 54, 55 60, 50 68 C 46 74, 45 68, 48 65 Z" fill="url(#gold-grad-dark)" />
          
          {/* 4-Pointed Star */}
          <path d="M50 5 Q 53 14, 62 17 Q 53 20, 50 29 Q 47 20, 38 17 Q 47 14, 50 5 Z" fill="url(#gold-grad-dark)" />
          
          <defs>
            <linearGradient id="purple-grad-dark" x1="18" y1="20" x2="54" y2="84" gradientUnits="userSpaceOnUse">
              <stop stopColor="#C084FC" />
              <stop offset="0.5" stopColor="#A855F7" />
              <stop offset="1" stopColor="#7E22CE" />
            </linearGradient>
            <linearGradient id="purple-light-grad-dark" x1="82" y1="20" x2="46" y2="84" gradientUnits="userSpaceOnUse">
              <stop stopColor="#E9D5FF" />
              <stop offset="0.3" stopColor="#D8B4FE" />
              <stop offset="1" stopColor="#9333EA" />
            </linearGradient>
            <linearGradient id="gold-grad-dark" x1="48" y1="12" x2="88" y2="68" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FEF08A" />
              <stop offset="0.5" stopColor="#FDE047" />
              <stop offset="1" stopColor="#D97706" />
            </linearGradient>
          </defs>
        </svg>
      </div>
      {!iconOnly && withText && (
        <div className="flex flex-col">
          <span className={cn("font-serif font-bold tracking-[0.15em] uppercase text-foreground leading-none", textClasses[size])}>
            Veritas
          </span>
        </div>
      )}
    </div>
  );
}
