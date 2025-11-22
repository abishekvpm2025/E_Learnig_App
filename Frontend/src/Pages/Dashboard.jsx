// import React, { useState } from "react";

// const SimpleDashboard = () => {
//   const [courses, setCourses] = useState([]); // cards list store
//   const [input, setInput] = useState(""); // input box value store

//   // add course
//   const addCourse = () => {
//     if (input.trim() === "") return; // empty check
//     const newCourse = {
//       id: Date.now(),
//       title: input,
//     };
//     setCourses([...courses, newCourse]); // new card add
//     setInput(""); // clear input
//   };

//   return (
//     <div className="min-h-screen bg-white p-6">
//       <h1 className="text-2xl font-bold mb-4 text-gray-900">My Courses</h1>

//       {/* input + button */}
//       <div className="flex gap-2 mb-6">
//         <input
//           type="text"
//           value={input}
//           onChange={(e) => setInput(e.target.value)}
//           placeholder="Type course name"
//           className="border border-gray-300 rounded-lg p-2 flex-1"
//         />
//         <button
//           onClick={addCourse}
//           className="bg-cyan-500 hover:bg-cyan-600 text-white px-4 py-2 rounded-lg"
//         >
//           Add
//         </button>
//       </div>

//       {/* cards list */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
//         {courses.map((course) => (
//           <div
//             key={course.id}
//             className="p-4 bg-gray-100 rounded-lg shadow border"
//           >
//             <h2 className="font-semibold text-gray-800">{course.title}</h2>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default SimpleDashboard;




import React, { useState } from 'react';
import { BookOpen, Clock, Award, TrendingUp, PlayCircle, CheckCircle, Download } from 'lucide-react';

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');

  const enrolledCourses = [
    {
      id: '1',
      title: 'Advanced Robotics Programming with ROS',
      instructor: 'Dr. Sarah Chen',
      progress: 65,
      thumbnail: 'https://images.pexels.com/photos/2599244/pexels-photo-2599244.jpeg',
      category: 'robotics',
      totalLessons: 45,
      completedLessons: 29,
      timeSpent: '23h 45m',
      nextLesson: 'Computer Vision Integration',
      certificate: false
    },
    {
      id: '2',
      title: 'Network Security Fundamentals',
      instructor: 'Jennifer Walsh',
      progress: 100,
      thumbnail: 'https://images.pexels.com/photos/60504/security-protection-anti-virus-software-60504.jpeg',
      category: 'cybersecurity',
      totalLessons: 32,
      completedLessons: 32,
      timeSpent: '18h 30m',
      nextLesson: 'Course Completed',
      certificate: true
    },
    {
      id: '3',
      title: 'Introduction to Robotics',
      instructor: 'Prof. David Kim',
      progress: 35,
      thumbnail: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg',
      category: 'robotics',
      totalLessons: 28,
      completedLessons: 10,
      timeSpent: '8h 15m',
      nextLesson: 'Motors and Actuators',
      certificate: false
    }
  ];

  const achievements = [
    { id: 1, title: 'First Course Completed', description: 'Completed your first course', date: '2024-12-15', icon: '🎓' },
    { id: 2, title: 'Quick Learner', description: 'Completed 5 lessons in one day', date: '2024-12-10', icon: '⚡' },
    { id: 3, title: 'Robotics Explorer', description: 'Enrolled in 3 robotics courses', date: '2024-12-05', icon: '🤖' },
    { id: 4, title: 'Security Expert', description: 'Completed cybersecurity specialization', date: '2024-11-28', icon: '🛡️' }
  ];

  const certificates = [
    {
      id: 1,
      course: 'Network Security Fundamentals',
      instructor: 'Jennifer Walsh',
      completedDate: '2024-12-15',
      certificateId: 'TSP-NS-2024-001'
    }
  ];

  const stats = [
    { label: 'Courses Enrolled', value: '3', icon: BookOpen, color: 'text-blue-500' },
    { label: 'Hours Learned', value: '50.5', icon: Clock, color: 'text-green-500' },
    { label: 'Certificates', value: '1', icon: Award, color: 'text-yellow-500' },
    { label: 'Overall Progress', value: '67%', icon: TrendingUp, color: 'text-purple-500' }
  ];

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'courses', label: 'My Courses' },
    { id: 'certificates', label: 'Certificates' },
    { id: 'achievements', label: 'Achievements' }
  ];

  return (
    <div className="min-h-screen bg-gray-50 pt-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">Student Dashboard</h1>
          <p className="text-gray-600 text-lg">Track your learning progress and achievements</p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm hover:shadow-md transition-all">
                <div className="flex items-center justify-between mb-4">
                  <Icon className={`h-8 w-8 ${stat.color}`} />
                  <span className="text-2xl font-bold text-gray-800">{stat.value}</span>
                </div>
                <p className="text-gray-600 font-medium">{stat.label}</p>
              </div>
            );
          })}
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm mb-8">
          <div className="flex overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-4 font-medium whitespace-nowrap transition-all duration-200 ${
                  activeTab === tab.id
                    ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50'
                    : 'text-gray-600 hover:text-blue-600 hover:bg-gray-100'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        <div className="space-y-8">
          {activeTab === 'overview' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Continue Learning */}
              <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
                <h3 className="text-xl font-bold text-gray-800 mb-4">Continue Learning</h3>
                <div className="space-y-4">
                  {enrolledCourses
                    .filter((course) => course.progress < 100)
                    .map((course) => (
                      <div key={course.id} className="flex items-center space-x-4 p-4 bg-gray-100 rounded-lg hover:bg-gray-200 transition-all">
                        <img src={course.thumbnail} alt={course.title} className="w-16 h-16 rounded-lg object-cover" />
                        <div className="flex-1">
                          <h4 className="text-gray-800 font-medium line-clamp-1">{course.title}</h4>
                          <p className="text-gray-500 text-sm">Next: {course.nextLesson}</p>
                          <div className="mt-2 bg-gray-300 rounded-full h-2">
                            <div
                              className="bg-gradient-to-r from-blue-500 to-cyan-500 h-2 rounded-full transition-all duration-300"
                              style={{ width: `${course.progress}%` }}
                            ></div>
                          </div>
                          <p className="text-blue-600 text-sm mt-1">{course.progress}% complete</p>
                        </div>
                        <button className="p-2 bg-blue-500 hover:bg-blue-600 rounded-lg transition-colors duration-200">
                          <PlayCircle className="h-5 w-5 text-white" />
                        </button>
                      </div>
                    ))}
                </div>
              </div>

              {/* Recent Achievements */}
              <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
                <h3 className="text-xl font-bold text-gray-800 mb-4">Recent Achievements</h3>
                <div className="space-y-4">
                  {achievements.slice(0, 3).map((achievement) => (
                    <div key={achievement.id} className="flex items-center space-x-4 p-4 bg-gray-100 rounded-lg">
                      <div className="text-2xl">{achievement.icon}</div>
                      <div className="flex-1">
                        <h4 className="text-gray-800 font-medium">{achievement.title}</h4>
                        <p className="text-gray-500 text-sm">{achievement.description}</p>
                        <p className="text-gray-400 text-xs">{achievement.date}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'courses' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {enrolledCourses.map((course) => (
                <div key={course.id} className="bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-all overflow-hidden">
                  <div className="relative">
                    <img src={course.thumbnail} alt={course.title} className="w-full h-48 object-cover" />
                    <div className="absolute top-4 left-4">
                      <div
                        className={`px-3 py-1 rounded-full text-sm font-medium ${
                          course.category === 'robotics'
                            ? 'bg-orange-100 text-orange-600'
                            : 'bg-blue-100 text-blue-600'
                        }`}
                      >
                        {course.category === 'robotics' ? 'Robotics' : 'Cyber Security'}
                      </div>
                    </div>
                    {course.certificate && (
                      <div className="absolute top-4 right-4">
                        <Award className="h-8 w-8 text-yellow-500" />
                      </div>
                    )}
                  </div>

                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-gray-800 mb-2 line-clamp-2">{course.title}</h3>
                    <p className="text-gray-500 mb-4">by {course.instructor}</p>

                    <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                      <span>{course.completedLessons}/{course.totalLessons} lessons</span>
                      <span>{course.timeSpent}</span>
                    </div>

                    <div className="mb-4">
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-500">Progress</span>
                        <span className="text-blue-600">{course.progress}%</span>
                      </div>
                      <div className="bg-gray-300 rounded-full h-2">
                        <div
                          className="bg-gradient-to-r from-blue-500 to-cyan-500 h-2 rounded-full transition-all duration-300"
                          style={{ width: `${course.progress}%` }}
                        ></div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="text-sm text-gray-500">
                        {course.progress === 100 ? (
                          <span className="text-green-600 flex items-center space-x-1">
                            <CheckCircle className="h-4 w-4" />
                            <span>Completed</span>
                          </span>
                        ) : (
                          <span>Next: {course.nextLesson}</span>
                        )}
                      </div>

                      <button className="px-4 py-2 bg-gradient-to-r from-blue-500 to-cyan-500 text-white text-sm font-medium rounded-lg hover:from-blue-600 hover:to-cyan-600 transition-all duration-200">
                        {course.progress === 100 ? 'Review' : 'Continue'}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'certificates' && (
            <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
              <h3 className="text-xl font-bold text-gray-800 mb-6">Your Certificates</h3>
              {certificates.length > 0 ? (
                <div className="space-y-4">
                  {certificates.map((cert) => (
                    <div key={cert.id} className="p-6 bg-yellow-50 border border-yellow-200 rounded-xl">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-3">
                          <Award className="h-8 w-8 text-yellow-500" />
                          <div>
                            <h4 className="text-lg font-semibold text-gray-800">{cert.course}</h4>
                            <p className="text-gray-500">by {cert.instructor}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-gray-500">Completed</p>
                          <p className="text-gray-800 font-medium">{cert.completedDate}</p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="text-sm text-gray-600">Certificate ID: {cert.certificateId}</div>
                        <div className="flex space-x-3">
                          <button className="flex items-center space-x-2 px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition-colors duration-200">
                            <Download className="h-4 w-4" />
                            <span>Download</span>
                          </button>
                          <button className="px-4 py-2 text-blue-600 border border-blue-300 rounded-lg hover:bg-blue-50 transition-colors duration-200">
                            Share
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <Award className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                  <h4 className="text-lg font-medium text-gray-800 mb-2">No certificates yet</h4>
                  <p className="text-gray-500">Complete courses to earn certificates</p>
                </div>
              )}
            </div>
          )}

          {activeTab === 'achievements' && (
            <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
              <h3 className="text-xl font-bold text-gray-800 mb-6">Your Achievements</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {achievements.map((achievement) => (
                  <div key={achievement.id} className="p-6 bg-gray-100 rounded-xl">
                    <div className="flex items-center space-x-4 mb-3">
                      <div className="text-3xl">{achievement.icon}</div>
                      <div>
                        <h4 className="text-lg font-semibold text-gray-800">{achievement.title}</h4>
                        <p className="text-gray-500 text-sm">{achievement.description}</p>
                      </div>
                    </div>
                    <p className="text-gray-400 text-sm">{achievement.date}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
