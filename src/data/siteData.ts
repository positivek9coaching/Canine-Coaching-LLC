export type PageRoute = 'home' | 'services' | 'about' | 'faq' | 'contact';

export interface ChallengeItem {
  title: string;
  description: string;
}

export interface PackageItem {
  id: string;
  title: string;
  price: string;
  savings: string;
  includes: string[];
}

export interface DisciplineItem {
  title: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface CertificationItem {
  id: string;
  code: string;
  title: string;
  issuer: string;
  year: string;
  description: string;
}

export interface CertificationBadge {
  id: string;
  name: string;
  src: string;
}

export const BUSINESS_NAME = 'Canine Coaching, LLC';
export const BUSINESS_LOCATION = 'Bethesda, MD';
export const BUSINESS_EMAIL = 'positivek9coaching@gmail.com';
export const SERVICE_AREA_LINE =
  'Serving Bethesda and surrounding areas in-home and virtual.';

export const IMAGES = {
  logoMark: {
    src: '/src/assets/brand/logo_mark_slate.png',
    alt: 'Canine Coaching paw and hand logo mark',
  },
  logoFullWhite: {
    src: '/src/assets/brand/logo_full_white.png',
    alt: 'Canine Coaching — Hillary J. Fitilis logo',
  },
  hero: {
    src: '/src/assets/images/hero_dog_trainer_1798057449742.jpg',
    alt: 'Dog trainer smiling and rewarding a happy mixed-breed dog sitting calmly on a loose leather leash in a sunlit park.',
  },
  trainerPortrait: {
    src: '/src/assets/images/trainer_portrait_1798057768094.jpg',
    alt: 'Portrait of Hillary Fitilis outdoors with a calm golden retriever mix seated beside her on a park path.',
  },
  consultation: {
    src: '/src/assets/images/approach_behavior_consult_1798057451372.jpg',
    alt: 'In-home dog behavior consultation in a quiet sunlit living room while a relaxed dog rests nearby.',
  },
};

export const HOME_CONTENT = {
  heroHeadline: 'Practical, science-based help for complex dog behavior.',
  heroSubheadline:
    'In Bethesda, MD, Hillary Fitilis (CBCC-KA, CPDT-KA, ACC) brings 30 years of hands-on experience with dogs and certified coaching to help you work through reactivity, fear, and anxiety.',
  primaryCta: 'Book a Free Discovery Call',
  secondaryCta: 'Explore Services',
  valueProposition:
    'Living with a reactive, anxious, or fearful dog can be exhausting, especially around Bethesda, Chevy Chase, and Potomac, where you rarely make it down the block without running into another dog or a busy sidewalk. After three decades working with dogs in shelters, rescues, therapy programs, and service dog training, I started Canine Coaching, LLC to offer straightforward, humane help that actually fits daily life. We skip the dominance myths and harsh corrections and focus on what works: understanding why your dog is reacting, setting them up to feel safer, and building a plan you can realistically follow.',
};

export const COMMON_CHALLENGES: ChallengeItem[] = [
  {
    title: 'Leash Reactivity',
    description:
      'Barking, lunging, or freezing when passing other dogs, people, or bikes on sidewalks and local trails.',
  },
  {
    title: 'Fear & Anxiety',
    description: 'Loud noise fears, discomfort around unfamiliar people, or general nervousness.',
  },
  {
    title: 'Separation Distress',
    description: 'Barking, pacing, panic, or destructive behavior when left home alone.',
  },
  {
    title: 'Resource Guarding',
    description: 'Growling, stiffening, or snapping around food, toys, resting spots, or favorite people.',
  },
  {
    title: 'Multi-Dog Household Tension',
    description: 'Managing conflict between resident dogs or helping a new dog settle into the group.',
  },
  {
    title: 'Rescue & Shelter Transitions',
    description: 'Helping newly adopted or foster dogs decompress and learn the ropes of home life.',
  },
];

export const INITIAL_CONSULTATION = {
  id: 'initial-consultation',
  title: 'Initial Behavior Consultation (90 Minutes)',
  summary:
    'We start every case by taking a careful look at your dog’s history, daily routine, home setup, and the situations that set off the behavior.',
  whatsIncluded:
    'A full behavior history review, live observation (in-home or over video), practical safety and management steps you can use right away, and a written training plan tailored to your dog.',
  investment: '$325 (In-Home in Bethesda & surrounding areas) | $275 (Virtual)',
};

export const PACKAGES_INTRO =
  'Changing a dog’s emotional reaction to a trigger takes steady practice and good feedback along the way. Multi-session packages pair hands-on training with practical coaching so you feel comfortable carrying out the plan between visits.';

export const BEHAVIOR_PACKAGES: PackageItem[] = [
  {
    id: 'foundation-4',
    title: '4-Session Foundation Package',
    price: '$760',
    savings: 'Save $40',
    includes: [
      'Four 60-minute private coaching sessions',
      'Written step-by-step practice notes after each session',
      'Video feedback and email or text support between visits',
    ],
  },
  {
    id: 'transformation-6',
    title: '6-Session Transformation Package',
    price: '$1,080',
    savings: 'Save $120',
    includes: [
      'Six 60-minute private coaching sessions',
      'Priority scheduling and detailed written progress updates',
      'Ongoing video review and direct messaging support throughout the package',
    ],
  },
];

export const SEPARATION_ANXIETY_SERVICE = {
  id: 'separation-anxiety',
  title: 'Separation Anxiety Coaching',
  summary:
    'A remote-only program focused on gradually helping your dog feel comfortable spending time alone without panicking.',
  whatsIncluded:
    'Customized daily absence plans (5 days a week), live camera assessments, and a weekly 30-minute video check-in.',
  investment: '$750 / month',
};

export const ABOUT_CONTENT = {
  philosophyTitle: 'Compassion, Science & Real-World Experience',
  philosophyParagraphs: [
    'When a dog barks, lunges, or hides, they aren’t being stubborn or trying to run the house. They’re usually telling us they feel scared, stressed, or overwhelmed.',
    'Canine behavior research has come a long way over the past 30 years, and my work reflects what we know now. Rather than trying to suppress a behavior with corrections, we work on changing how your dog feels about the things that bother them. That takes good timing, patience, and clear communication—and it works best when you feel supported, too. My goal is to give you practical skills and a clear plan so you feel confident helping your dog day to day.',
  ],
  bioTitle: 'Meet Hillary Fitilis, CBCC-KA, CPDT-KA, ACC',
  bioIntroParagraphs: [
    'Hi, I’m Hillary Fitilis, founder of Canine Coaching, LLC in Bethesda, Maryland. After retiring from my career as an attorney, I started Canine Coaching, LLC to spend my time doing what I have cared about most for decades: helping dogs and the people living with them.',
    'Although my business is new, I have spent 30 years working hands-on with dogs across several areas:',
  ],
  disciplines: [
    {
      title: 'Shelter, Rescue & Fostering',
      description: 'Helping stressed, fearful, and transitional dogs gain confidence and settle in.',
    },
    {
      title: 'Therapy & Service Dog Training',
      description:
        'Teaching the calm focus, impulse control, and dependability working dogs need.',
    },
    {
      title: 'Companion Obedience & Behavior Modification',
      description: 'Helping family dogs live more comfortably at home and out in the neighborhood.',
    },
  ] as DisciplineItem[],
  credentialsIntro:
    'Alongside that hands-on background, I hold credentials in both canine behavior and human coaching:',
  credentialsList: [
    'Certified Behavior Consultant Canine (CBCC-KA) & Certified Professional Dog Trainer (CPDT-KA) through the Certification Council for Professional Dog Trainers (CCPDT)',
    'Associate Certified Coach (ACC) through the International Coaching Federation (ICF)',
  ],
  closingParagraph:
    'Good dog training depends just as much on working well with the person holding the leash. My coaching training helps keep our sessions collaborative, judgment-free, and realistic for your actual week. My years as a lawyer also taught me to break complicated problems down clearly and put together organized, practical plans. Whether you just adopted a rescue dog or are dealing with a new behavior from a longtime companion, I’m glad to coordinate with your veterinarian whenever helpful.',
};

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'credentials',
    question: 'What do your credentials (CBCC-KA, CPDT-KA, and ACC) mean?',
    answer:
      'Dog training isn’t regulated, so anyone can call themselves a trainer or behavior consultant. Both the CBCC-KA and CPDT-KA come from the Certification Council for Professional Dog Trainers (CCPDT), which requires hundreds of verified hands-on hours, comprehensive exams grounded in behavior science, and a humane code of ethics. My ACC (Associate Certified Coach) credential from the International Coaching Federation (ICF) reflects formal training in communication, learning, and accountability, which helps when we are building new habits together.',
  },
  {
    id: 'behavior-vs-obedience',
    question: 'How is behavior consulting different from basic dog obedience?',
    answer:
      'Obedience focuses on cues like sit, stay, and walking on a leash. Behavior consulting digs into the reasons behind harder behaviors—like fear, anxiety, or frustration—that lead to reactivity, guarding, aggression, or panic when left alone.',
  },
  {
    id: 'aversive-tools',
    question: 'Do you use shock collars or dominance techniques?',
    answer:
      'No. Research—and 30 years working with shelter dogs, rescues, therapy dogs, and service dogs—consistently shows that harsh tools make fear and aggression worse over time. I stick to humane, reward-based methods that build trust rather than shutting a dog down.',
  },
  {
    id: 'in-home-virtual',
    question: 'Do you offer both in-home and virtual consultations?',
    answer:
      'Yes. I see clients in person in Bethesda and nearby communities, and I work virtually with families anywhere. Video sessions are often a better starting point for fearful or territorial dogs, because I can watch how your dog behaves normally without a stranger in their home.',
  },
];

export const DEFAULT_CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'cbcc-ka',
    code: 'CBCC-KA',
    title: 'Certified Behavior Consultant Canine',
    issuer: 'Certification Council for Professional Dog Trainers (CCPDT)',
    year: '',
    description:
      'Requires hundreds of verified hours working on behavior cases, a science-based exam, and adherence to a humane code of ethics.',
  },
  {
    id: 'cpdt-ka',
    code: 'CPDT-KA',
    title: 'Certified Professional Dog Trainer',
    issuer: 'Certification Council for Professional Dog Trainers (CCPDT)',
    year: '',
    description:
      'Independent certification based on modern learning theory, verified hands-on training experience, and ethical standards.',
  },
  {
    id: 'acc-icf',
    code: 'ACC',
    title: 'Associate Certified Coach',
    issuer: 'International Coaching Federation (ICF)',
    year: '',
    description:
      'Formal training in coaching, communication, and helping clients turn a plan into steady everyday habits.',
  },
];

export const CERTIFICATION_BADGES: CertificationBadge[] = [
  {
    id: 'cpdt-shield',
    name: 'Certification Council for Professional Dog Trainers (CPDT)',
    src: '/src/assets/certifications/cpdt_shield.png',
  },
  {
    id: 'fear-free-pro',
    name: 'Fear Free Certified Professional',
    src: '/src/assets/certifications/fear_free_pro.png',
  },
  {
    id: 'karen-pryor',
    name: 'Karen Pryor Academy Certified Training Partner',
    src: '/src/assets/certifications/karen_pryor.png',
  },
  {
    id: 'iaabc-supporting',
    name: 'International Association of Animal Behavior Consultants (IAABC) Supporting',
    src: '/src/assets/certifications/iaabc_supporting.png',
  },
  {
    id: 'apdt-member',
    name: 'Member of Association of Pet Dog Trainers (APDT)',
    src: '/src/assets/certifications/apdt_member.png',
  },
  {
    id: 'pet-dog-ambassador',
    name: 'Pet Dog Ambassador Companion-Dog Skills Assessment Program',
    src: '/src/assets/certifications/pet_dog_ambassador.png',
  },
  {
    id: 'akc-cgc',
    name: 'AKC Canine Good Citizen Evaluator',
    src: '/src/assets/certifications/akc_cgc.png',
  },
  {
    id: 'ccpdt',
    name: 'Certification Council for Professional Dog Trainers (CCPDT)',
    src: '/src/assets/certifications/ccpdt.png',
  },
  {
    id: 'fear-free-circle',
    name: 'Fear Free — Taking the pet out of petrified',
    src: '/src/assets/certifications/fear_free_circle.png',
  },
  {
    id: 'apdt-seal',
    name: 'Association of Professional Dog Trainers (APDT) Professional Member',
    src: '/src/assets/certifications/apdt_seal.png',
  },
];

export const CONTACT_CONTENT = {
  heading: 'Work With Canine Coaching, LLC',
  intro:
    'If you are dealing with a tough behavior challenge, you don’t have to figure it out on your own. Fill out the form below to request a free 15-minute phone call. We’ll talk through what is going on with your dog and see whether working together is a good fit.',
  submitButton: 'Request My Free Call',
};
