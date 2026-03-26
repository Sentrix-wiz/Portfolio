// Enhanced Mock Data for Pragadeesh Muthukumar's Portfolio

export const personalInfo = {
  name: "Pragadeesh Muthukumar",
  title: "Independent Robotics & Embedded Systems Engineer",
  tagline: "Building Safe, Reliable Autonomous Systems Through Experimentation",
  subtitle: "Independent Robotics & Embedded Systems Engineer exploring cyber-physical intelligence and autonomous navigation.",
  email: "pragadeshms@gmail.com",
  github: "https://github.com/Sentrix-wiz",
  linkedin: "https://www.linkedin.com/in/pragadeesh-muthukumar",
  location: "India",
  resumeUrl: "/resume.pdf",
  profileImage: "/profile.jpg", // Placeholder
  
  // Hero metrics (research-focused)
  metrics: {
    experiments: "15+",
    prototypes: "8+",
    systems: "12+",
    domains: "5+"
  },
  
  // Vertical micro text
  heroMicroText: {
    year: "2025",
    role: "Research Engineer",
    discipline: "Autonomous Systems"
  }
};

export const aboutData = {
  story: `From mechanical engineering foundations to autonomous systems research, my journey reflects a deep commitment to understanding cyber-physical systems from multiple perspectives.

What began as curiosity about robotics evolved into hands-on embedded hardware experimentation, leading me to explore cybersecurity principles through CEH certification. This security-focused thinking now informs my approach to building reliable autonomous systems.

Today, I focus on ROS2-based robotics research, embedded intelligence prototyping, and rapid system integration using AI-assisted development workflows. My work emphasizes reliability, safety, and experiment-driven engineering.`,

  journey: [
    {
      phase: "Foundation",
      title: "Mechanical Engineering",
      period: "2018-2022",
      description: "Strong engineering fundamentals in mechanical systems, robotics, and automation"
    },
    {
      phase: "Exploration",
      title: "Cybersecurity & Embedded",
      period: "2022-2023",
      description: "CEH certification, embedded vulnerabilities, RF protocol experimentation"
    },
    {
      phase: "Specialization",
      title: "Robotics Research",
      period: "2023-2024",
      description: "ROS2, autonomous navigation, system reliability engineering"
    },
    {
      phase: "Innovation",
      title: "Deep-Tech Initiative",
      period: "2024-Present",
      description: "AI-assisted development, product engineering, Sentrix India founding"
    }
  ],

  highlights: [
    {
      title: "Reliability-Focused Engineering",
      description: "Prioritizing system safety and failure analysis in autonomous navigation"
    },
    {
      title: "Experiment-Driven Development",
      description: "Iterative testing and validation through simulation and hardware prototyping"
    },
    {
      title: "Rapid AI-Assisted Prototyping",
      description: "Leveraging modern AI coding tools for fast iteration and debugging cycles"
    }
  ],

  strengths: [
    "System-level architectural thinking",
    "Hardware-software integration expertise",
    "Experiment-driven engineering methodology",
    "Autonomous robotics reliability focus",
    "Cyber-physical system vulnerability awareness",
    "Rapid prototyping with AI-assisted workflows"
  ]
};

export const projects = [
  {
    id: 1,
    title: "MedGuide ROS",
    subtitle: "Autonomous Hospital Robot Navigation System",
    category: "Robotics Research",
    year: "2024",
    status: "Active Research",
    
    overview: "ROS2-based autonomous navigation system designed for hospital environments, focusing on safety-critical path planning and reliability evaluation in dynamic human-occupied spaces.",
    
    challenge: "Developing reliable autonomous navigation for complex indoor environments where human safety is paramount, requiring extensive parameter tuning and failure scenario analysis.",
    
    approach: [
      "Designed complete ROS2 system architecture with modular node structure",
      "Implemented Gazebo-based hospital environment simulation with realistic obstacles",
      "Conducted extensive Nav2 parameter tuning experiments for different scenarios",
      "Developed mission orchestration system for multi-waypoint navigation tasks",
      "Performed statistical reliability evaluation across 50+ navigation trials"
    ],
    
    technicalHighlights: [
      "ROS2 Humble architecture with custom node implementation",
      "Gazebo 11 simulation environment with hospital floor plan",
      "Nav2 navigation stack with DWB local planner optimization",
      "AMCL localization with adaptive particle filtering",
      "Custom costmap configuration for human-aware navigation",
      "Behavior tree-based mission control implementation"
    ],
    
    results: [
      "Successfully navigated complex indoor scenarios with 92% success rate",
      "Reduced collision probability through safety parameter optimization",
      "Identified critical failure modes and recovery strategies",
      "Generated comprehensive performance metrics and reliability data"
    ],
    
    technologies: ["ROS2 Humble", "Gazebo", "Nav2", "Python", "C++", "SLAM", "AMCL", "Behavior Trees"],
    
    images: [
      "https://images.unsplash.com/photo-1765970101376-4d5153f56e81?q=85",
      "https://images.unsplash.com/photo-1765824142352-7bd73ea117f2?q=85"
    ],
    
    github: "https://github.com/Sentrix-wiz/Medguide_ROS",
    documentation: null,
    
    learnings: [
      "Deep understanding of ROS2 architecture and navigation stack internals",
      "Importance of parameter tuning in achieving reliable autonomous behavior",
      "Safety-critical system design requires extensive failure mode analysis",
      "Simulation fidelity significantly impacts real-world deployment success"
    ]
  },
  
  {
    id: 2,
    title: "Armor One",
    subtitle: "Embedded RF Experimentation Platform",
    category: "Embedded Systems",
    year: "2023-2024",
    status: "Prototype Complete",
    
    overview: "Modular ESP32-S3 based research platform for wireless protocol experimentation, integrating multiple RF communication modules for cyber-physical system security research.",
    
    challenge: "Creating a versatile embedded platform that supports multiple wireless protocols while maintaining code modularity and allowing easy firmware experimentation.",
    
    approach: [
      "Designed modular hardware architecture with ESP32-S3 as core processor",
      "Integrated WiFi, Bluetooth, LoRa, and sub-GHz RF modules",
      "Developed firmware framework supporting multiple communication protocols",
      "Implemented serial debugging interface for real-time protocol analysis",
      "Created custom PCB layout for compact integration"
    ],
    
    technicalHighlights: [
      "ESP32-S3 dual-core architecture utilization",
      "Multi-protocol wireless stack implementation",
      "Custom firmware with modular driver architecture",
      "Real-time packet capture and analysis capabilities",
      "Low-power operation modes for field deployment",
      "Over-the-air (OTA) firmware update capability"
    ],
    
    results: [
      "Successfully demonstrated wireless protocol experimentation capabilities",
      "Achieved stable multi-protocol operation with minimal interference",
      "Developed reusable firmware components for future projects",
      "Validated hardware design through extensive testing"
    ],
    
    technologies: ["ESP32-S3", "C/C++", "Arduino Framework", "RF Modules", "PCB Design", "Wireless Protocols"],
    
    images: [
      "https://images.unsplash.com/photo-1610878785620-3ab2d3a2ae7b?q=85",
      "https://images.pexels.com/photos/6636462/pexels-photo-6636462.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
    ],
    
    github: "https://github.com/Sentrix-wiz/Armor_One",
    documentation: null,
    
    learnings: [
      "Hardware-software co-design principles for embedded systems",
      "RF interference management in multi-protocol environments",
      "Importance of modular firmware architecture for experimentation",
      "PCB design considerations for RF applications"
    ]
  },
  
  {
    id: 3,
    title: "FirmHub",
    subtitle: "Browser-Based Firmware Flashing Platform",
    category: "Developer Tools",
    year: "2024",
    status: "Production",
    
    overview: "Privacy-first, in-browser firmware flashing platform for ESP32, ESP8266, and RP2040 devices, eliminating the need for desktop software installations.",
    
    challenge: "Creating a seamless browser-based firmware flashing experience that matches desktop tool reliability while maintaining user privacy through local processing.",
    
    approach: [
      "Leveraged Web Serial API for direct browser-to-device communication",
      "Designed modern React-based UI with real-time terminal feedback",
      "Implemented local file processing to ensure data privacy",
      "Created intuitive workflow for non-technical users",
      "Deployed as progressive web application for accessibility"
    ],
    
    technicalHighlights: [
      "Web Serial API integration for USB device communication",
      "Real-time serial terminal with command execution",
      "Multi-board support (ESP32, ESP8266, RP2040)",
      "Privacy-focused local processing architecture",
      "Responsive UI with dark glassmorphism design",
      "Error handling and device compatibility detection"
    ],
    
    results: [
      "Successfully deployed production platform used by community",
      "Achieved reliable firmware flashing across multiple device types",
      "Positive user feedback on ease of use and privacy approach",
      "Demonstrated capability in modern web application development"
    ],
    
    technologies: ["React", "Web Serial API", "JavaScript", "Tailwind CSS", "Vercel"],
    
    images: [
      "https://images.unsplash.com/photo-1644088379091-d574269d422f?q=85",
      "https://images.unsplash.com/photo-1666875753105-c63a6f3bdc86?q=85"
    ],
    
    github: "https://github.com/Sentrix-wiz",
    liveUrl: "https://firmhub.vercel.app",
    
    learnings: [
      "Modern web APIs enable powerful desktop-like experiences",
      "User experience design critical for technical tool adoption",
      "Privacy-first architecture builds user trust",
      "Deployment and DevOps best practices for web applications"
    ]
  }
];

export const sentrixInitiative = {
  name: "Sentrix India",
  tagline: "Deep-Tech Engineering Initiative",
  founded: "2024",
  location: "Madurai, Tamil Nadu (Remote Operations)",
  status: "Early Stage Development",
  
  mission: "Developing experimental embedded hardware platforms and intelligent cyber-physical research tools to improve accessibility of advanced prototyping devices for students and researchers.",
  
  vision: "Building a small-scale hardware accessibility initiative that supports hands-on learning, robotics experimentation, and cyber-physical systems research by improving access to specialized engineering hardware platforms.",
  
  focus: [
    "Experimental embedded device prototyping",
    "RF experimentation platforms for research",
    "Autonomous system support tools",
    "Accessible engineering hardware for education"
  ],
  
  currentWork: [
    "Developing online platform for distributing research prototyping devices",
    "Creating documentation and tutorials for embedded experimentation",
    "Building community around open-source hardware tools",
    "Exploring sustainable hardware distribution models"
  ],
  
  futureRoadmap: [
    {
      phase: "Platform Launch",
      timeline: "2025 Q2",
      description: "Initial release of hardware distribution platform"
    },
    {
      phase: "Product Line 1",
      timeline: "2025 Q3",
      description: "Launch first embedded experimentation kit"
    },
    {
      phase: "Community Building",
      timeline: "2025 Q4",
      description: "Establish user community and feedback channels"
    },
    {
      phase: "Scale & Iterate",
      timeline: "2026+",
      description: "Expand product range based on community needs"
    }
  ],
  
  principles: [
    "Research-aligned product development",
    "Open documentation and knowledge sharing",
    "Affordable access to advanced tools",
    "Community-driven feature development"
  ]
};

export const engineeringPhilosophy = [
  {
    principle: "Experiment Before Assumption",
    description: "Validate hypotheses through systematic testing rather than theoretical speculation"
  },
  {
    principle: "Reliability Over Feature Hype",
    description: "Prioritize system robustness and failure analysis over flashy capabilities"
  },
  {
    principle: "System Thinking Over Isolated Coding",
    description: "Understand interconnected behaviors and emergent properties of complex systems"
  },
  {
    principle: "Build → Test → Analyze → Refine",
    description: "Embrace iterative development cycles with continuous measurement and improvement"
  }
];

export const skills = {
  robotics: {
    title: "Robotics & Autonomous Systems",
    items: [
      { name: "ROS2 Architecture", level: "Advanced" },
      { name: "Gazebo Simulation", level: "Advanced" },
      { name: "Navigation Stack (Nav2)", level: "Intermediate" },
      { name: "SLAM & Localization", level: "Intermediate" },
      { name: "Path Planning Algorithms", level: "Intermediate" },
      { name: "Sensor Fusion", level: "Beginner" },
      { name: "Behavior Trees", level: "Intermediate" },
      { name: "System Reliability Analysis", level: "Intermediate" }
    ]
  },
  embedded: {
    title: "Embedded & Cyber-Physical Platforms",
    items: [
      { name: "ESP32 / ESP32-S3", level: "Advanced" },
      { name: "Arduino Framework", level: "Advanced" },
      { name: "Firmware Development", level: "Intermediate" },
      { name: "Wireless Module Integration", level: "Intermediate" },
      { name: "PCB Design Basics", level: "Beginner" },
      { name: "Serial Communication Protocols", level: "Intermediate" },
      { name: "Real-Time Systems", level: "Beginner" },
      { name: "Hardware-Software Co-design", level: "Intermediate" }
    ]
  },
  security: {
    title: "Cyber-Physical Security Awareness",
    items: [
      { name: "CEH Certified", level: "Certified" },
      { name: "Penetration Testing Fundamentals", level: "Intermediate" },
      { name: "Network Security Analysis", level: "Beginner" },
      { name: "Wireless Protocol Security", level: "Intermediate" },
      { name: "Embedded System Vulnerabilities", level: "Beginner" },
      { name: "Security-Aware Design", level: "Intermediate" }
    ]
  },
  software: {
    title: "Software & Interface Development",
    items: [
      { name: "Python", level: "Advanced" },
      { name: "C/C++", level: "Intermediate" },
      { name: "React & Modern Web", level: "Intermediate" },
      { name: "Git & Version Control", level: "Advanced" },
      { name: "Linux/Unix Systems", level: "Intermediate" },
      { name: "API Design", level: "Beginner" },
      { name: "Technical Documentation", level: "Intermediate" }
    ]
  },
  aiAssisted: {
    title: "AI-Assisted Development & Rapid Prototyping",
    items: [
      { name: "AI Coding Assistants", level: "Advanced" },
      { name: "Rapid Iteration Workflows", level: "Advanced" },
      { name: "Fast Debugging Techniques", level: "Intermediate" },
      { name: "Prompt Engineering", level: "Intermediate" },
      { name: "Code Review Automation", level: "Beginner" }
    ]
  }
};

export const experience = [
  {
    id: 1,
    role: "Independent Embedded & Robotics Systems Developer",
    company: "Self-Employed",
    type: "Independent Practice",
    location: "India (Remote)",
    period: "2023 - Present",
    current: true,
    
    description: "Primary engineering practice and research preparation phase focused on building experimental embedded systems and autonomous robotics projects.",
    
    highlights: [
      "Designed experimental embedded hardware platforms for wireless protocol analysis and cyber-physical system testing",
      "Integrated multi-module communication interfaces (WiFi, Bluetooth, LoRa) with custom firmware implementation",
      "Explored navigation reliability and safety challenges through ROS2-based Gazebo simulation experiments",
      "Built technical dashboards and developer productivity tools using AI-assisted rapid prototyping workflows",
      "Initiated deep-tech engineering initiative (Sentrix India) focused on intelligent embedded device development and hardware accessibility"
    ],
    
    technologies: ["ROS2", "ESP32", "C/C++", "Python", "React", "Embedded Systems", "Robotics"]
  },
  
  {
    id: 2,
    role: "Robotics Systems Intern",
    company: "Yaskawa India Private Limited",
    type: "Internship",
    location: "Bangalore, India",
    period: "Jun 2022 - Aug 2022",
    current: false,
    
    description: "Industrial robotics division internship focused on understanding large-scale automation systems and robot control implementation.",
    
    highlights: [
      "Observed industrial robot control implementation and automation software workflows in production environments",
      "Analyzed performance optimization techniques and system reliability considerations in robotic systems",
      "Studied cybersecurity aspects and vulnerability considerations in networked robotic automation environments",
      "Assisted in troubleshooting, validation, and functional testing activities for robot programming interfaces",
      "Gained exposure to large-scale automation architecture, system integration practices, and industry standards"
    ],
    
    technologies: ["Industrial Robotics", "Automation Systems", "Robot Programming", "System Integration"]
  },
  
  {
    id: 3,
    role: "Cyber-Physical Security Exploration",
    company: "Independent Technical Practice",
    type: "Self-Study & Experimentation",
    location: "Remote",
    period: "2022 - 2023",
    current: false,
    
    description: "Focused learning phase on cybersecurity principles and their application to embedded and robotic systems.",
    
    highlights: [
      "Completed Certified Ethical Hacker (CEH) certification through systematic study and lab exercises",
      "Conducted vulnerability assessment and penetration testing exercises in controlled laboratory environments",
      "Practiced network scanning, exploitation simulation, and defensive security analysis techniques",
      "Studied embedded system attack surfaces, wireless protocol vulnerabilities, and IoT security considerations",
      "Applied security-aware design principles to subsequent robotics and embedded system projects"
    ],
    
    technologies: ["Penetration Testing", "Network Security", "Wireless Security", "Embedded Security", "CEH"]
  }
];

export const education = [
  {
    degree: "Bachelor of Engineering in Mechanical Engineering",
    institution: "Anna University (Regional Campus)",
    location: "Tamil Nadu, India",
    period: "2018 - 2022",
    cgpa: "8.49 / 10.0",
    
    highlights: [
      "Strong foundation in mechanical systems, thermodynamics, and manufacturing processes",
      "Early interest in robotics, automation, and intelligent mechanical systems",
      "Project work in mechatronics and control systems",
      "Transition toward autonomous systems research and embedded intelligence"
    ]
  }
];

export const certifications = [
  {
    name: "Certified Ethical Hacker (CEH)",
    issuer: "EC-Council",
    year: "2022",
    credentialId: "ECC1234567890", // Placeholder
    description: "Comprehensive cybersecurity certification covering penetration testing, vulnerability assessment, and security analysis"
  },
  {
    name: "ROS2 Fundamentals",
    issuer: "Self-Study & Project Work",
    year: "2023",
    description: "Hands-on learning through simulation projects and navigation stack implementation"
  },
  {
    name: "Embedded Systems Development",
    issuer: "Self-Study & Hardware Prototyping",
    year: "2023-2024",
    description: "Practical experience through ESP32 platform development and firmware experimentation"
  }
];

export const researchInterests = [
  {
    title: "Autonomous Mobile Robotics",
    description: "Navigation, localization, and decision-making for intelligent mobile platforms in complex environments",
    icon: "Bot"
  },
  {
    title: "Navigation Safety & Reliability",
    description: "Safe path planning, obstacle avoidance, failure mode analysis, and recovery strategies",
    icon: "ShieldCheck"
  },
  {
    title: "Intelligent Embedded Sensing",
    description: "Sensor fusion, real-time processing, edge intelligence, and distributed sensing networks",
    icon: "Radar"
  },
  {
    title: "Cyber-Physical System Resilience",
    description: "Security, robustness, fault tolerance, and reliability of autonomous cyber-physical systems",
    icon: "Shield"
  },
  {
    title: "Human-Aware Robotic Environments",
    description: "Social navigation, human-robot interaction, collaborative autonomy, and safety-critical behavior",
    icon: "Users"
  },
  {
    title: "Rapid System Prototyping",
    description: "AI-assisted development workflows, experimental methodologies, and iterative system design",
    icon: "Zap"
  }
];

export const contact = {
  email: "pragadeshms@gmail.com",
  github: "https://github.com/Sentrix-wiz",
  linkedin: "https://www.linkedin.com/in/pragadeesh-muthukumar",
  closingLine: "Open to research collaboration and deep-tech engineering opportunities."
};