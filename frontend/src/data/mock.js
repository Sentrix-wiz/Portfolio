// Mock data for Pragadeesh Muthukumar's Portfolio

export const personalInfo = {
  name: "Pragadeesh Muthukumar",
  title: "Robotics & Autonomous Systems Engineer",
  tagline: "Building Safe, Intelligent Cyber-Physical Systems",
  description: "Independent researcher focused on autonomous robotics, embedded systems experimentation, and AI-assisted rapid prototyping. Preparing for PhD applications in Robotics and Cyber-Physical Systems.",
  email: "pragadeshms@gmail.com",
  github: "https://github.com/Sentrix-wiz",
  linkedin: "https://www.linkedin.com/in/pragadeesh-muthukumar",
  resumeUrl: "/resume.pdf"
};

export const aboutData = {
  journey: [
    {
      phase: "Foundation",
      title: "Mechanical Engineering",
      description: "Strong foundation in robotics and autonomous machines"
    },
    {
      phase: "Exploration",
      title: "Cybersecurity & Embedded Systems",
      description: "CEH certification, embedded vulnerabilities, RF experimentation"
    },
    {
      phase: "Specialization",
      title: "Robotics Research",
      description: "ROS2, autonomous navigation, system reliability engineering"
    },
    {
      phase: "Innovation",
      title: "AI-Assisted Development",
      description: "Rapid prototyping workflows, iterative system experimentation"
    }
  ],
  strengths: [
    "System-level architectural thinking",
    "Hardware-software integration expertise",
    "Experiment-driven engineering methodology",
    "Autonomous robotics reliability focus",
    "Cyber-physical system vulnerability awareness"
  ],
  bio: "Mechanical engineering graduate with a deep interest in building reliable autonomous systems. My journey spans embedded hardware experimentation, cybersecurity exploration through CEH certification, and robotics research using ROS2 and Gazebo. I approach engineering through rapid experimentation, AI-assisted development workflows, and a focus on system reliability. Currently preparing for PhD applications in Robotics and Autonomous Systems."
};

export const projects = [
  {
    id: 1,
    title: "MedGuide ROS",
    subtitle: "Autonomous Hospital Robot Navigation",
    description: "ROS2-based autonomous navigation system for hospital environments. Implemented Nav2 stack tuning, mission orchestration, and comprehensive safety parameter experimentation with statistical reliability evaluation.",
    image: "https://images.unsplash.com/photo-1765970101376-4d5153f56e81?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxOTF8MHwxfHNlYXJjaHwzfHxyb2JvdCUyMG5hdmlnYXRpb258ZW58MHx8fHwxNzc0NTA0MDIyfDA&ixlib=rb-4.1.0&q=85",
    technologies: ["ROS2", "Gazebo", "Nav2", "Python", "SLAM", "Path Planning"],
    highlights: [
      "ROS2 architecture design and implementation",
      "Gazebo simulation environment development",
      "Navigation stack parameter tuning",
      "Safety-critical behavior orchestration",
      "Statistical performance evaluation"
    ],
    github: "https://github.com/Sentrix-wiz/Medguide_ROS",
    category: "Robotics"
  },
  {
    id: 2,
    title: "FirmHub",
    subtitle: "Browser-Based Firmware Flashing Platform",
    description: "Privacy-first, in-browser firmware flashing platform for ESP32, ESP8266, and RP2040 devices. Features Web Serial API integration, real-time terminal monitoring, and secure local processing.",
    image: "https://images.unsplash.com/photo-1644088379091-d574269d422f?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NDh8MHwxfHNlYXJjaHwzfHxkYXRhJTIwdmlzdWFsaXphdGlvbnxlbnwwfHx8fDE3NzQ1MDQwMzV8MA&ixlib=rb-4.1.0&q=85",
    technologies: ["React", "Web Serial API", "ESP32", "JavaScript", "WebUSB"],
    highlights: [
      "Modern web-based firmware deployment",
      "Real-time serial communication",
      "Privacy-focused local processing",
      "Multi-board support architecture",
      "Technical dashboard design"
    ],
    github: "https://github.com/Sentrix-wiz",
    liveUrl: "https://firmhub.vercel.app",
    category: "Embedded"
  },
  {
    id: 3,
    title: "Armor One",
    subtitle: "Embedded RF Experimentation Platform",
    description: "Modular ESP32-S3 based research platform for wireless protocol experimentation. Integrates multiple RF modules for cyber-physical system security research and hardware prototyping.",
    image: "https://images.unsplash.com/photo-1610878785620-3ab2d3a2ae7b?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1MDV8MHwxfHNlYXJjaHwyfHxlbWJlZGRlZCUyMHN5c3RlbXN8ZW58MHx8fHwxNzc0NTA0MDI3fDA&ixlib=rb-4.1.0&q=85",
    technologies: ["ESP32-S3", "C++", "RF Modules", "Firmware", "Hardware Design"],
    highlights: [
      "Multi-protocol wireless integration",
      "Firmware experimentation and debugging",
      "Hardware-software integration",
      "Cyber-physical security awareness",
      "Early deep-tech prototyping mindset"
    ],
    github: "https://github.com/Sentrix-wiz/Armor_One",
    category: "Embedded"
  }
];

export const skills = {
  robotics: {
    title: "Robotics & Autonomous Systems",
    items: [
      { name: "ROS2", icon: "Bot" },
      { name: "Gazebo Simulation", icon: "Layers" },
      { name: "Navigation Stack (Nav2)", icon: "Navigation" },
      { name: "SLAM & Path Planning", icon: "Map" },
      { name: "Mission Orchestration", icon: "GitBranch" },
      { name: "Reliability Testing", icon: "ShieldCheck" }
    ]
  },
  embedded: {
    title: "Embedded & Cyber-Physical Platforms",
    items: [
      { name: "ESP32 / ESP32-S3", icon: "Cpu" },
      { name: "Wireless Module Integration", icon: "Radio" },
      { name: "Firmware Development", icon: "Code2" },
      { name: "Hardware Prototyping", icon: "Wrench" },
      { name: "PCB Design Basics", icon: "CircuitBoard" },
      { name: "Serial Communication", icon: "Cable" }
    ]
  },
  security: {
    title: "Cyber-Physical Security Awareness",
    items: [
      { name: "CEH Certified", icon: "ShieldAlert" },
      { name: "Wireless Protocol Analysis", icon: "Wifi" },
      { name: "Attack Surface Understanding", icon: "Target" },
      { name: "Safety-Performance Trade-offs", icon: "Scale" }
    ]
  },
  software: {
    title: "Software & Interface Development",
    items: [
      { name: "Python", icon: "FileCode" },
      { name: "C/C++", icon: "Code" },
      { name: "React", icon: "Blocks" },
      { name: "Technical Dashboards", icon: "LayoutDashboard" },
      { name: "Web Serial API", icon: "Workflow" },
      { name: "Git & Version Control", icon: "GitCommit" }
    ]
  },
  aiAssisted: {
    title: "AI-Assisted Development & Rapid Prototyping",
    items: [
      { name: "AI Coding Assistants", icon: "Sparkles" },
      { name: "Iterative Development", icon: "RefreshCw" },
      { name: "Fast Debugging Cycles", icon: "Bug" },
      { name: "Experimental Workflows", icon: "FlaskConical" }
    ]
  }
};

export const researchInterests = [
  {
    title: "Autonomous Mobile Robotics",
    description: "Navigation, localization, and decision-making for intelligent mobile platforms",
    icon: "Bot"
  },
  {
    title: "Navigation Safety & Reliability",
    description: "Safe path planning, obstacle avoidance, and fail-safe behavior design",
    icon: "ShieldCheck"
  },
  {
    title: "Intelligent Embedded Sensing",
    description: "Sensor fusion, real-time processing, and edge intelligence",
    icon: "Radar"
  },
  {
    title: "Cyber-Physical System Resilience",
    description: "Security, robustness, and reliability of autonomous systems",
    icon: "Shield"
  },
  {
    title: "Human-Aware Robotic Environments",
    description: "Social navigation, human-robot interaction, and collaborative autonomy",
    icon: "Users"
  },
  {
    title: "Rapid System Prototyping",
    description: "AI-assisted development, experimental workflows, and iterative design",
    icon: "Zap"
  }
];

export const experience = [
  {
    role: "Independent Robotics & Embedded Systems Developer",
    company: "Sentrix (Self-Employed)",
    period: "2023 - Present",
    location: "India",
    description: "Independent R&D focused on autonomous systems, embedded experimentation, and research preparation.",
    highlights: [
      "Prototype experimentation and system integration",
      "Interdisciplinary learning across robotics, embedded systems, and cybersecurity",
      "Research preparation for PhD applications",
      "Development of autonomous navigation systems using ROS2",
      "Embedded hardware prototyping and firmware development",
      "Technical dashboard and web interface engineering"
    ]
  }
];

export const education = [
  {
    degree: "Bachelor of Engineering in Mechanical Engineering",
    institution: "[University Name]",
    period: "[Year] - [Year]",
    focus: "Robotics and Autonomous Machines"
  },
  {
    degree: "Certified Ethical Hacker (CEH)",
    institution: "EC-Council",
    period: "[Year]",
    focus: "Cybersecurity and System Vulnerabilities"
  }
];