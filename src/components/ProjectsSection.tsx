import React, { useState } from 'react';
import { Github, ExternalLink } from 'lucide-react';

const ProjectsSection = () => {
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);

  const projects = [
    {
      title: "Smart Bite",
      description: "An intelligent food recognition system using Computer Vision and OCR technology to identify and analyze food items.",
      tech: ["Python", "OpenCV", "Flask", "OCR"],
      github: "https://github.com/saimani1232/Smart-Bite",
      live: "https://smart-bite-5xut.onrender.com/",
      gradient: "from-blue-600 to-purple-600",
      image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&h=600&fit=crop"
    },
    {
      title: "Melodex",
      description: "A machine learning-powered music recommendation system using advanced algorithms to predict user preferences.",
      tech: ["Python", "scikit-learn", "XGBoost"],
      github: "https://github.com/saimani1232/Melodex",
      live: null,
      gradient: "from-purple-600 to-pink-600",
      image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&h=600&fit=crop"
    },
    {
      title: "GestroBot",
      description: "Gesture-controlled robot interface using MediaPipe and OpenCV for real-time hand tracking and control.",
      tech: ["Python", "MediaPipe", "OpenCV", "Unreal Engine"],
      github: "https://github.com/saimani1232/GestroBot",
      live: null,
      gradient: "from-teal-600 to-blue-600",
      image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&h=600&fit=crop"
    },
    {
      title: "VoiceBridge (Alexa IoT)",
      description: "A voice-controlled interface that connects Amazon Alexa to virtual devices, enabling control through custom Alexa skills and AWS Lambda.",
      tech: ["AWS Lambda", "Alexa Skills Kit"],
      github: "https://github.com/saimani1232/alexa-wokwi-bridge",
      live: "https://alexa-wokwi-bridge.onrender.com/",
      gradient: "from-orange-600 to-red-600",
      image: "https://images.unsplash.com/photo-1518444065439-e933c06ce9cd?w=800&h=600&fit=crop"
    },
    {
      title: "StormSignal",
      description: "A web application that retrieves real-time weather data and sends email notifications to users if rain is expected on a given day.",
      tech: ["Python", "Flask", "Weather API", "Email Integration"],
      github: "https://github.com/saimani1232/Rain_Informer_Mailer",
      live: "https://rain-informer-mailer.onrender.com/",
      gradient: "from-lime-200 to-teal-300",
      image: "https://images.unsplash.com/photo-1559234597-acca201b4a01?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8cmFpbiUyMGluZm9ybWVyJTIwbWFpbGVyfGVufDB8MHwwfHx8MA%3D%3D"
    }
  ];

  return (
    <section id="projects" className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Featured Projects
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Building the future, one project at a time
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className="relative group"
              onMouseEnter={() => setHoveredProject(index)}
              onMouseLeave={() => setHoveredProject(null)}
            >
              <div className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-4 relative z-10">
                {/* Project Image */}
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={project.title === "StormSignal" ? "https://images.unsplash.com/photo-1559234597-acca201b4a01?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8cmFpbiUyMGluZm9ybWVyJTIwbWFpbGVyfGVufDB8MHwwfHx8MA%3D%3D" : project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute top-4 left-4">
                    <div className={`bg-gradient-to-r ${project.title === "StormSignal" ? "from-lime-200 to-teal-300" : project.gradient} ${project.title === "StormSignal" ? "text-gray-800" : "text-white"} px-4 py-2 rounded-lg`}>
                      <h3 className="text-lg font-bold">{project.title}</h3>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 relative z-20">
                  <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 px-3 py-1 rounded-full text-sm font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-4 relative z-30">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-300 hover:scale-105 cursor-pointer ${
                        project.title === "StormSignal"
                          ? "bg-gray-900 dark:bg-gray-700 hover:bg-gray-800 dark:hover:bg-gray-600 text-white hover:opacity-90"
                          : "bg-gray-900 dark:bg-gray-700 hover:bg-gray-800 dark:hover:bg-gray-600 text-white"
                      }`}
                    >
                      <Github size={16} />
                      GitHub
                    </a>
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-300 hover:scale-105 cursor-pointer ${
                          project.title === "StormSignal"
                            ? "bg-gradient-to-r from-lime-200 to-teal-300 text-gray-800 hover:opacity-90"
                            : `bg-gradient-to-r ${project.gradient} hover:opacity-90 text-white`
                        }`}
                      >
                        <ExternalLink size={16} />
                        Live Demo
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Add the button here */}
        <div className="text-center mt-12">
          <a
            href="https://github.com/saimani1232"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3 rounded-lg text-white font-bold transition-all duration-300 hover:scale-105 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 shadow-xl"
          >
            <Github size={20} />
            View All Projects on GitHub
          </a>
        </div>

      </div>
    </section>
  );
};

export default ProjectsSection;
