export const certifications = [
  { image: '/images/cert-1.png', name: 'AWS Certified Solutions Architect – Associate', url: 'https://www.credly.com/badges/4c910212-5137-483f-9a0b-72b27e16d0de/public_url' },
  { image: '/images/cert-2.png', name: 'AWS Certified Developer – Associate', url: 'https://www.credly.com/badges/2b44c424-12c9-460e-b9fd-b3ae89fc6680/public_url' },
  { image: '/images/cert-3.png', name: 'AWS Certified SysOps Administrator – Associate', url: 'https://www.credly.com/badges/d34522ba-1749-440b-8611-9bdb3c4cd616' },
  { image: '/images/cert-4.png', name: 'Terraform Certified Associate', url: 'https://www.credly.com/badges/073f5774-b32b-4be6-a31e-fba0b6805ca7/public_url' },
  { image: '/images/cert-5.png', name: 'Snowflake Hands On Essentials – Data Warehouse', url: 'https://www.credly.com/users/macklin-hartley/badges' },
  { image: '/images/cert-6.png', name: 'Certified Kubernetes Application Developer', url: 'https://www.credly.com/badges/d4d158d6-0a00-4c15-9196-ca9857b2a1ed' },
];

export const experience = [
  {
    logo: '/images/exp-logo-7.png',
    company: 'WeMoney',
    roles: 'Principal Engineer (May 2023 – Present)',
    summary: "I joined WeMoney in 2023 and rebuilt its cloud platform. I moved our bank-data environment onto Kubernetes, put all infrastructure under code, cut our databases from 22 to fewer than 8, and set up incident response, on-call and a technical review process the team still uses. WeMoney is the largest aggregator of Consumer Data Right data in Australia, and I took technical ownership of our obligations under it. I also led the integration of a second open banking provider and built the data platform behind the company's daily revenue reporting. I designed and built the backend for BrightMatch, our loan-matching product, and took it from launch in November 2024 to six lending partners by the end of 2025. It uses machine learning models to route each applicant to the lender with the highest chance of approval. In 2026 I designed and built WeMoney Connect, which lets lenders collect an applicant's bank data with consent instead of screen scraping. It reached production in about two weeks and now has around 20 broker and lender partners. I also changed how the team builds software: our engineers now write all code with agents, on a reference architecture and scaffold that raised test coverage significantly. Automated code review cut lead time by 75%, and our rate of change has grown by 600%.",
  },
  {
    logo: '/images/exp-logo-8.png',
    company: 'Virtual Gaming Worlds',
    roles: 'Engineering Manager (March 2021 – March 2023)\nSenior Software Engineer (Jun 2019 – March 2021)\nSoftware Engineer (May 2018 – Jun 2019)',
    summary: "I joined VGW in 2018 and was a founding member of two of its platform teams. I started on the back-office team, where I introduced event sourcing and hexagonal architecture. I then became the first engineer on the central payments platform, which we built from the ground up to be event sourced and highly reliable; it grew to process more than US$10 billion in payments a year. We were also one of the first teams in Australia to run on Amazon EKS, early enough that AWS took notice. Later, as Engineering Manager, I founded the marketing technology team and led up to six engineers while also designing and building its central data platform. The platform processes more than 3 million events a minute and uses them to drive player retention.",
  },
  {
    logo: '/images/exp-logo-9.png',
    company: 'Cash Converters',
    roles: 'Software Developer (September 2016 – May 2018)',
    summary: "At Cash Converters I first built lending tools for in-store personal loans and car loans. I then joined the team that rebuilt the online lending platform. It collected each applicant's bank transactions through bank-data aggregation, sorted them into categories and worked out income and expenses to support the lending decision.",
  },
  {
    logo: '/images/exp-logo-10.png',
    company: 'NEC Australia',
    roles: 'Software Developer (September 2012 – September 2016)',
    summary: "NEC is a consultancy, so I worked across several client projects. For the Department of Water, I designed and built an online platform for applications to use groundwater. It replaced paper forms and is in use across Western Australia. I also worked on the team that supported St John Ambulance as it rolled out iPads to paramedics in ambulances across the state, a project Apple featured as a case study.",
  },
];
