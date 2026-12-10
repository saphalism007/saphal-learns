/*
  The owner's professional details, built into the app so every new device,
  and every reset, starts with them filled in. Public, professional details
  only: the same facts published on casaphalmaharjan.com.np and in Saphal Hub's
  firm settings. Identity numbers and private details never belong here,
  because this repository is public.

  Edit here to change the built-in details. What you type in Settings always
  wins over these.
*/
export const OWNER = {
  name: 'Saphal Maharjan',
  title: 'Chartered Accountant, Proprietor',
  firm: 'Saphal & Associates, Chartered Accountants',
  qualifications: 'Chartered Accountant, qualified through ICAI (India) and ICAN (Nepal)',
  city: 'Kathmandu',
  country: 'Nepal',
  yearsExperience: 8,
  staff: 6,
  email: 'saphalandassociates@gmail.com',
  website: 'https://casaphalmaharjan.com.np',
  linkedin: 'https://www.linkedin.com/in/ca-saphal-maharjan-986265170/',
  phone: '+977-9861117529',
  languages: 'English, Nepali, Newari, Hindi, French',
  summary:
    'Chartered Accountant with eight years of experience in accounting, audit and financial analysis across NGOs and INGOs, hydropower, manufacturing, trading, banks and financial institutions, insurance, hospitality and education. Proprietor of Saphal & Associates, Chartered Accountants, and founder of Saphal Consulting Services, providing audit, accounting, tax, compliance and bookkeeping services.',
};

/** Text fields filled from OWNER on existing installs where they are still empty. */
export const OWNER_TEXT_FIELDS = ['name', 'title', 'firm', 'qualifications', 'city', 'country', 'email', 'website', 'linkedin', 'phone', 'languages', 'summary'] as const;
