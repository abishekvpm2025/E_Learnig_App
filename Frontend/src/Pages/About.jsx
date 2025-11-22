import { Users, Target, Award, Globe } from 'lucide-react';

const About = () => {
  return (
    <div className="min-h-screen pt-8 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <section className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            About{' '}
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              TechLearn Pro
            </span>
          </h1>
          <p className="text-xl text-gray-700 max-w-4xl mx-auto leading-relaxed">
            We're dedicated to empowering the next generation of technology professionals through 
            comprehensive, hands-on education in robotics and cybersecurity. Our mission is to bridge 
            the gap between academic theory and real-world application.
          </p>
        </section>

        {/* Mission & Vision */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          <div className="bg-gray-50 border border-gray-200 rounded-xl p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h2>
            <p className="text-gray-700 leading-relaxed">
              To provide cutting-edge, practical education in robotics and cybersecurity that prepares 
              students for successful careers in technology. We believe in learning by doing, combining 
              theoretical knowledge with hands-on projects that solve real-world problems.
            </p>
          </div>
          
          <div className="bg-gray-50 border border-gray-200 rounded-xl p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h2>
            <p className="text-gray-700 leading-relaxed">
              To be the world's leading platform for advanced technology education, fostering innovation 
              and creating a community of skilled professionals who shape the future of robotics, 
              artificial intelligence, and cybersecurity.
            </p>
          </div>
        </section>

        {/* Values */}
        <section className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Core Values</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              These principles guide everything we do, from course design to student support
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-gray-50 rounded-xl p-6 border border-gray-200 text-center">
              <Target className="h-12 w-12 text-cyan-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Excellence</h3>
              <p className="text-gray-700 text-sm leading-relaxed">
                We maintain the highest standards in education and technology, ensuring our students receive world-class training.
              </p>
            </div>
            <div className="bg-gray-50 rounded-xl p-6 border border-gray-200 text-center">
              <Users className="h-12 w-12 text-blue-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Community</h3>
              <p className="text-gray-700 text-sm leading-relaxed">
                We foster a collaborative learning environment where students, instructors, and industry experts connect and grow together.
              </p>
            </div>
            <div className="bg-gray-50 rounded-xl p-6 border border-gray-200 text-center">
              <Award className="h-12 w-12 text-purple-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Innovation</h3>
              <p className="text-gray-700 text-sm leading-relaxed">
                We stay at the forefront of technology, continuously updating our curriculum to match industry demands.
              </p>
            </div>
            <div className="bg-gray-50 rounded-xl p-6 border border-gray-200 text-center">
              <Globe className="h-12 w-12 text-green-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Accessibility</h3>
              <p className="text-gray-700 text-sm leading-relaxed">
                We make cutting-edge technology education accessible to learners worldwide, regardless of background or location.
              </p>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="bg-gray-100 rounded-xl p-8 border border-gray-200 mb-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-3xl md:text-4xl font-bold text-cyan-400 mb-2">50K+</div>
              <div className="text-gray-700">Students Taught</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-blue-400 mb-2">200+</div>
              <div className="text-gray-700">Courses Available</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-purple-400 mb-2">25K+</div>
              <div className="text-gray-700">Certificates Earned</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-green-400 mb-2">98%</div>
              <div className="text-gray-700">Success Rate</div>
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Meet Our Expert Team</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Learn from industry leaders with decades of combined experience in robotics and cybersecurity
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-gray-50 rounded-xl overflow-hidden border border-gray-200">
              <div className="aspect-square overflow-hidden">
                <img
                  src="https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg"
                  alt="Dr. Sarah Chen"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 text-center">
                <h3 className="text-lg font-semibold text-gray-900 mb-1">Dr. Sarah Chen</h3>
                <p className="text-cyan-400 text-sm mb-2">Co-Founder & CTO</p>
                <p className="text-gray-700 text-sm">Robotics & AI</p>
              </div>
            </div>
            <div className="bg-gray-50 rounded-xl overflow-hidden border border-gray-200">
              <div className="aspect-square overflow-hidden">
                <img
                  src="https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg"
                  alt="Marcus Rodriguez"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 text-center">
                <h3 className="text-lg font-semibold text-gray-900 mb-1">Marcus Rodriguez</h3>
                <p className="text-cyan-400 text-sm mb-2">Head of Cybersecurity</p>
                <p className="text-gray-700 text-sm">Ethical Hacking</p>
              </div>
            </div>
            <div className="bg-gray-50 rounded-xl overflow-hidden border border-gray-200">
              <div className="aspect-square overflow-hidden">
                <img
                  src="https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg"
                  alt="Prof. David Kim"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 text-center">
                <h3 className="text-lg font-semibold text-gray-900 mb-1">Prof. David Kim</h3>
                <p className="text-cyan-400 text-sm mb-2">Education Director</p>
                <p className="text-gray-700 text-sm">Robotics Education</p>
              </div>
            </div>
            <div className="bg-gray-50 rounded-xl overflow-hidden border border-gray-200">
              <div className="aspect-square overflow-hidden">
                <img
                  src="https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg"
                  alt="Jennifer Walsh"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 text-center">
                <h3 className="text-lg font-semibold text-gray-900 mb-1">Jennifer Walsh</h3>
                <p className="text-cyan-400 text-sm mb-2">Lead Security Instructor</p>
                <p className="text-gray-700 text-sm">Network Security</p>
              </div>
            </div>
          </div>
        </section>

        {/* Story */}
        <section className="bg-gray-50 rounded-xl p-8 border border-gray-200 mb-16">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">Our Story</h2>
            <div className="space-y-6 text-gray-700 leading-relaxed">
              <p>
                Founded in 2020 by a team of passionate technologists and educators, TechLearn Pro emerged 
                from a simple observation: the growing gap between academic education and industry needs 
                in the rapidly evolving fields of robotics and cybersecurity.
              </p>
              <p>
                Our founders recognized that students needed more than theoretical knowledge—they needed practical, hands-on experience 
                with real-world applications. This realization led to the creation of our unique curriculum 
                that combines cutting-edge research with industry best practices.
              </p>
              <p>
                Today, TechLearn Pro serves students from over 100 countries, offering comprehensive courses 
                that have launched thousands of successful careers in robotics, AI development, 
                cybersecurity analysis, and ethical hacking.
              </p>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="text-center py-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Ready to Start Your Journey?</h2>
          <p className="text-gray-600 text-lg mb-8 max-w-2xl mx-auto">
            Join our community of learners and take the first step towards mastering the future of technology
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold rounded-lg hover:from-cyan-600 hover:to-blue-700 transition-all duration-300">
              Browse Courses
            </button>
            <button className="px-8 py-4 bg-gray-100 text-cyan-600 font-semibold rounded-lg hover:bg-gray-200 transition-all duration-200 border border-cyan-200">
              Contact Us
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;
