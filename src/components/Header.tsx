import { Moon, Sun } from 'lucide-react';
import { PORTFOLIO_DATA, PageRoute } from '../data/portfolioData';

interface HeaderProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

const NAV_ITEMS: { id: PageRoute; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'resume', label: 'Resume' },
  { id: 'biodata', label: 'Bio-data' },
];

export function Header({
  currentPage,
  onNavigate,
  theme,
  onToggleTheme,
}: HeaderProps) {
  const isDark = theme === 'dark';

  return (
    <header className="sticky top-0 z-50 h-[68px] md:h-[78px] border-b border-[#e2e9f1] dark:border-[#2c3c50] bg-white/92 dark:bg-[#142236]/95 backdrop-blur-md transition-colors duration-200">
      <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between gap-8 px-5 md:px-[max(6vw,24px)]">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('home');
          }}
          className="font-display text-[27px] font-extrabold leading-none tracking-[-2px] text-[#142d4e] dark:text-[#e4edf8] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2463a6] dark:focus-visible:outline-[#83b9f2] rounded-sm"
        >
          {PORTFOLIO_DATA.brandInitials}
          <span className="text-[#31a6a0] dark:text-[#54c4bc]">.</span>
        </a>

        <nav aria-label="Main navigation" className="flex items-center gap-5 md:gap-8">
          {NAV_ITEMS.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`text-[13px] md:text-sm font-bold whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#2463a6] dark:hover:text-[#83b9f2] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2463a6] dark:focus-visible:outline-[#83b9f2] rounded-sm ${
                  isActive
                    ? 'text-[#2463a6] dark:text-[#83b9f2]'
                    : 'text-[#53647b] dark:text-[#aab8c9]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#e2e9f1] dark:border-[#2c3c50] bg-white dark:bg-[#172538] text-[#142d4e] dark:text-[#e4edf8] transition-transform duration-150 hover:scale-105 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2463a6] dark:focus-visible:outline-[#83b9f2]"
        >
          {isDark ? <Sun className="h-4 w-4" aria-hidden="true" /> : <Moon className="h-4 w-4" aria-hidden="true" />}
        </button>
      </div>
    </header>
  );
}
