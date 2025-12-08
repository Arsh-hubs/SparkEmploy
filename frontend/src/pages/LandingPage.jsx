import React from 'react';
import { Link } from 'react-router-dom';

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100">
  {/* Header is provided by the app Layout */}

      {/* Hero Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold text-blue-800 mb-6">
            SparkEmploy
          </h1>
          <p className="text-2xl text-blue-600 mb-8">
            Where Talent Spark Meets Real Opportunity
          </p>
          <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto">
            Transform your campus recruitment process with our automated platform that connects students, recruiters, and university administrators seamlessly.
          </p>
          <div className="space-x-4">
            <Link 
              to="/student-register" 
              className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition duration-200 inline-block"
            >
              Get Started as Student
            </Link>
            <Link 
              to="/recruiter-register" 
              className="bg-green-600 text-white px-8 py-3 rounded-lg hover:bg-green-700 transition duration-200 inline-block"
            >
              Post Jobs as Recruiter
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-blue-800 mb-12">
            Why Choose SparkEmploy?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: 'Automation',
                description: 'Streamline the entire recruitment process with automated shortlisting and scheduling.',
                icon: '⚡'
              },
              {
                title: 'Analytics',
                description: 'Get detailed insights and reports on placement statistics and recruitment trends.',
                icon: '📊'
              },
              {
                title: 'Communication',
                description: 'Seamless messaging and interview scheduling between students and recruiters.',
                icon: '💬'
              },
              {
                title: '24/7 Access',
                description: 'Platform available round the clock for all stakeholders.',
                icon: '🌐'
              }
            ].map((feature, index) => (
              <div key={index} className="text-center p-6 bg-blue-50 rounded-lg hover:shadow-md transition duration-200">
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-blue-800 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-blue-800 mb-12">
            How It Works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { 
                step: '1', 
                title: 'Register', 
                description: 'Students and recruiters create verified accounts',
                icon: '👥'
              },
              { 
                step: '2', 
                title: 'Connect', 
                description: 'Recruiters post jobs, students apply with profiles',
                icon: '🔗'
              },
              { 
                step: '3', 
                title: 'Recruit', 
                description: 'Automated shortlisting and interview scheduling',
                icon: '🎯'
              }
            ].map((item, index) => (
              <div key={index} className="text-center bg-white p-8 rounded-lg hover:shadow-md transition duration-200">
                <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  {item.icon}
                </div>
                <h3 className="text-xl font-semibold text-blue-800 mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-blue-800 mb-12">
            Trusted by Thousands
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { number: '10K+', label: 'Students Registered' },
              { number: '500+', label: 'Recruiting Companies' },
              { number: '5K+', label: 'Jobs Posted' },
              { number: '85%', label: 'Placement Rate' }
            ].map((stat, index) => (
              <div key={index} className="p-6">
                <div className="text-3xl font-bold text-blue-600 mb-2">{stat.number}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-blue-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Transform Campus Recruitment?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join thousands of students and recruiters who are already using SparkEmploy to find their perfect match.
          </p>
          <div className="space-x-4">
            <Link 
              to="/student-register" 
              className="bg-white text-blue-600 px-8 py-3 rounded-lg hover:bg-blue-50 transition duration-200 inline-block font-semibold"
            >
              Join as Student
            </Link>
            <Link 
              to="/recruiter-register" 
              className="bg-green-500 text-white px-8 py-3 rounded-lg hover:bg-green-600 transition duration-200 inline-block font-semibold border border-green-400"
            >
              Join as Recruiter
            </Link>
          </div>
        </div>
      </section>

  {/* Footer is provided by the app Layout */}
    </div>
  );
};

export default LandingPage;