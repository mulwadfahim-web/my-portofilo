import { PORTFOLIO_DATA, PageRoute } from '../data/portfolioData';

interface FooterProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
}

export function Footer({ currentPage, onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-transparent dark:border-[#2c3c50] bg-[#142d4e] dark:bg-[#0c1522] text-[#d4deea] dark:text-[#aab8c9] text-xs">
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-5 py-[22px] md:px-[max(6vw,24px)]">
        <p className="m-0">&copy; 2026 {PORTFOLIO_DATA.fullName}</p>
        {currentPage === 'home' ? (
          <p className="m-0">Designed with purpose.</p>
        ) : (
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('home');
            }}
            className="font-semibold text-[#9edbd5] no-underline hover:underline"
          >
            Back to home ↑
          </a>
        )}
      </div>
    </footer>
  );
}
