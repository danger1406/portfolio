import React from 'react';
import { Mail, MapPin, Github, Linkedin } from 'lucide-react';

const ContactSection = () => {
  const contactMethods = [
    {
      icon: Mail,
      label: "Email",
      value: "macherlasaimani@gmail.com",
      href: "mailto:macherlasaimani@gmail.com",
      color: "bg-blue-500 hover:bg-blue-600",
      showDetails: true
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Guntur, India",
      href: null,
      color: "bg-red-500 hover:bg-red-600",
      showDetails: true
    },
    {
      icon: Github,
      label: "GitHub",
      value: "saimani1232",
      href: "https://github.com/saimani1232",
      color: "bg-gray-800 hover:bg-gray-900",
      showDetails: false
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "Connect with me",
      href: "https://www.linkedin.com/in/sai-mani-macherla-5a16072a2",
      color: "bg-blue-600 hover:bg-blue-700",
      showDetails: false
    }
  ];

  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-blue-900 via-purple-900 to-teal-900 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse" style={{animationDelay: '1s'}}></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Let's Connect
          </h2>
          <p className="text-xl text-gray-200">
            Ready to collaborate on something amazing?
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Contact Methods Grid */}
          <div className="flex justify-center items-center gap-4 md:gap-8 mb-12">
            {contactMethods.map((method, index) => (
              <div
                key={method.label}
                className="flex justify-center"
                style={{
                  animationDelay: `${index * 0.1}s`,
                  animation: 'fade-in 0.8s ease-out forwards'
                }}
              >
                {method.href ? (
                  <a
                    href={method.href}
                    target={method.href.startsWith('http') ? '_blank' : undefined}
                    rel={method.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className={`${method.color} text-white p-3 md:p-4 rounded-full transition-all duration-300 transform hover:scale-110 hover:shadow-lg flex items-center justify-center w-12 h-12 md:w-16 md:h-16 group relative`}
                    title={method.showDetails ? method.value : undefined}
                  >
                    <method.icon size={18} className="md:w-6 md:h-6" />
                    {method.showDetails && (
                      <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-1 bg-gray-900 text-white text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap pointer-events-none">
                        {method.value}
                        <div className="absolute top-full left-1/2 transform -translate-x-1/2 border-4 border-transparent border-t-gray-900"></div>
                      </div>
                    )}
                  </a>
                ) : (
                  <div 
                    className={`${method.color} text-white p-3 md:p-4 rounded-full flex items-center justify-center w-12 h-12 md:w-16 md:h-16 cursor-default group relative`}
                    title={method.showDetails ? method.value : undefined}
                  >
                    <method.icon size={18} className="md:w-6 md:h-6" />
                    {method.showDetails && (
                      <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-1 bg-gray-900 text-white text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap pointer-events-none">
                        {method.value}
                        <div className="absolute top-full left-1/2 transform -translate-x-1/2 border-4 border-transparent border-t-gray-900"></div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Call to Action */}
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20 text-center">
            <h3 className="text-2xl font-bold text-white mb-4">Let's Build Something Great Together</h3>
            <p className="text-gray-200 mb-6 leading-relaxed">
              Whether you have a project in mind, want to collaborate, or just want to say hello, 
              I'd love to hear from you. Let's create something amazing together!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="mailto:macherlasaimani@gmail.com"
                className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white font-semibold py-3 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-lg"
              >
                Send Email
              </a>
              <a
                href="https://www.linkedin.com/in/sai-mani-macherla-5a16072a2"
                target="_blank"
                rel="noopener noreferrer"
                className="relative flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 via-blue-400 to-purple-500 hover:from-blue-700 hover:via-purple-600 hover:to-purple-700 text-white font-semibold py-3 px-8 rounded-lg border border-blue-400 shadow-md transition-all duration-300 transform hover:scale-110 hover:shadow-xl overflow-hidden group"
              >
                <span className="z-10 flex items-center gap-2">
                  Connect on LinkedIn
                </span>
                <span className="absolute left-0 top-0 h-full w-full bg-gradient-to-r from-white/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-shine pointer-events-none" style={{animationDuration: '1.2s'}}></span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
