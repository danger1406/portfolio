
import React from 'react';
import { Zap, Coffee, Code, Gamepad2 } from 'lucide-react';

const FunSection = () => {
  const funFacts = [
    {
      icon: Code,
      title: "Late Night Coder",
      description: "I do my best coding between 10 PM and 2 AM. There's something magical about the quiet hours when the world sleeps.",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: Coffee,
      title: "Coffee Enthusiast", 
      description: "My coding fuel is a perfect cup of filter coffee. I've probably debugged more issues over coffee than in any IDE.",
      color: "from-amber-500 to-orange-500"
    },
    {
      icon: Zap,
      title: "Problem Solver",
      description: "I love those 'Eureka!' moments when a complex algorithm finally clicks. The harder the problem, the more excited I get.",
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: Gamepad2,
      title: "Strategy Gamer",
      description: "When I'm not coding, you'll find me playing chess or strategy games. They help me think several moves ahead in programming too.",
      color: "from-green-500 to-teal-500"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-800 dark:to-gray-900">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Beyond the Code
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            The person behind the programs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {funFacts.map((fact, index) => (
            <div
              key={fact.title}
              className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 group"
              style={{
                animationDelay: `${index * 0.2}s`,
                animation: 'fade-in 0.8s ease-out forwards'
              }}
            >
              <div className={`bg-gradient-to-r ${fact.color} w-12 h-12 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <fact.icon className="text-white" size={24} />
              </div>
              
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                {fact.title}
              </h3>
              
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                {fact.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FunSection;
