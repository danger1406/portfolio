
import React from 'react';

const AchievementsSection = () => {
  const achievements = [
    {
      title: "5-Star Rating in Java",
      platform: "HackerRank",
      description: "Demonstrated exceptional proficiency in Java programming through challenging algorithmic problems",
      icon: "☕",
      color: "from-orange-500 to-red-500"
    },
    {
      title: "5-Star Rating in Python",
      platform: "HackerRank", 
      description: "Achieved top-tier ranking in Python programming challenges and data structure problems",
      icon: "🐍",
      color: "from-blue-500 to-green-500"
    },
    {
      title: "NPTEL Elite Certificate",
      platform: "Joy of Computing using Python",
      description: "Earned elite certification for outstanding performance in computational thinking and Python programming",
      icon: "🏆",
      color: "from-purple-500 to-pink-500"
    }
  ];

  return (
    <section className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Achievements & Recognition
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Celebrating milestones in the journey of continuous learning
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {achievements.map((achievement, index) => (
            <div
              key={achievement.title}
              className="group relative bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-4"
            >
              {/* Background gradient effect */}
              <div className={`absolute inset-0 bg-gradient-to-br ${achievement.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500 rounded-2xl`}></div>
              
              <div className="relative z-10 text-center">
                <div className="text-4xl mb-4">{achievement.icon}</div>
                <div className={`bg-gradient-to-r ${achievement.color} text-white px-4 py-2 rounded-lg inline-block mb-4`}>
                  <h3 className="text-lg font-bold">{achievement.title}</h3>
                </div>
                <p className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-4">
                  {achievement.platform}
                </p>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  {achievement.description}
                </p>
              </div>

              {/* Animated border effect */}
              <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-gradient transition-all duration-500"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AchievementsSection;
