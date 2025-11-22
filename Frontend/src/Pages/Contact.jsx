import { Mail, Phone, MapPin, Clock, Send } from 'lucide-react';
import { Link } from 'react-router-dom';

const Contact = () => {
  return (
    <div className="min-h-screen pt-8 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <section className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Get in{' '}
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Touch
            </span>
          </h1>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            Have questions about our courses or need assistance? We're here to help you succeed 
            in your technology learning journey.
          </p>
        </section>

        {/* Contact Info Grid */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          <div className="bg-gray-100 rounded-xl p-6 text-center border border-gray-200">
            <Mail className="h-8 w-8 text-cyan-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Email Us</h3>
            <p className="text-gray-600 text-sm">support@techlearnpro.com</p>
            <p className="text-gray-600 text-sm">admissions@techlearnpro.com</p>
          </div>

          <div className="bg-gray-100 rounded-xl p-6 text-center border border-gray-200">
            <Phone className="h-8 w-8 text-blue-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Call Us</h3>
            <p className="text-gray-600 text-sm">+1 (555) 123-4567</p>
            <p className="text-gray-600 text-sm">+1 (555) 987-6543</p>
          </div>

          <div className="bg-gray-100 rounded-xl p-6 text-center border border-gray-200">
            <MapPin className="h-8 w-8 text-purple-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Visit Us</h3>
            <p className="text-gray-600 text-sm">123 Tech Street</p>
            <p className="text-gray-600 text-sm">San Francisco, CA 94105</p>
          </div>

          <div className="bg-gray-100 rounded-xl p-6 text-center border border-gray-200">
            <Clock className="h-8 w-8 text-green-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Office Hours</h3>
            <p className="text-gray-600 text-sm">Mon - Fri: 9:00 AM - 6:00 PM PST</p>
            <p className="text-gray-600 text-sm">Sat - Sun: 10:00 AM - 4:00 PM PST</p>
          </div>
        </section>

        {/* Contact Form & Map */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {/* Contact Form */}
          <div className="bg-gray-50 rounded-xl p-8 border border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Send us a Message</h2>

            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    placeholder="John Doe"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    placeholder="john@example.com"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Subject
                </label>
                <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500">
                  <option>Course Inquiry</option>
                  <option>Technical Support</option>
                  <option>Billing Question</option>
                  <option>Partnership Opportunity</option>
                  <option>Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Message
                </label>
                <textarea
                  rows={6}
                  placeholder="Tell us how we can help you..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 resize-none"
                ></textarea>
              </div>

              <button className="w-full flex items-center justify-center space-x-2 px-6 py-3 bg-blue-500 text-white font-semibold rounded-lg hover:bg-blue-600 transition-all duration-200">
                <Send className="h-5 w-5" />
                <span>Send Message</span>
              </button>
            </form>
          </div>

          {/* Map & Info */}
          <div className="space-y-6">
            <div className="bg-gray-50 rounded-xl p-8 border border-gray-200">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Our Location</h3>
              <div className="bg-gray-100 rounded-lg h-64 flex items-center justify-center border border-gray-200">
                <div className="text-center text-gray-600">
                  <MapPin className="h-12 w-12 mx-auto mb-2" />
                  <p>Interactive Map</p>
                  <p className="text-sm">123 Tech Street, San Francisco, CA</p>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 rounded-xl p-8 border border-gray-200">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Quick Support</h3>
              <p className="text-gray-700 mb-4">
                Need immediate assistance? Our support team is available to help you.
              </p>
              <div className="space-y-3">
                <button className="w-full px-4 py-2 bg-cyan-100 text-cyan-600 border border-cyan-200 rounded-lg hover:bg-cyan-200 transition-colors duration-200">
                  Live Chat Support
                </button>
                <button className="w-full px-4 py-2 bg-blue-100 text-blue-600 border border-blue-200 rounded-lg hover:bg-blue-200 transition-colors duration-200">
                  Schedule a Call
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="bg-gray-50 rounded-xl p-8 border border-gray-200">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">Frequently Asked Questions</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gray-100 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">How do I enroll in a course?</h3>
              <p className="text-gray-700 text-sm leading-relaxed">
                Browse the catalog, select a course, click "Enroll Now" and start learning immediately.
              </p>
            </div>

            <div className="bg-gray-100 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Do you offer certificates?</h3>
              <p className="text-gray-700 text-sm leading-relaxed">
                Yes! Upon successful completion, you’ll receive a downloadable certificate.
              </p>
            </div>

            <div className="bg-gray-100 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Can I access courses on mobile devices?</h3>
              <p className="text-gray-700 text-sm leading-relaxed">
                Absolutely! The platform is fully responsive on desktop, tablet, and mobile.
              </p>
            </div>

            <div className="bg-gray-100 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">What if I need help during a course?</h3>
              <p className="text-gray-700 text-sm leading-relaxed">
                Multiple support channels are available: Q&A, forums, and help desk.
              </p>
            </div>
          </div>

        
        </section>
      </div>
    </div>
  );
};

export default Contact;
