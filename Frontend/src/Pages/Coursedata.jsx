import React from "react";
import { Link } from "react-router-dom";
import { Star, Clock, Users, PlayCircle } from "lucide-react";

const CourseCard = ({
  id,
  title,
  instructor,
  rating,
  students,
  duration,
  price,
  thumbnail,
  category,
  level,
  description,
}) => {
  const categoryColors = {
    robotics: "from-orange-400 to-red-400",
    cybersecurity: "from-blue-400 to-purple-500",
  };

  const levelColors = {
    Beginner: "text-green-600 bg-green-100",
    Intermediate: "text-yellow-600 bg-yellow-100",
    Advanced: "text-red-600 bg-red-100",
  };

  return (
    <div className="group bg-white rounded-xl overflow-hidden border border-gray-200 hover:border-blue-400 transition-all duration-300 hover:shadow-lg hover:scale-[1.02]">
      {/* Thumbnail + Category + Level */}
      <div className="relative overflow-hidden">
        <img
          src={thumbnail}
          alt={title}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
        />

        {/* Category Badge */}
        <div
          className={`absolute top-3 left-3 px-2 py-1 rounded-full text-xs font-medium text-white bg-gradient-to-r ${categoryColors[category]}`}
        >
          {category === "robotics" ? "Robotics" : "Cyber Security"}
        </div>

        {/* Level Badge */}
        <div
          className={`absolute top-3 right-3 px-2 py-1 rounded-full text-xs font-medium ${levelColors[level]}`}
        >
          {level}
        </div>

        {/* Hover Play Button */}
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <PlayCircle className="h-12 w-12 text-white/80" />
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-xl font-semibold mb-2 text-gray-900 group-hover:text-blue-600 transition-colors duration-200 line-clamp-2">
          {title}
        </h3>

        <p className="text-gray-600 text-sm mb-3 line-clamp-2">{description}</p>

        <p className="text-gray-800 mb-3 font-medium">by {instructor}</p>

        {/* Stats: Rating, Students, Duration */}
        <div className="flex items-center space-x-4 mb-4 text-sm text-gray-500">
          <div className="flex items-center space-x-1">
            <Star className="h-4 w-4 text-yellow-400 fill-current" />
            <span className="text-gray-800">{rating.toFixed(1)}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Users className="h-4 w-4" />
            <span>{students.toLocaleString()}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Clock className="h-4 w-4" />
            <span>{duration}</span>
          </div>
        </div>

        {/* Price + Button */}
        <div className="flex items-center justify-between">
          <div className="text-2xl font-bold">
            {price === "free" ? (
              <span className="text-green-600">Free</span>
            ) : (
              <span className="text-gray-900">${price}</span>
            )}
          </div>

          <Link
            to={`/course/${id}`}
            className="px-4 py-2 bg-gradient-to-r from-blue-500 to-indigo-600 text-white text-sm font-medium rounded-lg hover:from-blue-600 hover:to-indigo-700 transition-all duration-200 shadow-md"
          >
            View Course
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CourseCard;
