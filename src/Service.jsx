import React from 'react';
import { 
  ArrowRight, 
  Code2, 
  Video, 
  Palette, 
  TrendingUp, 
  CheckCircle2, 
  Sparkles 
} from 'lucide-react';

const Service = () => {
  const services = [
    {
      title: 'MERN Stack Development',
      description: 'Master the art of full-stack web development with the latest AI coding assistants.',
      features: ['HTML, CSS & Tailwind', 'JavaScript & React', 'Node, Express & MongoDB'],
      icon: Code2,
      color: 'blue',
      badge: 'AI Integrated'
    },
    {
      title: 'Pro Video Editing',
      description: 'High-end video editing course from basics to advanced cinematic storytelling.',
      features: ['Premiere Pro & After Effects', 'AI Voice & Scripting', 'Viral Content Strategy'],
      icon: Video,
      color: 'orange',
      badge: 'Trending'
    },
    {
      title: 'Fashion Designing',
      description: 'Creative fashion design course combined with AI trend analysis and digital sketching.',
      features: ['Textile & Pattern Making', 'Digital Illustrations', 'AI Fashion Styling'],
      icon: Palette,
      color: 'rose',
      badge: 'New'
    },
    {
      title: 'Business Promotion',
      description: 'Scale your brand with data-driven marketing and AI-powered automation.',
      features: ['Social Media Growth', 'SEO & Lead Generation', 'AI Marketing Tools'],
      icon: TrendingUp,
      color: 'green',
      badge: 'Bestseller'
    }
  ];

  const getColorClasses = (color) => {
    const colors = {
      blue: 'bg-blue-100 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400',
      orange: 'bg-orange-100 text-orange-600 dark:bg-orange-500/10 dark:text-orange-400',
      rose: 'bg-rose-100 text-rose-600 dark:bg-rose-500/10 dark:text-rose-400',
      green: 'bg-green-100 text-green-600 dark:bg-green-500/10 dark:text-green-400',
    };
    return colors[color] || colors.orange;
  };

  return (
    <section id="services" className="py-24 transition-colors duration-500 bg-slate-50 dark:bg-gray-950 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-flex items-center bg-orange-100 dark:bg-orange-500/10 text-orange-600 dark:text-orange-400 px-4 py-1.5 rounded-full text-sm font-bold mb-4 border border-orange-200 dark:border-orange-500/20">
            <Sparkles className="w-4 h-4 mr-2" />
            Skill Mastery Programs
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white mb-4 tracking-tight">
            Our Premium <span className="text-orange-500">Courses</span> & Services
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto font-medium">
            Learn high-demand skills like Full Stack, Video Editing, and Fashion Design with AI-powered curricula.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <div 
              key={index}
              className="group relative bg-white dark:bg-gray-900 rounded-[2rem] p-8 shadow-sm border border-gray-100 dark:border-gray-800 hover:border-orange-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-orange-500/10 flex flex-col h-full"
            >
              {/* Floating Badge */}
              <span className="absolute top-4 right-4 text-[10px] font-black uppercase tracking-widest bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400 px-2 py-1 rounded-md">
                {service.badge}
              </span>

              {/* Icon */}
              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-all duration-500 group-hover:rotate-6 group-hover:scale-110 ${getColorClasses(service.color)} shadow-lg shadow-current/5`}>
                <service.icon className="w-8 h-8" />
              </div>

              {/* Title */}
              <h3 className="text-xl font-black text-gray-900 dark:text-white mb-3 tracking-tight group-hover:text-orange-500 transition-colors">
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-gray-500 dark:text-gray-400 text-sm mb-6 leading-relaxed flex-grow">
                {service.description}
              </p>

              {/* Features List */}
              <div className="space-y-3 mb-8">
                {service.features.map((feature, idx) => (
                  <div key={idx} className="flex items-center text-xs font-bold text-gray-700 dark:text-gray-300">
                    <CheckCircle2 className="w-4 h-4 text-orange-500 mr-2 flex-shrink-0" />
                    {feature}
                  </div>
                ))}
              </div>

              {/* Action Link */}
              <button className="w-full py-3 rounded-xl bg-slate-50 dark:bg-gray-800/50 text-orange-500 font-black text-xs hover:bg-orange-500 hover:text-white transition-all flex items-center justify-center group/btn">
                Enroll Now
                <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
              </button>
            </div>
          ))}
        </div>

        {/* Mini CTA Section */}
        <div className="mt-24 bg-gradient-to-br from-gray-900 via-gray-950 to-orange-950 rounded-[3rem] p-10 md:p-16 text-center border border-gray-800 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/10 blur-[100px] -z-0"></div>
          
          <h3 className="text-3xl md:text-5xl font-black text-white mb-6 tracking-tight relative z-10">
            Ready to <span className="text-orange-500">Level Up?</span>
          </h3>
          <p className="text-gray-400 text-lg mb-10 max-w-2xl mx-auto font-medium relative z-10">
            Whether you want to build MERN Stack apps, design fashion, or edit professional videos, dikota is your gateway to the future.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center relative z-10">
            <button className="bg-orange-500 text-white px-10 py-4 rounded-2xl font-black hover:shadow-2xl hover:shadow-orange-500/40 transition-all active:scale-95">
              Contact Admission
            </button>
            <button className="bg-white/5 backdrop-blur-md border border-white/10 text-white px-10 py-4 rounded-2xl font-black hover:bg-white/10 transition-all active:scale-95">
              Download Syllabus
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Service;