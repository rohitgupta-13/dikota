import React from 'react';
import { Target, Eye, Heart, Award, Users, Clock, Shield, ThumbsUp } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block bg-orange-100 text-orange-600 px-4 py-1.5 rounded-full text-sm font-medium mb-4">
            About Us
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Know More About <span className="text-orange-500">dikota</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We are committed to providing exceptional services and helping our clients achieve their business goals.
          </p>
        </div>

        {/* Company Story */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          {/* Left - Image Placeholder */}
          <div className="relative">
            <div className="bg-gradient-to-br from-orange-400 to-orange-600 rounded-3xl p-8 h-80 md:h-96 flex items-center justify-center">
              <div className="text-center text-white">
                <Users className="w-20 h-20 mx-auto mb-4 opacity-80" />
                <p className="text-xl font-semibold">Building Future Together</p>
              </div>
            </div>
            {/* Floating Card */}
            <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl shadow-xl p-6 max-w-xs">
              <div className="flex items-center space-x-3">
                <div className="bg-orange-100 p-3 rounded-xl">
                  <Award className="w-8 h-8 text-orange-500" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900">5+</p>
                  <p className="text-sm text-gray-500">Years Experience</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Content */}
          <div className="space-y-6">
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900">
              Our <span className="text-orange-500">Story</span>
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Welcome to <strong>dikota</strong>! We are a trusted company dedicated to providing 
              top-quality solutions to our clients. Since our inception, we have been committed 
              to excellence and customer satisfaction.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Our team of experts works tirelessly to understand your unique needs and deliver 
              customized solutions that drive real results. We believe in building long-term 
              relationships with our clients based on trust, transparency, and exceptional service.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <span className="bg-orange-50 text-orange-700 px-4 py-2 rounded-lg text-sm font-medium">
                ✓ Trusted by 500+ Clients
              </span>
              <span className="bg-orange-50 text-orange-700 px-4 py-2 rounded-lg text-sm font-medium">
                ✓ 98% Satisfaction Rate
              </span>
            </div>
          </div>
        </div>

        {/* Mission & Vision */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {/* Mission */}
          <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-3xl p-8 text-center">
            <div className="bg-white w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-md">
              <Target className="w-8 h-8 text-orange-500" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-4">Our Mission</h3>
            <p className="text-gray-600">
              To deliver innovative solutions that help businesses grow and succeed while maintaining the highest standards of quality and professionalism.
            </p>
          </div>

          {/* Vision */}
          <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-3xl p-8 text-center">
            <div className="bg-white w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-md">
              <Eye className="w-8 h-8 text-gray-700" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-4">Our Vision</h3>
            <p className="text-gray-600">
              To be the most trusted partner for businesses seeking quality solutions, leading the industry with innovation and excellence.
            </p>
          </div>

          {/* Values */}
          <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-3xl p-8 text-center">
            <div className="bg-white w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-md">
              <Heart className="w-8 h-8 text-orange-500" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-4">Our Values</h3>
            <p className="text-gray-600">
              Integrity, Innovation, Customer Focus, Teamwork, and Continuous Improvement guide everything we do at dikota.
            </p>
          </div>
        </div>

        {/* Why Choose Us - Benefits */}
        <div className="bg-gray-50 rounded-3xl p-8 md:p-12">
          <h3 className="text-2xl md:text-3xl font-bold text-center text-gray-900 mb-12">
            Why Choose <span className="text-orange-500">dikota</span>?
          </h3>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Benefit 1 */}
            <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition-shadow">
              <div className="bg-orange-100 w-14 h-14 rounded-xl flex items-center justify-center mb-4">
                <Users className="w-7 h-7 text-orange-500" />
              </div>
              <h4 className="font-bold text-gray-900 mb-2">Expert Team</h4>
              <p className="text-gray-600 text-sm">
                Our skilled professionals bring years of experience and expertise to every project.
              </p>
            </div>

            {/* Benefit 2 */}
            <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition-shadow">
              <div className="bg-orange-100 w-14 h-14 rounded-xl flex items-center justify-center mb-4">
                <Clock className="w-7 h-7 text-orange-500" />
              </div>
              <h4 className="font-bold text-gray-900 mb-2">Fast Delivery</h4>
              <p className="text-gray-600 text-sm">
                We understand your deadlines and deliver projects on time, every time.
              </p>
            </div>

            {/* Benefit 3 */}
            <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition-shadow">
              <div className="bg-orange-100 w-14 h-14 rounded-xl flex items-center justify-center mb-4">
                <Shield className="w-7 h-7 text-orange-500" />
              </div>
              <h4 className="font-bold text-gray-900 mb-2">Secure & Reliable</h4>
              <p className="text-gray-600 text-sm">
                Your data and projects are safe with us. We maintain strict security standards.
              </p>
            </div>

            {/* Benefit 4 */}
            <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition-shadow">
              <div className="bg-orange-100 w-14 h-14 rounded-xl flex items-center justify-center mb-4">
                <ThumbsUp className="w-7 h-7 text-orange-500" />
              </div>
              <h4 className="font-bold text-gray-900 mb-2">Quality Assured</h4>
              <p className="text-gray-600 text-sm">
                We don't compromise on quality. Every deliverable meets the highest standards.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default About;