export const courses = [
  {
    id: 1,
    title: "Advanced Robotics Programming with ROS",
    instructor: "Dr. Sarah Chen",
    rating: 4.8,
    students: 2340,
    duration: "12 weeks",
    price: 199,
    category: "Robotics",
    level: "Advanced",
    language: "English",
    image: "/images/robotics.jpg",
    shortDesc:
      "Master Robot Operating System (ROS) and build autonomous robots from scratch.",
    fullDesc:
      "Learn ROS from the ground up. This course covers nodes, topics, services, robot simulation, mapping, and autonomous navigation with practical robot projects using Gazebo.",
    learn: [
      "Understand ROS architecture and setup",
      "Develop and simulate robotic systems",
      "Integrate sensors and actuators",
      "Implement mapping (SLAM) and navigation",
      "Build a full autonomous robot project"
    ],
    syllabus: [
      "Week 1: ROS basics and installation",
      "Week 2-3: Nodes, Topics, and Services",
      "Week 4-5: Sensors & Actuators Integration",
      "Week 6-8: Mapping, SLAM, and Navigation",
      "Week 9-12: Final Autonomous Robot Project"
    ],
    instructorBio:
      "Dr. Sarah Chen is a robotics researcher and professor with 10+ years experience developing autonomous robots using ROS and C++.",
    reviews: [
      { user: "Alex", comment: "Best robotics course ever!", rating: 5 },
      { user: "Priya", comment: "Loved the real projects.", rating: 4.8 }
    ]
  },
  {
    id: 2,
    title: "Ethical Hacking & Penetration Testing",
    instructor: "Marcus Rodriguez",
    rating: 4.9,
    students: 3156,
    duration: "10 weeks",
    price: 249,
    category: "Cyber Security",
    level: "Advanced",
    language: "English",
    image: "/images/hacking.jpg",
    shortDesc:
      "Learn professional penetration testing techniques and ethical hacking methodologies.",
    fullDesc:
      "This course teaches real-world exploitation techniques with Kali Linux, Metasploit, and Burp Suite. Learn reconnaissance, scanning, exploitation, privilege escalation, and web app hacking step by step.",
    learn: [
      "Perform ethical hacking legally",
      "Conduct reconnaissance and scanning",
      "Exploit vulnerabilities with Metasploit",
      "Analyze web application security",
      "Create professional penetration reports"
    ],
    syllabus: [
      "Week 1: Cybersecurity basics",
      "Week 2: Information Gathering",
      "Week 3-4: Vulnerability Scanning",
      "Week 5-7: Exploitation & Privilege Escalation",
      "Week 8-10: Web App & Wireless Attacks"
    ],
    instructorBio:
      "Marcus Rodriguez is a CEH-certified hacker and security consultant with 8+ years of field experience.",
    reviews: [
      { user: "Rahul", comment: "Exactly like working in a red-team!", rating: 5 },
      { user: "Aditi", comment: "Very detailed and practical.", rating: 4.9 }
    ]
  },
  {
    id: 3,
    title: "Introduction to Robotics",
    instructor: "Prof. David Kim",
    rating: 4.7,
    students: 1890,
    duration: "8 weeks",
    price: 0,
    category: "Robotics",
    level: "Beginner",
    language: "English",
    image: "/images/intro-robotics.jpg",
    shortDesc:
      "Start your robotics journey with fundamentals of mechanics, electronics, and programming.",
    fullDesc:
      "This beginner-friendly course explains robot kinematics, sensors, and actuators with simple projects using Arduino and Python.",
    learn: [
      "Understand robot components",
      "Build circuits and control motors",
      "Write Arduino programs",
      "Use sensors for motion and obstacle detection"
    ],
    syllabus: [
      "Week 1-2: Robotics overview",
      "Week 3-4: Basic electronics",
      "Week 5-6: Programming robots",
      "Week 7-8: Mini project build"
    ],
    instructorBio:
      "Prof. David Kim teaches mechatronics and robotics with 15+ years of hands-on teaching experience.",
    reviews: [
      { user: "Sanjay", comment: "Perfect for beginners.", rating: 4.7 },
      { user: "Lena", comment: "Very simple and clear.", rating: 4.6 }
    ]
  },
  {
    id: 4,
    title: "Network Security Fundamentals",
    instructor: "Jennifer Walsh",
    rating: 4.6,
    students: 1620,
    duration: "6 weeks",
    price: 99,
    category: "Cyber Security",
    level: "Beginner",
    language: "English",
    image: "/images/network-security.jpg",
    shortDesc:
      "Learn the basics of network security, firewalls, and intrusion detection systems.",
    fullDesc:
      "Understand modern network protection with hands-on labs about firewalls, IDS/IPS, and encryption.",
    learn: [
      "Understand cyber threats",
      "Configure firewalls and VPNs",
      "Use intrusion detection systems",
      "Secure network topologies"
    ],
    syllabus: [
      "Week 1: Intro to Cybersecurity",
      "Week 2: Firewalls & Filtering",
      "Week 3: IDS/IPS Tools",
      "Week 4: VPNs and Encryption",
      "Week 5-6: Labs and Case Studies"
    ],
    instructorBio:
      "Jennifer Walsh is a senior network engineer specializing in enterprise cybersecurity.",
    reviews: [
      { user: "Meena", comment: "Really helped me start my career.", rating: 4.6 }
    ]
  },
  {
    id: 5,
    title: "AI in Robotics: Machine Learning Applications",
    instructor: "Dr. Ravi Kumar",
    rating: 4.9,
    students: 2100,
    duration: "10 weeks",
    price: 299,
    category: "Robotics",
    level: "Advanced",
    language: "English",
    image: "/images/ai-robotics.jpg",
    shortDesc:
      "Integrate machine learning and AI algorithms into robotic systems.",
    fullDesc:
      "Combine artificial intelligence and robotics. Train models for robot vision, motion prediction, and object detection using TensorFlow and OpenCV.",
    learn: [
      "Use AI for robot decision-making",
      "Implement computer vision with OpenCV",
      "Train neural networks with TensorFlow",
      "Build an intelligent navigation system"
    ],
    syllabus: [
      "Week 1: AI & ML Basics",
      "Week 2-3: Vision with OpenCV",
      "Week 4-6: Neural Networks for Control",
      "Week 7-9: Reinforcement Learning",
      "Week 10: AI Robot Project"
    ],
    instructorBio:
      "Dr. Ravi Kumar is an AI researcher with 12+ years in autonomous robotics and ML development.",
    reviews: [
      { user: "Leo", comment: "Mind-blowing AI integration!", rating: 5 }
    ]
  },
  {
    id: 6,
    title: "Digital Forensics Investigation",
    instructor: "Robert Singh",
    rating: 4.8,
    students: 1750,
    duration: "9 weeks",
    price: 149,
    category: "Cyber Security",
    level: "Intermediate",
    language: "English",
    image: "/images/digital-forensics.jpg",
    shortDesc:
      "Learn digital forensics techniques for investigating cyber crimes and security incidents.",
    fullDesc:
      "Master forensic acquisition, evidence analysis, and malware tracing. Learn practical investigation methods for real-world cybercrimes.",
    learn: [
      "Understand digital evidence workflow",
      "Use forensic imaging tools",
      "Recover deleted data",
      "Investigate cybercrime cases"
    ],
    syllabus: [
      "Week 1: Intro to Forensics",
      "Week 2-3: Data Acquisition",
      "Week 4-5: Evidence Analysis",
      "Week 6-7: Malware Forensics",
      "Week 8-9: Final Case Study"
    ],
    instructorBio:
      "Robert Singh is a forensic analyst who has worked with cybersecurity agencies and law enforcement.",
    reviews: [
      { user: "Nina", comment: "Very professional and deep course.", rating: 4.8 }
    ]
  }
];
