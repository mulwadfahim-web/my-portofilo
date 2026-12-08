export type PageRoute = 'home' | 'resume' | 'biodata';

export interface EducationEntry {
  qualification: string;
  specialization?: string;
  institution: string;
  status: string;
  score: string;
}

export interface BiodataRow {
  label: string;
  value: string;
  href?: string;
}

export const PORTFOLIO_DATA = {
  brandInitials: 'MF',
  fullName: 'MD Fahim M Mulwad',
  firstName: 'MD Fahim',
  lastName: 'M Mulwad',
  role: 'Computer Science & Engineering Student',
  college: 'Jain College of Engineering',
  degree: 'B.E. Computer Science Engineering',
  currentYear: '3rd Year',
  shortYear: '3rd',
  cgpa: '8.7',
  expectedGraduation: '2028',
  location: 'Hubli, Karnataka, India',
  place: 'Hubli',
  email: 'mulwadfahim@gmail.com',
  phone: '8217833950',
  portraitUrl: '/assets/aistudio/WhatsApp_Image_2026-12-08_at_2.19.37_PM_44efeed0.jpeg',
  intro:
    'I am a 3rd-year B.E. Computer Science Engineering student at Jain College of Engineering, Hubli, interested in software development, modern web technologies, and building useful digital solutions.',
  finePrint: '*As provided for the B.E. programme through the current year.',
  availabilityCaption: 'Open to learning & opportunities',
  aboutWebsiteHeading: 'A little about me, my skills and my journey.',
  aboutWebsiteBody:
    'This website brings together my resume, educational qualifications and personal bio-data in one place. Use the navigation above to explore each section.',
  careerObjective:
    'Motivated 3rd-year B.E. Computer Science Engineering student seeking an opportunity to build a career as a Software Engineer or Full Stack Developer, applying strong programming fundamentals, problem-solving abilities and technical knowledge while continuously learning and contributing to innovative software solutions.',
  education: [
    {
      qualification: 'B.E.',
      specialization: 'Computer Science Engineering',
      institution: 'Jain College of Engineering',
      status: 'Pursuing – 3rd Year',
      score: '8.7 CGPA',
    },
    {
      qualification: 'PUC',
      institution: 'Sharada PU Science College',
      status: '2024',
      score: '88%',
    },
    {
      qualification: 'SSLC',
      institution: "St. Anne's Lions School",
      status: '2022',
      score: '90%',
    },
  ] as EducationEntry[],
  technicalSkills: [
    'Full Stack Development',
    'Object-Oriented Programming',
    'Database Management (SQL)',
    'Data Structures & Algorithms',
  ],
  programmingLanguages: ['C', 'Java', 'Python', 'HTML', 'CSS', 'JavaScript'],
  projects: [
    'Campus Connect – Student Academic & Event Portal',
    'Personal Portfolio & Bio-data Website',
    'Library Management System (Java & SQL)',
  ],
  achievements: [
    'Consistent academic performance with an 8.7 CGPA in B.E. Computer Science Engineering.',
    'Participated in inter-collegiate coding competitions and hackathons.',
    'Completed hands-on Web Development and Core Java workshops.',
  ],
  hobbies: [
    'Coding & Exploring New Technologies',
    'Reading Books',
    'Listening to Music',
  ],
  biodataRows: [
    { label: 'Name', value: 'MD Fahim M Mulwad' },
    { label: 'Date of Birth', value: '20-01-2006' },
    { label: 'Gender', value: 'Male' },
    { label: 'Nationality', value: 'Indian' },
    { label: 'Languages Known', value: 'Kannada, Hindi, English' },
    { label: 'College', value: 'Jain College of Engineering' },
    { label: 'Degree', value: 'B.E. Computer Science Engineering (3rd Year)' },
    { label: 'Hobbies', value: 'Coding, Reading Books, Listening to Music' },
    { label: 'Address', value: 'Hubli, Karnataka, India' },
    { label: 'Email', value: 'mulwadfahim@gmail.com', href: 'mailto:mulwadfahim@gmail.com' },
    { label: 'Phone', value: '8217833950', href: 'tel:8217833950' },
  ] as BiodataRow[],
  declaration:
    'I hereby declare that the information provided above is true and correct to the best of my knowledge and belief.',
};
