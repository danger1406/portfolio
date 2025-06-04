
import React, { useState, useEffect } from 'react';

const SkillsSection = () => {
  const [visibleCards, setVisibleCards] = useState<number[]>([]);

  const skillCategories = [
    {
      title: "Languages",
      skills: ["Java", "Python", "C", "C++", "JavaScript", "SQL"],
      color: "from-blue-500 to-blue-600"
    },
    {
      title: "Frameworks & Libraries",
      skills: ["React.js", "Flask", "Node.js", "Express.js", "Streamlit", "Django", "TensorFlow", "NumPy", "Pandas"],
      color: "from-purple-500 to-purple-600"
    },
    {
      title: "Databases",
      skills: ["MySQL", "MongoDB", "SQLite"],
      color: "from-teal-500 to-teal-600"
    },
    {
      title: "Tools",
      skills: ["Git", "GitHub", "PyCharm", "IntelliJ", "Eclipse"],
      color: "from-orange-500 to-orange-600"
    },
    {
      title: "Soft Skills",
      skills: ["Leadership", "Event Management", "Time Management", "Public Speaking"],
      color: "from-pink-500 to-pink-600"
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = parseInt(entry.target.getAttribute('data-index') || '0');
            setVisibleCards(prev => [...new Set([...prev, index])]);
          }
        });
      },
      { threshold: 0.1 }
    );

    const cards = document.querySelectorAll('.skill-card');
    cards.forEach(card => observer.observe(card));

    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            My Skills
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Crafting digital experiences with cutting-edge technologies
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <div
              key={category.title}
              data-index={categoryIndex}
              className={`skill-card bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 ${
                visibleCards.includes(categoryIndex) ? 'animate-fade-in' : 'opacity-0'
              }`}
              style={{ animationDelay: `${categoryIndex * 0.2}s`, animationFillMode: 'forwards' }}
            >
              <div className={`bg-gradient-to-r ${category.color} text-white text-center py-3 rounded-xl mb-6`}>
                <h3 className="text-xl font-bold">{category.title}</h3>
              </div>
              
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <span
                    key={skill}
                    className="bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 px-3 py-1 rounded-full text-sm font-medium hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors duration-200 cursor-default"
                    style={{
                      animation: visibleCards.includes(categoryIndex) ? `fade-in 0.5s ease-out ${(skillIndex * 0.1) + 0.3}s both` : 'none'
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
