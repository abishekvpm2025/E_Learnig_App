import { useParams, Link } from "react-router-dom";
import { courses } from "../data/courseData";


export default function CourseDetail() {
  const { id } = useParams();
  const course = courses.find(c => c.id === parseInt(id));

  if (!course)
    return <h2 className="text-center text-red-500 mt-10">Course not found</h2>;

  return (
    <div className="bg-white">
      {/* Header Section */}
      <div className="bg-gray-900 text-white p-8">
        <h1 className="text-3xl font-bold mb-2">{course.title}</h1>
        <p className="text-gray-300 mb-3">{course.shortDesc}</p>
        <p className="flex items-center gap-3 text-sm">
          ⭐ {course.rating} | 👩‍🎓 {course.students.toLocaleString()} students | ⏱ {course.duration}
        </p>
        <p className="mt-2">Instructor: {course.instructor}</p>
        <div className="mt-5">
          <button className="bg-cyan-500 text-white px-6 py-2 rounded-lg text-lg hover:bg-cyan-600">
            Enroll Now {course.price === 0 ? "(Free)" : `$${course.price}`}
          </button>
        </div>
      </div>

      {/* Course Main Content */}
      <div className="max-w-5xl mx-auto p-8 space-y-10">
        {/* What you'll learn */}
        <div>
          <h2 className="text-2xl font-semibold mb-4">What you'll learn</h2>
          <ul className="grid grid-cols-2 gap-3 text-gray-700">
            {course.learn.map((point, i) => (
              <li key={i}>✅ {point}</li>
            ))}
          </ul>
        </div>

        {/* Full Description */}
        <div>
          <h2 className="text-2xl font-semibold mb-3">Course Description</h2>
          <p className="text-gray-700">{course.fullDesc}</p>
        </div>

        {/* Syllabus */}
        <div>
          <h2 className="text-2xl font-semibold mb-4">Course Content</h2>
          <ul className="space-y-2">
            {course.syllabus.map((topic, i) => (
              <li key={i} className="bg-gray-100 p-3 rounded-lg">
                📘 {topic}
              </li>
            ))}
          </ul>
        </div>

        {/* Instructor */}
        <div>
          <h2 className="text-2xl font-semibold mb-4">Instructor</h2>
          <div className="bg-gray-50 p-4 rounded-lg">
            <p className="font-bold">{course.instructor}</p>
            <p className="text-gray-600 mt-2">{course.instructorBio}</p>
          </div>
        </div>

        {/* Reviews */}
        <div>
          <h2 className="text-2xl font-semibold mb-4">Student Reviews</h2>
          {course.reviews.map((r, i) => (
            <div key={i} className="border-b py-3">
              <p className="font-semibold">{r.user}</p>
              <p className="text-gray-600">{r.comment}</p>
              <p className="text-yellow-500">⭐ {r.rating}</p>
            </div>
          ))}
        </div>

        <div className="mt-6">
          <Link to="/">
            <button className="bg-gray-300 px-4 py-2 rounded-lg hover:bg-gray-400">
              ← Back to Courses
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}
