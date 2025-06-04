import React from 'react';
import { Download, Mail, Github, Linkedin, ChevronDown } from 'lucide-react';

interface HeroSectionProps {
  scrollY: number;
}

const HeroSection = ({ scrollY }: HeroSectionProps) => {
  const downloadResume = () => {
    window.open('https://drive.google.com/file/d/1iGHTjeNTDMC5jjdfW84uyEm53PynlKPb/view?usp=drive_link', '_blank');
  };

  const nameLetters = "Macherla Sai Mani Kumar".split("");

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-purple-900 to-teal-900 dark:from-gray-900 dark:via-blue-900 dark:to-purple-900"></div>
        <div 
          className="absolute inset-0 opacity-20"
          style={{
            background: `radial-gradient(circle at ${50 + scrollY * 0.1}% ${50 + scrollY * 0.05}%, rgba(59, 130, 246, 0.3) 0%, transparent 50%)`,
          }}
        ></div>
      </div>

      {/* Floating particles */}
      <div className="absolute inset-0 z-10">
        {[...Array(50)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full opacity-30 animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 2}s`,
              animationDuration: `${2 + Math.random() * 3}s`,
            }}
          ></div>
        ))}
      </div>

      {/* Content */}
      <div className="relative z-20 text-center px-6 max-w-4xl mx-auto">
        <div className="animate-fade-in">
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 leading-tight">
            <span className="text-gray-200 text-lg sm:text-xl md:text-2xl lg:text-3xl block sm:inline mr-0 sm:mr-3">Hi, I'm</span>
            <span className="bg-gradient-to-r from-blue-400 to-teal-400 bg-clip-text text-transparent block sm:inline">
              {nameLetters.map((letter, index) => (
                <span
                  key={index}
                  className="inline-block hover:scale-125 hover:-translate-y-1 transition-all duration-300 cursor-default hover:text-yellow-400"
                  style={{ 
                    animationDelay: `${index * 0.1}s`,
                    transition: 'all 0.3s ease'
                  }}
                >
                  {letter === " " ? "\u00A0" : letter}
                </span>
              ))}
            </span>
          </h1>
          <div className="text-sm sm:text-base md:text-lg text-gray-200 mb-6 space-y-2">
            <p className="animate-fade-in" style={{ animationDelay: '0.5s', animationFillMode: 'both' }}>
              Web Developer | AI Enthusiast | Tech Explorer
            </p>
            <p className="text-sm md:text-base text-gray-300 animate-fade-in" style={{ animationDelay: '1s', animationFillMode: 'both' }}>
              Computer Science & AI Student at Amrita Vishwa Vidyapeetham
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8 animate-fade-in text-xs sm:text-sm md:text-base" style={{ animationDelay: '1.5s', animationFillMode: 'both' }}>
            <a href="mailto:macherlasaimani@gmail.com" className="text-gray-300 hover:text-blue-400 transition-colors">
              macherlasaimani@gmail.com
            </a>
            <span className="hidden sm:block text-gray-500">|</span>
            <span className="text-gray-300">Guntur, India</span>
          </div>

          <div className="grid grid-cols-2 sm:flex sm:flex-row gap-2 sm:gap-3 lg:gap-4 justify-center animate-fade-in" style={{ animationDelay: '2s', animationFillMode: 'both' }}>
            <button 
              onClick={downloadResume}
              className="bg-blue-600 hover:bg-blue-700 text-white px-3 sm:px-4 md:px-6 lg:px-8 py-2 sm:py-2.5 md:py-3 rounded-full transition-all duration-300 hover:scale-105 hover:shadow-lg flex items-center justify-center gap-2 text-xs sm:text-sm md:text-base"
            >
              <Download size={14} className="sm:w-4 sm:h-4 md:w-5 md:h-5" />
              <span className="hidden sm:inline">Download Resume</span>
              <span className="sm:hidden">Resume</span>
            </button>
            <a
              href="mailto:macherlasaimani@gmail.com"
              className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-gray-900 px-3 sm:px-4 md:px-6 lg:px-8 py-2 sm:py-2.5 md:py-3 rounded-full transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2 text-xs sm:text-sm md:text-base"
            >
              <Mail size={14} className="sm:w-4 sm:h-4 md:w-5 md:h-5" />
              <span className="hidden sm:inline">Contact Me</span>
              <span className="sm:hidden">Contact</span>
            </a>
            <a 
              href="https://github.com/saimani1232" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-gray-800 hover:bg-gray-700 text-white px-3 sm:px-4 md:px-6 lg:px-8 py-2 sm:py-2.5 md:py-3 rounded-full transition-all duration-300 hover:scale-105 hover:shadow-lg flex items-center justify-center gap-2 text-xs sm:text-sm md:text-base"
            >
              <Github size={14} className="sm:w-4 sm:h-4 md:w-5 md:h-5" />
              <span className="hidden sm:inline">GitHub</span>
              <span className="sm:hidden">GitHub</span>
            </a>
            <a 
              href="https://www.linkedin.com/in/sai-mani-macherla-5a16072a2" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-blue-600 hover:bg-blue-700 text-white px-3 sm:px-4 md:px-6 lg:px-8 py-2 sm:py-2.5 md:py-3 rounded-full transition-all duration-300 hover:scale-105 hover:shadow-lg flex items-center justify-center gap-2 text-xs sm:text-sm md:text-base"
            >
              <Linkedin size={14} className="sm:w-4 sm:h-4 md:w-5 md:h-5" />
              <span className="hidden sm:inline">LinkedIn</span>
              <span className="sm:hidden">LinkedIn</span>
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ChevronDown className="text-white opacity-70" size={24} />
      </div>
    </section>
  );
};

export default HeroSection;
