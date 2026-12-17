export type PublicationCategory = 'journal' | 'preprint' | 'conference' | 'thesis';

export interface Publication {
  id: string;
  category: PublicationCategory;
  authors: string;
  year: number;
  title: string;
  venue: string;
  details?: string;
  citations?: number;
  doi?: string;
  note?: string;
  orderIndex: number;
}

export interface ResearchMetric {
  label: string;
  value: string;
  context: string;
}

export interface ResearchTrack {
  index: string;
  title: string;
  affiliation: string;
  summary: string;
  highlights: string[];
}

export interface GrantItem {
  acronym: string;
  funder: string;
  title: string;
  role: string;
  status: 'Awarded' | 'In preparation' | 'Seal of Excellence' | 'Under evaluation' | 'Not funded';
  kind: 'funded' | 'proposal';
  periodOrScope: string;
  description?: string;
}

export interface Appointment {
  role: string;
  organization: string;
  department: string;
  location: string;
  period: string;
  employmentType: string;
  current?: boolean;
  bullets: string[];
}

export interface Secondment {
  host: string;
  location: string;
  focus: string;
  period: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  detail: string;
}

export interface CourseEvaluation {
  course: string;
  level: string;
  respondents: number;
  score: number;
}

export interface SupervisedThesis {
  title: string;
  student: string;
  period: string;
  publishedVenue?: string;
}

export interface ReferencePerson {
  name: string;
  title: string;
  institution: string;
  email: string;
}

export const CV_PDF_URL = `${import.meta.env.BASE_URL}assets/aistudio/A_Muhammad_Awais_Sattar_CV_540388b0.pdf`;

export const PROFILE = {
  name: 'Muhammad Awais Sattar',
  credential: 'PhD',
  fullName: 'Muhammad Awais Sattar, PhD',
  disciplines: [
    'Sensing and Non-Destructive Testing',
    'Signal Processing',
    'Applied Artificial Intelligence',
  ],
  currentRole: 'Postdoctoral Researcher, Automatic Control',
  department: 'Department of Computer Science, Electrical and Space Engineering',
  institution: 'Luleå University of Technology',
  location: 'Assistentvägen, Luleå, Sweden',
  phone: '+46 76 443 0997',
  emailAcademic: 'muhammad.awais.sattar@associated.ltu.se',
  emailPersonal: 'awaissattarch@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/muhammad-awais-sattar-ph-d-98191a7b',
  linkedinHandle: 'linkedin.com/in/muhammad-awais-sattar-ph-d-98191a7b',
  scholarUrl: 'https://scholar.google.com/citations?user=09S73QcAAAAJ',
  scholarId: '09S73QcAAAAJ',
  memberships: 'Member IEEE and (ISC)²',
  summaryParagraphs: [
    'Measurement scientist working at the intersection of physical sensing and data-driven modelling. My research develops non-invasive sensors—principally ultrasonic, air-coupled acoustic, and electrical tomographic—together with the signal processing and machine learning that turn their raw waveforms into decisions. Applications range from real-time control of industrial multiphase separators to early detection of water stress in living crops.',
    'Following my doctorate inside TOMOCON, the Marie Skłodowska-Curie European Training Network on smart tomographic sensors across seven partner institutions in five countries, I hold a full-time postdoctoral position at Luleå University of Technology funded by Kempestiftelserna. I am actively building an independent research line around ultrasonic plant sensing—spanning an ERC Starting Grant proposal in preparation, an MSCA Seal of Excellence, and applications under evaluation at Formas and Vetenskapsrådet.',
  ],
};

export const RESEARCH_METRICS: ResearchMetric[] = [
  {
    label: 'Total citations',
    value: '590',
    context: '580 received since 2021 · Google Scholar, Sep 2026',
  },
  {
    label: 'h-index',
    value: '10',
    context: 'Annual citation rate rising over last two years',
  },
  {
    label: 'i10-index',
    value: '10',
    context: 'Ten works with ten or more citations',
  },
  {
    label: 'Peer-reviewed articles',
    value: '21',
    context: 'Plus 3 conference papers, 1 preprint, 2 theses',
  },
  {
    label: 'Countries collaborated in',
    value: '8',
    context: 'Sweden, Poland, Netherlands, Germany, Finland, Spain, Brazil, Pakistan',
  },
];

export const RESEARCH_TRACKS: ResearchTrack[] = [
  {
    index: '01',
    title: 'Air-Coupled Ultrasonic Plant Sensing',
    affiliation: 'Luleå University of Technology · Kempestiftelserna JCSMK24-0080',
    summary:
      'Extending non-invasive acoustic sensing to living crops that lack thickness resonances, converting raw 250–900 kHz waveforms into repeatable physiological state variables.',
    highlights: [
      'First non-resonant air-coupled ultrasonic characterisation of hydration dynamics in potato leaves, locating the turgor loss transition within 2.5% RWC of destructive pressure–volume reference curves (sigmoid fits R² = 0.968 to 0.997 across 17 leaves and three experimental rounds).',
      'Lead author of the first systematic review of ultrasound monitoring in agriculture (Frontiers in Plant Science, 2025).',
      'Coordinating international collaboration across CSIC Madrid (ITEFI), EEAD-CSIC and CITA in Zaragoza, and the Swedish University of Agricultural Sciences (SLU).',
    ],
  },
  {
    index: '02',
    title: 'Smart Process Tomography & Industrial Control',
    affiliation: 'TOMOCON H2020 ETN · PREDIT (Kuopio, Finland)',
    summary:
      'Electrical resistance and capacitance tomography paired with fast reconstruction algorithms, digital twins, and closed-loop sensor-to-controller architectures.',
    highlights: [
      'Delivered the first demonstrated proof of concept for tomography-driven real-time control of a gas–liquid inline swirl separator—a flagship result of the H2020 TOMOCON network.',
      'Developed fast resistivity-based reconstruction algorithms and parametric capacitive imaging of swirling two-phase flows.',
      'Built a predictive sensor digital twin and full-stack measurement software from acquisition to production deployment for industrial tomographic sensing at PREDIT.',
    ],
  },
  {
    index: '03',
    title: 'Non-Destructive Food Quality & Applied AI',
    affiliation: 'Norrbotten Regional Industry · Interdisciplinary Machine Learning',
    summary:
      'Connecting physical sensing with modern machine learning, computer vision, and augmented reality for regional food quality, cyber-physical resilience, and education.',
    highlights: [
      'Non-destructive classification and quality assessment of reindeer meat (Frontiers in Animal Science, 2026), linking sensing technology with food quality and Norrbotten regional industry.',
      'High-impact work on industrial applications of large language models (Scientific Reports, 2025; 303 citations) and privacy-preserving federated learning & liquid neural networks.',
      'Applied augmented reality systems for minimally invasive spine surgery and secondary biology education.',
    ],
  },
];

export const GRANTS_AND_FUNDING: GrantItem[] = [
  {
    acronym: 'JCSMK24-0080',
    funder: 'Kempestiftelserna',
    title: 'Ultrasonic Sensing for Plant Water Status',
    role: 'Lead Postdoctoral Researcher (PI: Prof. Dina Shona Laila)',
    status: 'Awarded',
    kind: 'funded',
    periodOrScope: '2025 – Present · Luleå University of Technology',
    description:
      'Funds full-time postdoctoral appointment and the associated experimental programme in air-coupled ultrasonic precision agriculture.',
  },
  {
    acronym: 'TOMOCON (H2020)',
    funder: 'European Commission · Marie Skłodowska-Curie Actions',
    title: 'Smart Tomographic Sensors for Advanced Industrial Process Control',
    role: 'Early-Stage Researcher Fellow',
    status: 'Awarded',
    kind: 'funded',
    periodOrScope: '2018 – 2022 · €3,200/month (3 years)',
    description:
      'Competitively awarded three-year European Training Network fellowship spanning seven partner institutions across five countries.',
  },
  {
    acronym: 'MS Merit Scholarship',
    funder: 'Rochester Institute of Technology',
    title: 'Master of Science Merit Scholarship',
    role: 'Scholarship Recipient',
    status: 'Awarded',
    kind: 'funded',
    periodOrScope: '2015 – 2017 · Dubai, UAE',
  },
  {
    acronym: 'ACUMEN',
    funder: 'European Research Council · Starting Grant 2027',
    title: 'Hearing the Mechanical Memory of Drought in a Living Plant',
    role: 'Sole Principal Investigator · Host: Luleå University of Technology',
    status: 'In preparation',
    kind: 'proposal',
    periodOrScope: '60 months · Panel PE7 primary, LS9 secondary',
    description:
      'Turns the turgor loss point from a destructive endpoint into a repeatable state variable measurable in a single living plant.',
  },
  {
    acronym: 'SYMBIOSIS',
    funder: 'European Commission · Marie Skłodowska-Curie Actions',
    title: 'Synergistic Multi-Modal Biosensing and Intelligent Irrigation System',
    role: 'Principal Fellow Applicant',
    status: 'Seal of Excellence',
    kind: 'proposal',
    periodOrScope: 'Awarded the MSCA Seal of Excellence',
  },
  {
    acronym: 'PLANT-SENSE',
    funder: 'Formas Career Grant for Early-Career Researchers 2026',
    title: 'Early Diagnosis of Plant Stress and Pests Using Non-Destructive Sensing',
    role: 'Principal Investigator Applicant',
    status: 'Under evaluation',
    kind: 'proposal',
    periodOrScope: '2026 Call · Swedish Research Council for Sustainable Development',
  },
  {
    acronym: 'SENSAPLANT',
    funder: 'Vetenskapsrådet (Swedish Research Council)',
    title: 'Innovative Smart Sensing Technology for Plant Health Monitoring',
    role: 'Co-investigator (PI: Prof. Dina Shona Laila)',
    status: 'Under evaluation',
    kind: 'proposal',
    periodOrScope: 'National Research Grant Application',
  },
  {
    acronym: 'Phy2Bio',
    funder: 'Novo Nordisk Foundation · Emerging Investigator 2026',
    title: 'Ultrasound and Hyperspectral Based Plant Health Diagnostic Synergy between Physics and Biology for Sustainable Agriculture',
    role: 'Principal Investigator Applicant',
    status: 'Not funded',
    kind: 'proposal',
    periodOrScope: '2026 Call',
  },
];

export const TECHNICAL_COMPETENCE = [
  {
    domain: 'Sensing and Instrumentation',
    skills:
      'Air-coupled and non-resonant ultrasonic transmission (250 to 900 kHz, PZT-5A 1–3 composite transducers) · electrical resistance and capacitance tomography · pulser and receiver electronics, digital oscilloscopes and DAQ chains · experimental design, calibration and phantom validation including 3D-printed phantoms',
  },
  {
    domain: 'Signal and Image Processing',
    skills:
      'Time-domain and frequency-domain feature extraction, DFT and spectral analysis, cross-correlation time-of-flight estimation, gating and windowing, transmission and attenuation coefficients, tomographic image reconstruction, inverse problems and data reduction',
  },
  {
    domain: 'Modelling and AI',
    skills:
      'Digital twins and physical system modelling · non-linear curve fitting and uncertainty quantification with bootstrap confidence intervals · classical machine learning, deep learning, federated learning and liquid neural networks · computer vision and object detection with YOLO',
  },
  {
    domain: 'Control Engineering',
    skills:
      'PID, fuzzy logic and adaptive fuzzy control · closed-loop process control driven by tomographic measurement · system modelling and simulation',
  },
  {
    domain: 'Software and Pipelines',
    skills:
      'Python · MATLAB and Simulink · C++ · SQL · Git · full-stack application development and deployment · augmented and virtual reality development · reproducible analysis pipelines',
  },
];

export const PUBLICATIONS: Publication[] = [
  // Peer-reviewed journal articles (J1–J21)
  {
    id: 'J1',
    category: 'journal',
    authors: 'Raza, M., Jahangir, Z., Riaz, M. B., Saeed, M. J. & Sattar, M. A.',
    year: 2025,
    title: 'Industrial applications of large language models',
    venue: 'Scientific Reports',
    details: '15(1), 13755',
    citations: 303,
    orderIndex: 1,
  },
  {
    id: 'J2',
    category: 'journal',
    authors: 'Raza, M., Saeed, M. J., Riaz, M. B. & Sattar, M. A.',
    year: 2024,
    title: 'Federated learning for privacy-preserving intrusion detection in software-defined networks',
    venue: 'IEEE Access',
    details: '12, 69551–69567',
    citations: 69,
    orderIndex: 2,
  },
  {
    id: 'J3',
    category: 'journal',
    authors: 'Fareed, M., Fatima, M., Uddin, J., Ahmed, A. & Sattar, M. A.',
    year: 2025,
    title: 'A systematic review of ethical considerations of large language models in healthcare and medicine',
    venue: 'Frontiers in Digital Health',
    details: '7, 1653631',
    citations: 54,
    orderIndex: 3,
  },
  {
    id: 'J4',
    category: 'journal',
    authors: 'Sattar, M. A., Maqbool, M. U., Zakir, F. & Billah, M.',
    year: 2025,
    title: 'Enhancing student engagement through augmented reality in secondary biology education',
    venue: 'Frontiers in Education',
    details: '10, 1628004',
    citations: 26,
    orderIndex: 4,
  },
  {
    id: 'J5',
    category: 'journal',
    authors: 'Sattar, M. A., Garcia, M. M., Banasiak, R., Portela, L. M. & Babout, L.',
    year: 2020,
    title: 'Electrical resistance tomography for control applications: quantitative study of the gas–liquid distribution inside a cyclone',
    venue: 'Sensors',
    details: '20(21), 6069',
    citations: 20,
    orderIndex: 5,
  },
  {
    id: 'J6',
    category: 'journal',
    authors: 'Sahovic, B., Atmani, H., Sattar, M. A., Garcia, M. M., Schleicher, E., Legendre, D. et al.',
    year: 2020,
    title: 'Controlled inline fluid separation based on smart process tomography sensors',
    venue: 'Chemie Ingenieur Technik',
    details: '92(5), 554–563',
    citations: 18,
    orderIndex: 6,
  },
  {
    id: 'J7',
    category: 'journal',
    authors: 'Garcia, M. M., Sahovic, B., Sattar, M. A., Atmani, H., Schleicher, E., Hampel, U. et al.',
    year: 2020,
    title: 'Control of a gas–liquid inline swirl separator based on tomographic measurements',
    venue: 'IFAC-PapersOnLine',
    details: '53(2), 11483–11490',
    citations: 13,
    orderIndex: 7,
  },
  {
    id: 'J8',
    category: 'journal',
    authors: 'Sattar, M. A. & Laila, D. S.',
    year: 2025,
    title: 'A review of ultrasound monitoring applications in agriculture',
    venue: 'Frontiers in Plant Science',
    details: '16, 1620868',
    citations: 12,
    note: 'First systematic review for the field',
    orderIndex: 8,
  },
  {
    id: 'J9',
    category: 'journal',
    authors: 'Sattar, M. A., Garcia, M. M., Portela, L. M. & Babout, L.',
    year: 2022,
    title: 'A fast electrical resistivity-based algorithm to measure and visualize two-phase swirling flows',
    venue: 'Sensors',
    details: '22(5), 1834',
    citations: 11,
    orderIndex: 9,
  },
  {
    id: 'J10',
    category: 'journal',
    authors: 'Rao, G., Sattar, M. A., Wajman, R. & Jackowska-Strumiłło, L.',
    year: 2021,
    title: 'Quantitative evaluations with 2D electrical resistance tomography in low-conductivity solutions using 3D-printed phantoms and sucrose crystal agglomerate assessments',
    venue: 'Sensors',
    details: '21(2), 564',
    citations: 10,
    orderIndex: 10,
  },
  {
    id: 'J11',
    category: 'journal',
    authors: 'Garcia, M. M., Sattar, M. A., Atmani, H., Legendre, D., Babout, L., Schleicher, E. et al.',
    year: 2022,
    title: 'Towards tomography-based real-time control of multiphase flows: a proof of concept in inline fluid separation',
    venue: 'Sensors',
    details: '22(12), 4443',
    citations: 9,
    orderIndex: 11,
  },
  {
    id: 'J12',
    category: 'journal',
    authors: 'Sattar, M. A. & Ismail, A.',
    year: 2017,
    title: 'Modeling and fuzzy logic control of a quadrotor UAV',
    venue: 'International Research Journal of Engineering and Technology',
    details: '4(8), 1–5',
    citations: 9,
    orderIndex: 12,
  },
  {
    id: 'J13',
    category: 'journal',
    authors: 'Islam, A., Bukhari, F., Sattar, M. A. & Kashif, A.',
    year: 2024,
    title: "Determining students' online academic performance using machine learning techniques",
    venue: 'Informatyka, Automatyka, Pomiary w Gospodarce i Ochronie Środowiska',
    details: '14(3)',
    citations: 7,
    orderIndex: 13,
  },
  {
    id: 'J14',
    category: 'journal',
    authors: 'Sattar, M. A., Wrasse, A. N., Morales, R. E. M., Pipa, D. R., Banasiak, R., da Silva, M. J. & Babout, L.',
    year: 2020,
    title: 'Multichannel capacitive imaging of gas vortex in swirling two-phase flows using parametric reconstruction',
    venue: 'IEEE Access',
    details: '8, 69557–69565',
    citations: 7,
    orderIndex: 14,
  },
  {
    id: 'J15',
    category: 'journal',
    authors: 'Sattar, M. A. & Ismail, A.',
    year: 2017,
    title: 'PID control of a quadrotor UAV',
    venue: 'International Research Journal of Engineering and Technology',
    details: '4(8)',
    citations: 7,
    orderIndex: 15,
  },
  {
    id: 'J16',
    category: 'journal',
    authors: 'Shahzad, S., Sattar, M. A., Malik, F. N., Aqib, M. & Sattar, A.',
    year: 2025,
    title: 'Data-driven insights into predictors of stress and sleep health among Pakistani healthcare workers under rotational shifts',
    venue: 'Scientific Reports',
    details: '15(1), 41468',
    citations: 3,
    orderIndex: 16,
  },
  {
    id: 'J17',
    category: 'journal',
    authors: 'Aslam, I., Saeed, M. J., Jahangir, Z., Zafar, K. & Sattar, M. A.',
    year: 2024,
    title: 'Affordable augmented reality for spine surgery: an empirical investigation into improving visualization and surgical accuracy',
    venue: 'Informatyka, Automatyka, Pomiary w Gospodarce i Ochronie Środowiska',
    details: '14(4)',
    citations: 2,
    orderIndex: 17,
  },
  {
    id: 'J18',
    category: 'journal',
    authors: 'Ghoul, A., Sattar, M. A., Adoul, M. A., Sadki, O. & Djeffal, S.',
    year: 2026,
    title: 'Obstacle-aware inverse kinematics of variable-length continuum robots via teaching–learning-based optimization with experimental validation',
    venue: 'Scientific Reports',
    citations: 1,
    orderIndex: 18,
  },
  {
    id: 'J19',
    category: 'journal',
    authors: 'Raza, M., Sattar, M. A., Jahangir, Z. & Billah, M.',
    year: 2026,
    title: 'Liquid neural networks for adaptive DDoS detection in IoT and SDN environments',
    venue: 'Scientific Reports',
    details: '16(1), 26053',
    orderIndex: 19,
  },
  {
    id: 'J20',
    category: 'journal',
    authors: 'Sattar, M. A., Elragal, A., Ojala, M., Kumpulainen, J. & Laila, D. S.',
    year: 2026,
    title: 'Reindeer meat classification and quality assessment: traditional and emerging technologies',
    venue: 'Frontiers in Animal Science',
    details: '7, 1846088',
    orderIndex: 20,
  },
  {
    id: 'J21',
    category: 'journal',
    authors: 'Sattar, M. A. & Ismail, A.',
    year: 2017,
    title: 'Quadrotor control using adaptive fuzzy PD technique',
    venue: 'International Research Journal of Engineering and Technology',
    details: '4(8)',
    orderIndex: 21,
  },
  // Preprints and manuscripts under review (P1)
  {
    id: 'P1',
    category: 'preprint',
    authors: 'Sattar, M. A., Gómez Álvarez-Arenas, T. E., Gil-Pelegrín, E., Sancho-Knapik, D., Ninkovic, V. & Laila, D. S.',
    year: 2026,
    title: 'Non-resonant air-coupled ultrasound for quantifying leaf hydration dynamics and turgor loss in potato leaves',
    venue: 'Research Square preprint',
    doi: '10.21203/rs.3.rs-8355261/v1',
    note: 'Manuscript under review',
    orderIndex: 22,
  },
  // Peer-reviewed conference contributions (C1–C3)
  {
    id: 'C1',
    category: 'conference',
    authors: 'Rao, G., Jackowska-Strumiłło, L., Sattar, M. A. & Wajman, R.',
    year: 2019,
    title: 'Application of the 2D-ERT to evaluate phantom circumscribed regions in various sucrose solution concentrations',
    venue: 'International Interdisciplinary PhD Workshop (IIPhDW)',
    details: 'pp. 34–38',
    citations: 8,
    note: 'Best Paper Award',
    orderIndex: 23,
  },
  {
    id: 'C2',
    category: 'conference',
    authors: 'Sattar, M. A. & Babout, L.',
    year: 2021,
    title: 'Towards combination of data reduction and augmented reality for online and on-site ERT-based monitoring of inline separation',
    venue: '10th World Congress on Industrial Process Tomography (WCIPT10)',
    orderIndex: 24,
  },
  {
    id: 'C3',
    category: 'conference',
    authors: 'Sattar, M. A., Garcia, M. M., Banasiak, R., Portela, L. M. & Babout, L.',
    year: 2020,
    title: 'Scaling of electrical resistance tomography data of swirled liquid–gas separation using fast camera imaging',
    venue: 'Wirtualne Sympozjum Środowiskowe PTZE',
    details: 'pp. 2–4',
    orderIndex: 25,
  },
  // Theses (T1–T2)
  {
    id: 'T1',
    category: 'thesis',
    authors: 'Sattar, M. A.',
    year: 2022,
    title: 'Tomography-based approaches for process visualization and control: exemplary case of inline fluid separation',
    venue: 'Doctoral thesis, Lodz University of Technology',
    doi: '10.13140/RG.2.2.11963.80161',
    orderIndex: 26,
  },
  {
    id: 'T2',
    category: 'thesis',
    authors: 'Sattar, M. A.',
    year: 2017,
    title: 'Adaptive fuzzy control of quadrotor',
    venue: "Master's thesis, Rochester Institute of Technology",
    orderIndex: 27,
  },
];

export const APPOINTMENTS: Appointment[] = [
  {
    role: 'Postdoctoral Researcher, Automatic Control',
    organization: 'Luleå University of Technology',
    department: 'Department of Computer Science, Electrical and Space Engineering',
    location: 'Luleå, Sweden',
    period: 'Feb 2025 – Present',
    employmentType: 'Full time',
    current: true,
    bullets: [
      'Lead the experimental and analytical work on ultrasonic sensing for precision agriculture within Kempestiftelserna project JCSMK24-0080 (PI: Prof. Dina Shona Laila). Conceived study design, ran analysis, and authored resulting publications.',
      'Produced the first non-resonant air-coupled ultrasonic characterisation of hydration dynamics in potato leaves; all four acoustic indicators located turgor loss within 2.5% RWC of pressure–volume reference (sigmoid fits R² = 0.968–0.997 across 17 leaves and three experimental rounds).',
      'Established and coordinate international collaboration with CSIC Madrid (ITEFI), EEAD-CSIC and CITA in Zaragoza, and the Swedish University of Agricultural Sciences (SLU).',
      'Lead a second research track on non-destructive classification and quality assessment of reindeer meat, linking sensing technology, food quality, and Norrbotten regional industry.',
      'Authored the first systematic review of ultrasound monitoring in agriculture (Frontiers in Plant Science, 2025) and mentor doctoral and master’s students in research methods.',
    ],
  },
  {
    role: 'Consultant, Process Tomography',
    organization: 'PREDIT (Intelligent Process Tomography)',
    department: 'Applied Sensor Physics & Measurement Software',
    location: 'Kuopio, Finland',
    period: 'May 2026 – Present',
    employmentType: 'Hybrid, on demand',
    current: true,
    bullets: [
      'Conduct applied research on industrial tomographic sensing products covering both sensor physics and software architecture.',
      'Built a digital twin of the sensor system providing predictive insight ahead of hardware iteration, and delivered accompanying full-stack measurement software from acquisition to production deployment.',
    ],
  },
  {
    role: 'Assistant Professor & Program In-charge',
    organization: 'Riphah International University',
    department: 'Faculty of Computing · Data Science & Computer Graphics & Visualisation',
    location: 'Lahore, Pakistan',
    period: 'Oct 2022 – Jan 2025',
    employmentType: 'Full time',
    bullets: [
      'Held programme leadership for Data Science and Computer Graphics & Visualisation degrees covering curriculum design, teaching allocation, quality assurance, and accreditation.',
      'Head of the departmental Quality Circle for Artificial Intelligence and Mathematics; founded and ran the biannual programming competition.',
      'Supervised seven MSc theses to completion (three published in peer-reviewed venues with student as first author) and mentored ten BSc final-year projects.',
      'Taught ten distinct courses from first-year undergraduate to doctoral level, sustaining a 4.74 out of 5.00 mean student evaluation across nine cohorts.',
    ],
  },
  {
    role: 'Head of Department, Computer Science',
    organization: 'Fazaia College of Education for Women',
    department: 'Department of Computer Science',
    location: 'Lahore, Pakistan',
    period: 'Jul 2022 – Jun 2023',
    employmentType: 'Full time to Oct 2022, part time thereafter',
    bullets: [
      'Led a department of 7 faculty members serving approximately 350 students with responsibility for staffing, timetabling, assessment standards, and curriculum oversight.',
    ],
  },
  {
    role: 'Marie Skłodowska-Curie Early-Stage Researcher',
    organization: 'Lodz University of Technology (TOMOCON H2020 ETN)',
    department: 'Institute of Applied Computer Science',
    location: 'Lodz, Poland',
    period: 'Apr 2018 – Apr 2022',
    employmentType: 'Full time',
    bullets: [
      'Doctoral research on electrical resistance and capacitance tomography for gas–liquid inline separation; developed fast resistivity-based reconstruction algorithms, parametric capacitive imaging of swirling flows, and the sensor-to-controller chain for closed-loop control.',
      'Delivered a demonstrated proof of concept for tomography-driven real-time control of a multiphase separator—a first for the field and one of the network’s flagship results.',
      'Completed five international research secondments across four countries, each resulting in a joint publication.',
    ],
  },
  {
    role: 'University Teaching Assistant',
    organization: 'Rochester Institute of Technology',
    department: 'Electrical Engineering and Mathematics',
    location: 'Dubai, United Arab Emirates',
    period: 'Jan 2015 – Jan 2016',
    employmentType: 'Full time',
    bullets: [
      'Taught and supported laboratory and tutorial instruction in Control Systems, Programming, and Introduction to Programming.',
    ],
  },
  {
    role: 'Earlier Engineering Roles',
    organization: 'Intech Process Automation & Creative Engineers',
    department: 'Industrial Automation & Energy Metering',
    location: 'Lahore, Pakistan',
    period: '2013 – 2015',
    employmentType: 'Trainee Engineer & Intern',
    bullets: [
      'Trainee Design and Application Engineer, Intech Process Automation (Dec 2014 – Jan 2015): Human-machine interface (HMI) development for industrial process automation systems.',
      'Engineering Intern, Creative Engineers (Jun 2013 – Jul 2013): Energy meter manufacturing and supply line engineering.',
    ],
  },
];

export const SECONDMENTS: Secondment[] = [
  {
    host: 'Technical University of Delft',
    location: 'Delft, Netherlands',
    focus: 'Multiphase flow physics and tomographic control',
    period: 'Oct – Dec 2020',
  },
  {
    host: 'Federal University of Technology, Paraná',
    location: 'Curitiba, Brazil',
    focus: 'Capacitive sensing and parametric reconstruction',
    period: 'Oct – Dec 2019',
  },
  {
    host: 'Helmholtz-Zentrum Dresden-Rossendorf & Teletronic',
    location: 'Dresden, Germany',
    focus: 'Wire-mesh and reference sensing instrumentation',
    period: 'Mar – May 2019',
  },
  {
    host: 'Rocsole Ltd',
    location: 'Kuopio, Finland',
    focus: 'Industrial deployment of tomographic sensors',
    period: 'Aug – Sep 2018',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'PhD, Applied Computer Science and Telecommunication',
    institution: 'Lodz University of Technology, Poland',
    period: '2018 – 2022',
    detail:
      'Thesis: Tomography-based approaches for process visualization and control: exemplary case of inline fluid separation',
  },
  {
    degree: 'MSc, Electrical Engineering',
    institution: 'Rochester Institute of Technology, Dubai',
    period: '2015 – 2017',
    detail: 'Thesis: Adaptive fuzzy control of quadrotor · Master of Science Merit Scholarship',
  },
  {
    degree: 'BSc, Electrical (Computer) Engineering',
    institution: 'COMSATS Institute of Information Technology, Pakistan',
    period: '2010 – 2014',
    detail: 'Awarded Bronze Medal for academic distinction',
  },
];

export const HONOURS: { title: string; issuer: string; year: string }[] = [
  {
    title: 'MSCA Seal of Excellence',
    issuer: 'European Commission · SYMBIOSIS proposal',
    year: '2025',
  },
  {
    title: 'Best Paper Award',
    issuer: 'International Interdisciplinary PhD Workshop (IIPhDW), Wismar, Germany',
    year: '2019',
  },
  {
    title: 'Marie Skłodowska-Curie Research Fellowship',
    issuer: 'European Commission · H2020 TOMOCON (€3,200/mo, 3 years)',
    year: '2018',
  },
  {
    title: 'Master of Science Merit Scholarship',
    issuer: 'Rochester Institute of Technology, Dubai',
    year: '2015',
  },
  {
    title: 'Bronze Medal, BSc Electrical (Computer) Engineering',
    issuer: 'COMSATS Institute of Information Technology',
    year: '2014',
  },
];

export const COURSE_EVALUATIONS: CourseEvaluation[] = [
  { course: 'Introduction to ICT', level: 'BSc', respondents: 1, score: 5.0 },
  { course: 'Research Methodology', level: 'BSc and MSc', respondents: 9, score: 4.96 },
  { course: 'Programming Fundamentals', level: 'BSc', respondents: 4, score: 4.84 },
  { course: 'Advanced Research Methodology', level: 'PhD', respondents: 4, score: 4.75 },
  { course: 'Introduction to ICT (BSCS-1A)', level: 'BSc', respondents: 33, score: 4.72 },
  { course: 'Research Methods', level: 'MSc', respondents: 12, score: 4.7 },
  { course: 'Computer Vision', level: 'BSc and MSc', respondents: 31, score: 4.7 },
  { course: 'Introduction to ICT (BSCS-1B)', level: 'BSc', respondents: 2, score: 4.53 },
  { course: 'Introduction to ICT (repeat cohort)', level: 'BSc', respondents: 11, score: 4.42 },
];

export const COURSES_TAUGHT = [
  'Computer Vision',
  'Tools and Techniques in Data Science',
  'Data Structures and Algorithms',
  'Programming Fundamentals (Python)',
  'Object-Oriented Programming (Python)',
  'Research Methodology (BSc, MSc & PhD)',
  'Introduction to Computing and ICT',
  'Control Systems',
  'Calculus and Analytical Geometry',
  'Problem Solving',
];

export const SUPERVISED_THESES: SupervisedThesis[] = [
  {
    title: 'Federated learning for privacy-preserving intrusion detection in software-defined networks',
    student: 'Mubashar Raza',
    period: 'MSc, 2022–23',
    publishedVenue: 'Published in IEEE Access (student first author)',
  },
  {
    title: 'Enhancing precision: augmented reality in minimally invasive spine surgery',
    student: 'Iqra Aslam',
    period: 'MSc, 2022–23',
    publishedVenue: 'Published in IAPGOŚ (student first author)',
  },
  {
    title: 'Creating 3D visual models using augmented reality to improve classroom learning',
    student: 'Muhammad Umar Maqbool',
    period: 'MSc, 2022–23',
    publishedVenue: 'Published in Frontiers in Education (student first author)',
  },
  {
    title: 'Hyper-efficient deep learning for real-time pest and disease detection in precision agriculture',
    student: 'Muhammad Bilal',
    period: 'MSc, 2023–25',
  },
  {
    title: 'Breast cancer detection from magnetic resonance images using deep learning',
    student: 'Muhammad Arif',
    period: 'MSc, 2023–25',
  },
  {
    title: 'Camera-assisted sign language recognition for sentence understanding',
    student: 'Shamim Asghar',
    period: 'MSc, 2023–25',
  },
  {
    title: 'Improving content relevance and quality with AI',
    student: 'Robeel Hassan',
    period: 'MSc, 2023–25',
  },
];

export const ACADEMIC_SERVICE = {
  reviewing: [
    'IEEE Access',
    'Flow Measurement and Instrumentation',
    'Wiley Concurrency and Computation: Practice and Experience',
    'MDPI Sensors',
    'MDPI Applied Sciences',
    'MDPI Processes',
  ],
  pedagogy:
    'HPC001 — Qualifying course in higher education pedagogy, part 1 (55 hours, 2 ECTS), Centre for Educational Development, Luleå University of Technology (completed 1 June 2026). HPC002 currently in progress.',
  training: [
    'Project Design Masterclass · Achiever Lab, Dresden (2021)',
    'Chemical Process Modelling, Multiphase Flow Modelling and Problem-Oriented Thinking · LUT, Finland (2020)',
    'Process Tomography, Data Processing and Innovation · TU Delft (2019)',
    'Industrial Sensors and Control · Netrix Group, Poland (2017)',
  ],
  languages: [
    { language: 'Urdu', level: 'Native' },
    { language: 'English', level: 'Fluent' },
    { language: 'Punjabi', level: 'Fluent' },
    { language: 'Polish', level: 'Basic' },
    { language: 'Arabic', level: 'Basic' },
    { language: 'Swedish', level: 'Enrolled in SFI' },
  ],
};

export const REFERENCES: ReferencePerson[] = [
  {
    name: 'Prof. Dr Dina Shona Laila',
    title: 'Professor, Automatic Control & Postdoctoral Supervisor',
    institution: 'Luleå University of Technology, Sweden',
    email: 'dina.shona.laila@ltu.se',
  },
  {
    name: 'Prof. Dr Laurent Babout',
    title: 'Professor and Vice-Director for Strategic Development',
    institution: 'Lodz University of Technology, Poland',
    email: 'laurent.babout@p.lodz.pl',
  },
  {
    name: 'Prof. Dr Marco José da Silva',
    title: 'Professor, Institute of Measurement Technology',
    institution: 'Johannes Kepler University, Linz, Austria',
    email: 'marco.dasilva@jku.at',
  },
  {
    name: 'Prof. Dr Radosław Wajman',
    title: 'Professor, Institute of Applied Computer Science',
    institution: 'Lodz University of Technology, Poland',
    email: 'radoslaw.wajman@p.lodz.pl',
  },
];

export function formatBibtex(pub: Publication): string {
  const key = `sattar${pub.year}_${pub.id.toLowerCase()}`;
  const entryType =
    pub.category === 'journal'
      ? 'article'
      : pub.category === 'conference'
        ? 'inproceedings'
        : pub.category === 'thesis'
          ? 'phdthesis'
          : 'misc';

  const venueField =
    pub.category === 'journal'
      ? `  journal = {${pub.venue}},`
      : pub.category === 'conference'
        ? `  booktitle = {${pub.venue}},`
        : pub.category === 'thesis'
          ? `  school = {${pub.venue}},`
          : `  howpublished = {${pub.venue}},`;

  const lines = [
    `@${entryType}{${key},`,
    `  author = {${pub.authors.replace(/\s*&\s*/g, ' and ')}},`,
    `  title = {${pub.title}},`,
    venueField,
    `  year = {${pub.year}},`,
  ];

  if (pub.details) {
    lines.push(`  note = {${pub.details}},`);
  }
  if (pub.doi) {
    lines.push(`  doi = {${pub.doi}},`);
  }
  lines.push('}');
  return lines.join('\n');
}
