export interface TimelineItem {
  org: string;
  role: string;
  location: string;
  bullets: string[];
  period: string;
  dotColor: string;
  logoSrc: string;
  logoAlt: string;
  logoTone: "monochrome-white" | "color";
  logoLayout: "square" | "wide";
  logoWidth: number;
  logoHeight: number;
}

export interface ProjectBadge {
  label: string;
  className: string;
}

export interface ProjectItem {
  title: string;
  period: string;
  description: string;
  badges: ProjectBadge[];
  href: string;
  previewSrc: string;
}

export interface PhotoCardItem {
  src: string;
  alt: string;
  rotation: number;
  offsetY: number;
  baseZIndex: number;
  date: string;
  location: string;
  caption: string;
}

export const PORTFOLIO_PROFILE = {
  name: "nhtkhang",
  subtitle: "Who I am.",
  email: "trannhatkhang1199@gmail.com",
  location: "Vietnam",
};

export const PHOTO_CARDS: PhotoCardItem[] = [
  {
    src: "/images/photo-dalat-2023.jpg",
    alt: "Pine trees in Dalat, VietNam",
    rotation: -5,
    offsetY: 4,
    baseZIndex: 1,
    date: "2023",
    location: "Dalat, VietNam",
    caption: "Pine canopy under blue sky",
  },
  {
    src: "/images/photo-vungtau-2024.jpg",
    alt: "Coastal view in VungTau, VietNam",
    rotation: 0.5,
    offsetY: -4,
    baseZIndex: 3,
    date: "2024",
    location: "VungTau, VietNam",
    caption: "Coastal breeze & sea view",
  },
  {
    src: "/images/photo-dalat-2025.jpg",
    alt: "Mountain horizon in Dalat, VietNam",
    rotation: 5,
    offsetY: 6,
    baseZIndex: 2,
    date: "2025",
    location: "Dalat, VietNam",
    caption: "Layered mountain horizon",
  },
];

export const TIMELINE_ITEMS: TimelineItem[] = [
  {
    org: "OMD Music",
    role: "Freelance - Content & Channel Data Analyst",
    location: "Ho Chi Minh City",
    logoSrc: "/images/logo-orinn.png",
    logoAlt: "OMD Music logo",
    logoTone: "monochrome-white",
    logoLayout: "square",
    logoWidth: 256,
    logoHeight: 256,
    bullets: [
      "Analyzed audience data and viewer behavior to identify content preferences and develop data-driven content strategies for the channel.",
      "Developed an automation tool integrating third-party services to schedule YouTube likes and views for specified video URLs, reducing repetitive manual engagement tasks.",
    ],
    period: "Feb 2022 - Nov 2026",
    dotColor: "bg-blue-500",
  },
  {
    org: "RikkeiSoft",
    role: "Intern - Full-stack Developer",
    location: "Ho Chi Minh City",
    logoSrc: "/images/logo-rikkei.png",
    logoAlt: "RikkeiSoft logo",
    logoTone: "color",
    logoLayout: "wide",
    logoWidth: 386,
    logoHeight: 209,
    bullets: [
      "Developed frontend and backend application features, implemented business logic, and integrated RESTful APIs.",
      "Supported application deployment to server environments.",
    ],
    period: "Sep 2025 - Dec 2025",
    dotColor: "bg-emerald-500",
  },
  {
    org: "Metub Network",
    role: "Freelance - Content Creator",
    location: "Ho Chi Minh City",
    logoSrc: "/images/logo-metub.png",
    logoAlt: "Metub Network logo",
    logoTone: "monochrome-white",
    logoLayout: "wide",
    logoWidth: 404,
    logoHeight: 102,
    bullets: [
      "Developed visual identity and brand positioning across content formats to ensure a consistent and recognizable channel presence.",
      "Planned and executed content strategies to expand channel reach, increase audience engagement, and support channel growth.",
    ],
    period: "Jul 2023 - Mar 2025",
    dotColor: "bg-rose-500",
  },
];

export const PROJECT_ITEMS: ProjectItem[] = [
  {
    title: "Merge Music Automation",
    period: "Aug 2026 - Oct 2026",
    href: "https://creativehubs.io.vn/",
    previewSrc: "/images/preview-merge-music.png",
    description:
      "Developed an automated music editing tool that combines multiple tracks, removes redundant instrumental segments, and creates smooth transitions between songs.",
    badges: [
      {
        label: "Python",
        className: "bg-blue-500 text-white hover:bg-blue-500/90",
      },
      {
        label: "NextJS",
        className: "bg-zinc-700 text-white hover:bg-zinc-700/90",
      },
      {
        label: "NestJS",
        className: "bg-rose-600 text-white hover:bg-rose-600/90",
      },
      {
        label: "MongoDB",
        className: "bg-emerald-600 text-white hover:bg-emerald-600/90",
      },
      {
        label: "AWS",
        className: "bg-orange-500 text-white hover:bg-orange-500/90",
      },
    ],
  },
  {
    title: "Heart Disease Prediction",
    period: "Jan 2026 - Feb 2026",
    href: "https://ayekpkw8kp6uhchgtwucce.streamlit.app/",
    previewSrc: "/images/preview-heart-disease.png",
    description:
      "Trained and compared Random Forest, AdaBoost, Gradient Boosting, and XGBoost models to predict heart disease from patient data, applying feature engineering, feature selection, and GridSearchCV cross-validation.",
    badges: [
      {
        label: "Python",
        className: "bg-blue-500 text-white hover:bg-blue-500/90",
      },
      {
        label: "Scikit-learn",
        className: "bg-orange-500 text-white hover:bg-orange-500/90",
      },
      {
        label: "XGBoost",
        className: "bg-cyan-600 text-white hover:bg-cyan-600/90",
      },
    ],
  },
  {
    title: "Mankai Academy",
    period: "Oct 2025 - Dec 2025",
    href: "https://mankai.edu.vn/",
    previewSrc: "/images/preview-mankai.png",
    description:
      "Developed frontend interfaces and backend features for an online Japanese video-learning platform, implemented RESTful APIs, and deployed the application to a server.",
    badges: [
      {
        label: "Java",
        className: "bg-amber-600 text-white hover:bg-amber-600/90",
      },
      {
        label: "Spring Boot",
        className: "bg-emerald-600 text-white hover:bg-emerald-600/90",
      },
      {
        label: "MySQL",
        className: "bg-cyan-600 text-white hover:bg-cyan-600/90",
      },
      {
        label: "ReactJS",
        className: "bg-sky-500 text-white hover:bg-sky-500/90",
      },
      {
        label: "Azure",
        className: "bg-blue-600 text-white hover:bg-blue-600/90",
      },
    ],
  },
];
