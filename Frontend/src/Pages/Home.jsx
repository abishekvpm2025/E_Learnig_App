import { ArrowRight, ArrowRightIcon, Award, BookOpen, Play, Users, Zap } from "lucide-react";
import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  const featuredCourses = [
    {
      id: "1",
      title: "Advanced Robotics Programming with ROS",
      instructor: "Dr. Sarah Chen",
      rating: 4.8,
      students: 2340,
      duration: "12 weeks",
      price: "$199",
      thumbnail: "https://images.pexels.com/photos/2599244/pexels-photo-2599244.jpeg",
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
      price: "$249",
      thumbnail: "https://images.pexels.com/photos/5240547/pexels-photo-5240547.jpeg",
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
      price: "Free",
      thumbnail: "https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg",
      category: "robotics",
      level: "Beginner",
      description:
        "Start your robotics journey with fundamentals of mechanics, electronics, and programming.",
    },
  ];

  const stats = [
    { icon: Users, label: "Active Students", value: "50K+" },
    { icon: BookOpen, label: "Courses", value: "200+" },
    { icon: Award, label: "Certificates", value: "25K+" },
    { icon: Zap, label: "Success Rate", value: "98%" },
  ];

  return (
    <section className="min-h-screen w-full bg-white">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-white">
        <div className="relative min-h-screen flex flex-col justify-center text-gray-900 px-4 sm:px-8 lg:px-16">
          <h1 className="text-center text-4xl sm:text-5xl lg:text-6xl font-bold mb-5">
            Master the Future of
            <span className="bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 bg-clip-text text-transparent pl-2">
              Technology
            </span>
          </h1>
          <p className="max-w-3xl text-lg sm:text-xl text-center mx-auto text-gray-600">
            Advance your career with cutting-edge courses in Robotics and Cyber Security. Learn
            from industry experts and build real-world projects.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6 mt-8">
            <button className="group px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold rounded-lg hover:from-cyan-600 hover:to-blue-700 transition-all duration-300 shadow-lg hover:shadow-cyan-500/25 flex items-center justify-center space-x-2">
              <ArrowRightIcon /> <span>Explore Courses</span>
            </button>
            <button className="group px-8 py-4 bg-white text-gray-800 font-semibold rounded-lg hover:bg-gray-100 transition-all duration-300 flex items-center justify-center space-x-2 border border-gray-300">
              <Play /> <span>Watch Demo</span>
            </button>
          </div>

          {/* Stats Section */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-30 mt-12 max-w-6xl mx-auto">
            {stats.map((stat, idx) => (
              <div
                key={idx}
                className="text-xl flex flex-col items-center justify-center gap-2 h-40 w-70 bg-gray-200 rounded-2xl border border-gray-200"
              >
                <stat.icon className="h-8 w-8 text-cyan-500" />
                <div className="text-gray-700">{stat.label}</div>
                <div className="font-bold text-lg text-gray-900">{stat.value}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Featured Courses Section */}
      <div className="bg-gray-50 py-16">
        <div className="text-center text-gray-900 mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold mb-2">Featured Courses</h2>
          <p className="text-lg sm:text-xl text-gray-600">
            Start your learning journey with our most popular and highly-rated courses
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-6 px-4 sm:px-8">
          {featuredCourses.map((course) => (
            <div
              key={course.id}
              className="bg-white text-gray-900 rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 w-90 border border-gray-200"
            >
              <img
                src={course.thumbnail}
                alt={course.title}
                className="w-full h-48 object-cover rounded-t-2xl"
              />
              <div className="p-4 flex flex-col gap-2">
                <h3 className="text-xl font-bold">{course.title}</h3>
                <p className="text-sm text-gray-600">{course.description}</p>
                <p className="text-sm font-medium mt-2">Instructor: {course.instructor}</p>
                <div className="flex justify-between mt-3 text-sm text-gray-500">
                  <span>⭐ {course.rating}</span>
                  <span>{course.students} students</span>
                  <span>{course.duration}</span>
                </div>
                <div className="flex justify-between items-center mt-4">
                  <span className="font-bold text-lg">{course.price}</span>
                  <button className="px-4 py-2 bg-cyan-500 text-white rounded-lg hover:bg-cyan-600 transition">
                    View Course
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Categories Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Course Categories</h2>
            <p className="text-xl text-gray-600">
              Choose your path and become an expert in cutting-edge technology
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Link
              to="/courses?category=robotics"
              className="group relative p-8 bg-gradient-to-br from-orange-50 to-red-50 rounded-xl border border-orange-200 hover:border-orange-400 transition-all duration-300"
            >
              <div className="absolute top-6 right-6">
                <ArrowRight className="h-6 w-6 text-orange-400 group-hover:translate-x-1 transition-transform duration-200" />
              </div>

              <div className="mb-4">
                <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-500 rounded-xl flex items-center justify-center mb-4">
                  <span className="text-2xl">🤖</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Robotics</h3>
                <p className="text-gray-600">
                  Build autonomous robots, learn ROS, AI integration, and advanced robotics
                  programming.
                </p>
              </div>

              <div className="flex items-center space-x-4 text-sm text-gray-500">
                <span>25+ Courses</span>
                <span>•</span>
                <span>Beginner to Advanced</span>
              </div>
            </Link>

            <Link
              to="/courses?category=cybersecurity"
              className="group relative p-8 bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl border border-blue-200 hover:border-blue-400 transition-all duration-300"
            >
              <div className="absolute top-6 right-6">
                <ArrowRight className="h-6 w-6 text-blue-400 group-hover:translate-x-1 transition-transform duration-200" />
              </div>

              <div className="mb-4">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center mb-4">
                  <span className="text-2xl">🛡️</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Cyber Security</h3>
                <p className="text-gray-600">
                  Master ethical hacking, penetration testing, network security, and digital
                  forensics.
                </p>
              </div>

              <div className="flex items-center space-x-4 text-sm text-gray-500">
                <span>30+ Courses</span>
                <span>•</span>
                <span>All Skill Levels</span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-cyan-50 to-blue-50 border-y border-cyan-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Ready to Start Learning?
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Join thousands of students already mastering the future of technology
          </p>

          <Link
            to="/signup"
            className="inline-flex items-center space-x-2 px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold rounded-lg hover:from-cyan-600 hover:to-blue-700 transition-all duration-300 shadow-lg hover:shadow-cyan-500/25"
          >
            <span>Get Started Today</span>
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>
    </section>
  );
};

export default Home;
