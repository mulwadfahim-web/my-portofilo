import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_DATA, PageRoute } from '../data/portfolioData';

interface HomeViewProps {
  onNavigate: (page: PageRoute) => void;
}

export function HomeView({ onNavigate }: HomeViewProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <>
      <section className="relative overflow-hidden border-b border-[#e2e9f1] dark:border-[#2c3c50] bg-[linear-gradient(120deg,#f7faff_0%,#edf4fa_55%,#e6f3f1_100%)] dark:bg-[linear-gradient(120deg,#142236,#1b3445)]">
        <div
          className="pointer-events-none absolute -right-[140px] -top-[130px] h-[350px] w-[350px] rounded-full border border-[#8abbb5]/20"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute right-[20%] -bottom-[170px] h-[220px] w-[220px] rounded-full border border-[#8abbb5]/20"
          aria-hidden="true"
        />

        <div className="mx-auto flex min-h-[610px] max-w-[1440px] flex-col-reverse items-center justify-between gap-9 px-6 py-14 text-center md:flex-row md:gap-14 md:px-[max(9vw,28px)] md:py-[75px] md:pb-[65px] md:text-left">
          <div className="relative z-10 max-w-[610px]">
            <p className="mb-3 text-[12px] font-bold tracking-[0.14em] text-[#31a6a0] dark:text-[#54c4bc]">
              Personal Portfolio
            </p>
            <h1 className="mb-4 font-display text-[clamp(44px,6vw,72px)] font-extrabold leading-[1.08] tracking-[-2.5px] text-[#142d4e] dark:text-[#e4edf8] text-balance">
              {PORTFOLIO_DATA.firstName}
              <br />
              <span className="text-[#31a6a0] dark:text-[#54c4bc]">
                {PORTFOLIO_DATA.lastName}.
              </span>
            </h1>
            <p className="mb-3.5 text-[19px] font-bold text-[#2463a6] dark:text-[#83b9f2]">
              {PORTFOLIO_DATA.role}
            </p>
            <p className="mx-auto max-w-[560px] text-base text-[#65748b] dark:text-[#aab8c9] md:mx-0">
              {PORTFOLIO_DATA.intro}
            </p>

            <div className="my-7 mb-8 flex flex-wrap justify-center gap-3.5 md:justify-start">
              <a
                href="#resume"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('resume');
                }}
                className="inline-flex min-h-[44px] items-center justify-center gap-2.5 rounded-[7px] bg-[#142d4e] dark:bg-[#e4edf8] px-5 py-3 text-sm font-bold text-white dark:text-[#101a29] shadow-[0_10px_24px_rgba(20,45,78,0.16)] dark:shadow-[0_10px_24px_rgba(0,0,0,0.28)] transition-transform duration-150 hover:-translate-y-0.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2463a6]"
              >
                <span>View Resume</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#biodata"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('biodata');
                }}
                className="inline-flex min-h-[44px] items-center justify-center rounded-[7px] border border-[#cbd7e4] dark:border-[#2c3c50] bg-white/75 dark:bg-[#1b2d42] px-5 py-3 text-sm font-bold text-[#142d4e] dark:text-[#dce8f5] transition-transform duration-150 hover:-translate-y-0.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2463a6]"
              >
                View Bio-data
              </a>
            </div>

            <div className="mx-auto flex max-w-[510px] justify-center gap-6 border-t border-[#d8e2eb] dark:border-[#2c3c50] pt-5 sm:gap-9 md:mx-0 md:justify-start">
              <div>
                <strong className="block font-display text-[21px] font-extrabold leading-tight text-[#142d4e] dark:text-[#e4edf8] tabular-nums">
                  {PORTFOLIO_DATA.shortYear}
                </strong>
                <span className="mt-0.5 block text-xs text-[#65748b] dark:text-[#aab8c9]">
                  Current year
                </span>
              </div>
              <div>
                <strong className="block font-display text-[21px] font-extrabold leading-tight text-[#142d4e] dark:text-[#e4edf8] tabular-nums">
                  {PORTFOLIO_DATA.cgpa}
                </strong>
                <span className="mt-0.5 block text-xs text-[#65748b] dark:text-[#aab8c9]">
                  CGPA*
                </span>
              </div>
              <div>
                <strong className="block font-display text-[21px] font-extrabold leading-tight text-[#142d4e] dark:text-[#e4edf8] tabular-nums">
                  {PORTFOLIO_DATA.expectedGraduation}
                </strong>
                <span className="mt-0.5 block text-xs text-[#65748b] dark:text-[#aab8c9]">
                  Expected graduation
                </span>
              </div>
            </div>

            <p className="mt-3.5 text-xs text-[#65748b] dark:text-[#aab8c9]">
              {PORTFOLIO_DATA.finePrint}
            </p>
          </div>

          <div className="relative z-10 flex w-[245px] flex-col items-center md:w-[min(34vw,360px)] md:min-w-[265px]">
            <div className="aspect-square w-full rounded-full bg-[linear-gradient(145deg,#31a6a0,#2c5e99_70%)] dark:bg-[linear-gradient(145deg,#54c4bc,#2c5e99_70%)] p-[9px] shadow-[0_18px_55px_rgba(20,45,78,0.09)] dark:shadow-[0_18px_55px_rgba(0,0,0,0.25)]">
              {!imgError ? (
                <div className="h-full w-full overflow-hidden rounded-full border-[6px] border-white dark:border-[#172538]">
                  <img
                    src={PORTFOLIO_DATA.portraitUrl}
                    alt={`Portrait of ${PORTFOLIO_DATA.fullName}`}
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="block h-full w-full scale-[1.25] object-cover object-[46%_58%]"
                  />
                </div>
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center rounded-full border-[6px] border-white dark:border-[#172538] bg-[#edf4fa] dark:bg-[#172538] text-[#142d4e] dark:text-[#e4edf8]">
                  <span className="font-display text-4xl font-extrabold tracking-tight">
                    {PORTFOLIO_DATA.brandInitials}
                  </span>
                  <span className="mt-1 text-xs font-medium text-[#65748b] dark:text-[#aab8c9]">
                    {PORTFOLIO_DATA.place}
                  </span>
                </div>
              )}
            </div>
            <div className="mt-5 rounded-lg border border-[#e2e9f1] dark:border-[#2c3c50] bg-white dark:bg-[#1b2d42] px-4 py-2 text-[13px] font-semibold text-[#17243a] dark:text-[#dce8f5] shadow-[0_8px_24px_rgba(20,45,78,0.06)]">
              {PORTFOLIO_DATA.availabilityCaption}
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-[#e2e9f1] dark:border-[#2c3c50] bg-white dark:bg-[#172538]">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-4 px-6 py-11 md:grid-cols-2 md:gap-14 md:px-[max(9vw,28px)] md:py-[60px]">
          <div>
            <p className="mb-3 text-[12px] font-bold tracking-[0.14em] text-[#31a6a0] dark:text-[#54c4bc]">
              About This Website
            </p>
            <h2 className="font-display text-[28px] font-extrabold leading-[1.3] tracking-[-0.6px] text-[#142d4e] dark:text-[#e4edf8] text-balance">
              {PORTFOLIO_DATA.aboutWebsiteHeading}
            </h2>
          </div>
          <p className="text-[15px] text-[#65748b] dark:text-[#aab8c9]">
            {PORTFOLIO_DATA.aboutWebsiteBody}
          </p>
        </div>
      </section>
    </>
  );
}
