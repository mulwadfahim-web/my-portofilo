import { PORTFOLIO_DATA } from '../data/portfolioData';

export function ResumeView() {
  return (
    <main className="mx-auto max-w-[1050px] px-4 py-10 pb-14 md:px-[26px] md:py-[60px] md:pb-[75px]">
      <section className="mb-8">
        <p className="mb-3 text-[12px] font-bold tracking-[0.14em] text-[#31a6a0] dark:text-[#54c4bc]">
          Profile &amp; Experience
        </p>
        <h1 className="mb-2.5 font-display text-[43px] font-extrabold leading-[1.08] tracking-[-2px] text-[#142d4e] dark:text-[#e4edf8] md:text-[52px]">
          My <span className="text-[#31a6a0] dark:text-[#54c4bc]">Resume.</span>
        </h1>
        <p className="text-base text-[#65748b] dark:text-[#aab8c9]">
          A summary of my education, skills and achievements.
        </p>
      </section>

      <section className="rounded-[15px] border border-[#e2e9f1] dark:border-[#2c3c50] bg-white dark:bg-[#172538] p-6 shadow-[0_18px_55px_rgba(20,45,78,0.09)] dark:shadow-[0_18px_55px_rgba(0,0,0,0.2)] md:px-10 md:py-9">
        <h2 className="mb-4 border-b border-[#e2e9f1] dark:border-[#2c3c50] pb-2.5 font-display text-[19px] font-extrabold leading-[1.3] text-[#142d4e] dark:text-[#e4edf8]">
          Personal Information
        </h2>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-x-9 md:gap-y-5">
          <div>
            <span className="mb-1 block text-xs font-bold tracking-wide text-[#8795a8]">
              Name
            </span>
            <strong className="text-[15px] font-bold text-[#17243a] dark:text-[#e8eef6]">
              {PORTFOLIO_DATA.fullName}
            </strong>
          </div>
          <div>
            <span className="mb-1 block text-xs font-bold tracking-wide text-[#8795a8]">
              Email
            </span>
            <a
              href={`mailto:${PORTFOLIO_DATA.email}`}
              className="text-[15px] font-bold text-[#17243a] dark:text-[#e8eef6] no-underline hover:text-[#2463a6] dark:hover:text-[#83b9f2]"
            >
              {PORTFOLIO_DATA.email}
            </a>
          </div>
          <div>
            <span className="mb-1 block text-xs font-bold tracking-wide text-[#8795a8]">
              Phone
            </span>
            <a
              href={`tel:${PORTFOLIO_DATA.phone.replace(/\s+/g, '')}`}
              className="text-[15px] font-bold text-[#17243a] dark:text-[#e8eef6] no-underline hover:text-[#2463a6] dark:hover:text-[#83b9f2] tabular-nums"
            >
              {PORTFOLIO_DATA.phone}
            </a>
          </div>
          <div>
            <span className="mb-1 block text-xs font-bold tracking-wide text-[#8795a8]">
              Location
            </span>
            <strong className="text-[15px] font-bold text-[#17243a] dark:text-[#e8eef6]">
              {PORTFOLIO_DATA.location}
            </strong>
          </div>
        </div>

        <h2 className="mt-7 mb-4 border-b border-[#e2e9f1] dark:border-[#2c3c50] pb-2.5 font-display text-[19px] font-extrabold leading-[1.3] text-[#142d4e] dark:text-[#e4edf8]">
          Career Objective
        </h2>
        <p className="text-[15px] text-[#65748b] dark:text-[#aab8c9]">
          {PORTFOLIO_DATA.careerObjective}
        </p>

        <h2 className="mt-7 mb-4 border-b border-[#e2e9f1] dark:border-[#2c3c50] pb-2.5 font-display text-[19px] font-extrabold leading-[1.3] text-[#142d4e] dark:text-[#e4edf8]">
          Educational Qualification
        </h2>
        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[620px] border-collapse text-sm">
            <thead>
              <tr>
                <th className="border border-[#e2e9f1] dark:border-[#2c3c50] bg-[#142d4e] dark:bg-[#24496c] px-3.5 py-3.5 text-left font-bold text-white">
                  Qualification
                </th>
                <th className="border border-[#e2e9f1] dark:border-[#2c3c50] bg-[#142d4e] dark:bg-[#24496c] px-3.5 py-3.5 text-left font-bold text-white">
                  Institution
                </th>
                <th className="border border-[#e2e9f1] dark:border-[#2c3c50] bg-[#142d4e] dark:bg-[#24496c] px-3.5 py-3.5 text-left font-bold text-white">
                  Year / Status
                </th>
                <th className="border border-[#e2e9f1] dark:border-[#2c3c50] bg-[#142d4e] dark:bg-[#24496c] px-3.5 py-3.5 text-left font-bold text-white">
                  Score
                </th>
              </tr>
            </thead>
            <tbody>
              {PORTFOLIO_DATA.education.map((edu) => (
                <tr key={edu.qualification}>
                  <td className="border border-[#e2e9f1] dark:border-[#2c3c50] px-3.5 py-3.5 align-middle text-[#17243a] dark:text-[#e8eef6]">
                    <span className="block font-bold">{edu.qualification}</span>
                    {edu.specialization && (
                      <span className="text-[#65748b] dark:text-[#aab8c9]">
                        {edu.specialization}
                      </span>
                    )}
                  </td>
                  <td className="border border-[#e2e9f1] dark:border-[#2c3c50] px-3.5 py-3.5 align-middle text-[#17243a] dark:text-[#e8eef6]">
                    {edu.institution}
                  </td>
                  <td className="border border-[#e2e9f1] dark:border-[#2c3c50] px-3.5 py-3.5 align-middle text-[#17243a] dark:text-[#e8eef6] tabular-nums">
                    {edu.status}
                  </td>
                  <td className="border border-[#e2e9f1] dark:border-[#2c3c50] px-3.5 py-3.5 align-middle">
                    <span className="font-bold text-[13px] text-[#147c78] dark:text-[#82ddd2] whitespace-nowrap tabular-nums">
                      {edu.score}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h2 className="mt-7 mb-4 border-b border-[#e2e9f1] dark:border-[#2c3c50] pb-2.5 font-display text-[19px] font-extrabold leading-[1.3] text-[#142d4e] dark:text-[#e4edf8]">
          Technical Skills
        </h2>
        <ul className="flex flex-wrap gap-2.5 list-none p-0 m-0">
          {PORTFOLIO_DATA.technicalSkills.map((skill) => (
            <li
              key={skill}
              className="rounded-[6px] border border-[#e2e9f1] dark:border-[#2c3c50] bg-[#f4f7fb] dark:bg-[#1b2d42] px-3.5 py-1.5 text-[13px] font-semibold text-[#17243a] dark:text-[#e8eef6]"
            >
              {skill}
            </li>
          ))}
        </ul>

        <h2 className="mt-7 mb-4 border-b border-[#e2e9f1] dark:border-[#2c3c50] pb-2.5 font-display text-[19px] font-extrabold leading-[1.3] text-[#142d4e] dark:text-[#e4edf8]">
          Programming Languages &amp; Web Technologies
        </h2>
        <ul className="flex flex-wrap gap-2.5 list-none p-0 m-0">
          {PORTFOLIO_DATA.programmingLanguages.map((lang) => (
            <li
              key={lang}
              className="rounded-[6px] border border-[#e2e9f1] dark:border-[#2c3c50] bg-[#f4f7fb] dark:bg-[#1b2d42] px-3.5 py-1.5 text-[13px] font-semibold text-[#17243a] dark:text-[#e8eef6]"
            >
              {lang}
            </li>
          ))}
        </ul>

        <h2 className="mt-7 mb-4 border-b border-[#e2e9f1] dark:border-[#2c3c50] pb-2.5 font-display text-[19px] font-extrabold leading-[1.3] text-[#142d4e] dark:text-[#e4edf8]">
          Projects
        </h2>
        <ul className="list-disc pl-5 text-[15px] text-[#65748b] dark:text-[#aab8c9] space-y-2">
          {PORTFOLIO_DATA.projects.map((project) => (
            <li key={project}>{project}</li>
          ))}
        </ul>

        <h2 className="mt-7 mb-4 border-b border-[#e2e9f1] dark:border-[#2c3c50] pb-2.5 font-display text-[19px] font-extrabold leading-[1.3] text-[#142d4e] dark:text-[#e4edf8]">
          Achievements
        </h2>
        <ul className="list-disc pl-5 text-[15px] text-[#65748b] dark:text-[#aab8c9] space-y-2">
          {PORTFOLIO_DATA.achievements.map((achievement) => (
            <li key={achievement}>{achievement}</li>
          ))}
        </ul>

        <h2 className="mt-7 mb-4 border-b border-[#e2e9f1] dark:border-[#2c3c50] pb-2.5 font-display text-[19px] font-extrabold leading-[1.3] text-[#142d4e] dark:text-[#e4edf8]">
          Hobbies
        </h2>
        <ul className="list-disc pl-5 text-[15px] text-[#65748b] dark:text-[#aab8c9] space-y-2">
          {PORTFOLIO_DATA.hobbies.map((hobby) => (
            <li key={hobby}>{hobby}</li>
          ))}
        </ul>
      </section>
    </main>
  );
}
