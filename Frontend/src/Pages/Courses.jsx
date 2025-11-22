import React from "react";
import CourseCard from "./Coursedata";

const Courses = () => {
  // Full static courses data
  const courses = [
    {
      id: "1",
      title: "Advanced Robotics Programming with ROS",
      instructor: "Dr. Sarah Chen",
      rating: 4.8,
      students: 2340,
      duration: "12 weeks",
      price: 199,
      thumbnail:
        "https://images.pexels.com/photos/2599244/pexels-photo-2599244.jpeg",
      category: "robotics",
      level: "Advanced",
      description:
        "Master Robot Operating System (ROS) and build autonomous robots from scratch.",
    },
    {
      id: "2",
      title: "Ethical Hacking & Penetration Testing",
      instructor: "Marcus Rodriguez",
      rating: 4.9,
      students: 3156,
      duration: "10 weeks",
      price: 249,
      thumbnail:
        "https://images.pexels.com/photos/5240547/pexels-photo-5240547.jpeg",
      category: "cybersecurity",
      level: "Intermediate",
      description:
        "Learn professional penetration testing techniques and ethical hacking methodologies.",
    },
    {
      id: "3",
      title: "Introduction to Robotics",
      instructor: "Prof. David Kim",
      rating: 4.7,
      students: 1890,
      duration: "8 weeks",
      price: "free",
      thumbnail:
        "https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg",
      category: "robotics",
      level: "Beginner",
      description:
        "Start your robotics journey with fundamentals of mechanics, electronics, and programming.",
    },
    {
      id: "4",
      title: "Network Security Fundamentals",
      instructor: "Jennifer Walsh",
      rating: 4.6,
      students: 2780,
      duration: "6 weeks",
      price: 149,
      thumbnail:
        "https://images.pexels.com/photos/60504/security-protection-anti-virus-software-60504.jpeg",
      category: "cybersecurity",
      level: "Beginner",
      description:
        "Learn the basics of network security, firewalls, and intrusion detection systems.",
    },
    {
      id: "5",
      title: "AI in Robotics: Machine Learning Applications",
      instructor: "Dr. Alex Thompson",
      rating: 4.8,
      students: 1654,
      duration: "14 weeks",
      price: 299,
      thumbnail:
        "https://images.pexels.com/photos/8386434/pexels-photo-8386434.jpeg",
      category: "robotics",
      level: "Advanced",
      description:
        "Integrate machine learning and AI algorithms into robotic systems.",
    },
    {
      id: "6",
      title: "Digital Forensics Investigation",
      instructor: "Robert Singh",
      rating: 4.7,
      students: 2100,
      duration: "9 weeks",
      price: 189,
      thumbnail:
        "https://images.pexels.com/photos/5380643/pexels-photo-5380643.jpeg",
      category: "cybersecurity",
      level: "Intermediate",
      description:
        "Learn digital forensics techniques for investigating cyber crimes and security incidents.",
    },
  ];

  return (
    <div className="min-h-screen pt-8 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            All Courses
          </h1>
          <p className="text-gray-600 text-lg">
            Discover our comprehensive catalog of robotics and cybersecurity
            courses
          </p>
        </div>

        {/* Courses Grid */}
        <div className="grid gap-8 mb-12 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {courses.map((course) => (
            <CourseCard key={course.id} {...course} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Courses;
