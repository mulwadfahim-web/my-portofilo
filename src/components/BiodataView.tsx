import { PORTFOLIO_DATA } from '../data/portfolioData';

export function BiodataView() {
  return (
    <main className="mx-auto max-w-[1050px] px-4 py-10 pb-14 md:px-[26px] md:py-[60px] md:pb-[75px]">
      <section className="mb-8">
        <p className="mb-3 text-[12px] font-bold tracking-[0.14em] text-[#31a6a0] dark:text-[#54c4bc]">
          Personal Details
        </p>
        <h1 className="mb-2.5 font-display text-[43px] font-extrabold leading-[1.08] tracking-[-2px] text-[#142d4e] dark:text-[#e4edf8] md:text-[52px]">
          My <span className="text-[#31a6a0] dark:text-[#54c4bc]">Bio-data.</span>
        </h1>
        <p className="text-base text-[#65748b] dark:text-[#aab8c9]">
          Personal information and declaration.
        </p>
      </section>

      <section className="rounded-[15px] border border-[#e2e9f1] dark:border-[#2c3c50] bg-white dark:bg-[#172538] p-6 shadow-[0_18px_55px_rgba(20,45,78,0.09)] dark:shadow-[0_18px_55px_rgba(0,0,0,0.2)] md:px-10 md:py-9">
        <h2 className="mb-4 border-b border-[#e2e9f1] dark:border-[#2c3c50] pb-2.5 font-display text-[19px] font-extrabold leading-[1.3] text-[#142d4e] dark:text-[#e4edf8]">
          Personal Details
        </h2>

        <div className="w-full overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <tbody>
              {PORTFOLIO_DATA.biodataRows.map((row) => (
                <tr key={row.label}>
                  <th className="w-[34%] md:w-[30%] border border-[#e2e9f1] dark:border-[#2c3c50] bg-[#142d4e] dark:bg-[#24496c] px-3.5 py-3.5 text-left align-middle font-bold text-white">
                    {row.label}
                  </th>
                  <td className="border border-[#e2e9f1] dark:border-[#2c3c50] px-3.5 py-3.5 align-middle text-[#17243a] dark:text-[#e8eef6]">
                    {row.href ? (
                      <a
                        href={row.href}
                        className="font-semibold text-[#17243a] dark:text-[#e8eef6] no-underline hover:text-[#2463a6] dark:hover:text-[#83b9f2] tabular-nums"
                      >
                        {row.value}
                      </a>
                    ) : (
                      <span className="tabular-nums">{row.value}</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h2 className="mt-7 mb-4 border-b border-[#e2e9f1] dark:border-[#2c3c50] pb-2.5 font-display text-[19px] font-extrabold leading-[1.3] text-[#142d4e] dark:text-[#e4edf8]">
          Declaration
        </h2>
        <p className="text-[15px] text-[#65748b] dark:text-[#aab8c9]">
          {PORTFOLIO_DATA.declaration}
        </p>

        <div className="mt-7 flex flex-wrap gap-12 md:gap-24">
          <div>
            <span className="mb-1 block text-xs font-bold tracking-wide text-[#8795a8]">
              Place
            </span>
            <strong className="text-[15px] font-bold text-[#17243a] dark:text-[#e8eef6]">
              {PORTFOLIO_DATA.place}
            </strong>
          </div>
          <div>
            <span className="mb-1 block text-xs font-bold tracking-wide text-[#8795a8]">
              Signature
            </span>
            <strong className="text-[15px] font-bold text-[#17243a] dark:text-[#e8eef6]">
              {PORTFOLIO_DATA.fullName}
            </strong>
          </div>
        </div>
      </section>
    </main>
  );
}
