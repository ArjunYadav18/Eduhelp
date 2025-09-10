import React from 'react';
import { BookOpen, Users, Download, Award, ArrowRight, Star, TrendingUp, Clock, Shield } from 'lucide-react';

const Hero = () => {
  const stats = [
    { icon: BookOpen, label: 'Resources', value: '1,500+' },
    { icon: Users, label: 'Students', value: '10,000+' },
    { icon: Download, label: 'Downloads', value: '25,000+' },
    { icon: Award, label: 'Branches', value: '8' },
  ];

  const features = [
    {
      icon: BookOpen,
      title: 'Comprehensive Library',
      description: 'Access thousands of study materials, notes, and resources across all engineering branches',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: TrendingUp,
      title: 'Smart Recommendations',
      description: 'Get personalized resource suggestions based on your branch, semester, and study patterns',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: Clock,
      title: 'Always Updated',
      description: 'Fresh content added regularly by verified contributors and academic experts',
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: Shield,
      title: 'Quality Assured',
      description: 'All resources are reviewed and verified for accuracy and relevance',
      color: 'from-orange-500 to-red-500'
    }
  ];

  const testimonials = [
    {
      name: 'Arjun Sharma',
      branch: 'Software Engineering',
      semester: '6th Semester',
      text: 'EduHelp has been a game-changer for my studies. The quality of notes and assignments available here is exceptional!',
      rating: 5
    },
    {
      name: 'Priya Patel',
      branch: 'Computer Engineering',
      semester: '4th Semester',
      text: 'Found all my database and networking resources here. The search functionality is incredibly helpful.',
      rating: 5
    },
    {
      name: 'Rohit Kumar',
      branch: 'Information Technology',
      semester: '8th Semester',
      text: 'The event notifications helped me participate in multiple hackathons. Great platform for DTU students!',
      rating: 5
    }
  ];

  const branches = [
    { code: 'SE', name: 'Software Engineering', students: '1,200+' },
    { code: 'COE', name: 'Computer Engineering', students: '1,100+' },
    { code: 'IT', name: 'Information Technology', students: '900+' },
    { code: 'ECE', name: 'Electronics & Communication', students: '800+' },
    { code: 'ME', name: 'Mechanical Engineering', students: '1,000+' },
    { code: 'CE', name: 'Civil Engineering', students: '700+' },
    { code: 'EE', name: 'Electrical Engineering', students: '600+' },
    { code: 'BT', name: 'Biotechnology', students: '400+' },
  ];

  return (
    <div className="bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Main Hero Section */}
      <div className="min-h-screen flex items-center justify-center py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="mb-8">
              <span className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium bg-gradient-to-r from-blue-100 to-purple-100 text-blue-800 mb-4">
                <Star className="h-4 w-4 mr-2" />
                Trusted by 10,000+ DTU Students
              </span>
            </div>
            
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-gray-900 mb-8 leading-tight">
              Your Academic{' '}
              <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                Success Hub
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl lg:text-3xl text-gray-600 mb-12 max-w-4xl mx-auto leading-relaxed">
              Access premium study materials, notes, assignments, and resources tailored for DTU students. 
              Your path to academic excellence starts here.
            </p>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-6 mb-16">
              <button className="group bg-gradient-to-r from-blue-600 to-purple-600 text-white px-10 py-5 rounded-xl text-xl font-semibold hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 flex items-center space-x-3">
                <span>Explore Resources</span>
                <ArrowRight className="h-6 w-6 group-hover:translate-x-1 transition-transform duration-200" />
              </button>
              <button className="border-2 border-gray-300 text-gray-700 px-10 py-5 rounded-xl text-xl font-semibold hover:border-blue-400 hover:text-blue-600 hover:shadow-lg transition-all duration-300">
                Join Community
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={index}
                    className="bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300"
                  >
                    <div className="bg-gradient-to-r from-blue-500 to-purple-500 p-4 rounded-2xl w-20 h-20 mx-auto mb-6 flex items-center justify-center">
                      <Icon className="h-10 w-10 text-white" />
                    </div>
                    <div className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
                      {stat.value}
                    </div>
                    <div className="text-gray-600 font-medium text-lg">
                      {stat.label}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Why Choose <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">EduHelp?</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Built specifically for DTU students, by DTU students. Experience the difference with our comprehensive academic platform.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 border border-gray-100"
                >
                  <div className={`bg-gradient-to-r ${feature.color} p-4 rounded-2xl w-16 h-16 mb-6 flex items-center justify-center`}>
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">{feature.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Branches Section */}
      <div className="py-24 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Resources for <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Every Branch</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive study materials available for all engineering disciplines at DTU
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {branches.map((branch, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-200 border border-gray-100"
              >
                <div className="text-center">
                  <div className="bg-gradient-to-r from-blue-500 to-purple-500 text-white text-2xl font-bold rounded-lg p-4 mb-4 mx-auto w-16 h-16 flex items-center justify-center">
                    {branch.code}
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{branch.name}</h3>
                  <p className="text-gray-600 text-sm mb-3">{branch.students} students</p>
                  <button className="text-blue-600 hover:text-blue-700 font-medium text-sm">
                    View Resources →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Testimonials Section */}
      <div className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              What Students <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Say</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Join thousands of satisfied students who have transformed their academic journey with EduHelp
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-8 shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-200"
              >
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 mb-6 leading-relaxed italic">"{testimonial.text}"</p>
                <div>
                  <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                  <p className="text-gray-600 text-sm">{testimonial.branch}</p>
                  <p className="text-gray-500 text-sm">{testimonial.semester}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-24 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Excel in Your Studies?
          </h2>
          <p className="text-xl text-blue-100 mb-10 leading-relaxed">
            Join the EduHelp community today and get access to premium study resources, 
            expert guidance, and a supportive network of fellow DTU students.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-6">
            <button className="bg-white text-blue-600 px-10 py-5 rounded-xl text-xl font-semibold hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300">
              Get Started Free
            </button>
            <button className="border-2 border-white text-white px-10 py-5 rounded-xl text-xl font-semibold hover:bg-white hover:text-blue-600 transition-all duration-300">
              Learn More
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;