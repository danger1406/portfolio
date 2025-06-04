
import React from 'react';

const AboutSection = () => {
  return (
    <section id="about" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-800 dark:to-gray-900">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            About Me
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            I'm a passionate Computer Science and AI student who loves creating innovative solutions 
            and exploring the endless possibilities of technology.
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                My Journey
              </h3>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
                Currently pursuing my degree in Computer Science and Artificial Intelligence at Amrita Vishwa Vidyapeetham, 
                I've been actively involved in developing innovative projects that solve real-world problems. My expertise 
                spans across web development, machine learning, and computer vision.
              </p>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                I believe in continuous learning and staying updated with the latest technologies. Whether it's building 
                responsive web applications, creating intelligent systems, or contributing to open-source projects, 
                I'm always excited to take on new challenges and push the boundaries of what's possible.
              </p>
            </div>
            
            <div className="space-y-4">
              <div className="bg-gradient-to-r from-blue-100 to-purple-100 dark:from-blue-900/30 dark:to-purple-900/30 rounded-xl p-6">
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  What Drives Me
                </h4>
                <p className="text-gray-600 dark:text-gray-300">
                  The intersection of technology and human creativity fascinates me. I love building solutions 
                  that not only work efficiently but also provide great user experiences.
                </p>
              </div>
              
              <div className="bg-gradient-to-r from-green-100 to-teal-100 dark:from-green-900/30 dark:to-teal-900/30 rounded-xl p-6">
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  Looking Forward
                </h4>
                <p className="text-gray-600 dark:text-gray-300">
                  I'm excited about the future of AI and its potential to revolutionize how we interact with technology. 
                  My goal is to contribute to this transformation through innovative projects and collaborations.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
