
import React from 'react';
import { Github, ExternalLink } from 'lucide-react';

const CodingProfilesSection = () => {
  const profiles = [
    {
      platform: "GitHub",
      username: "saimani1232",
      url: "https://github.com/saimani1232",
      description: "Open source contributions and project repositories",
      color: "from-gray-800 to-gray-900",
      icon: <Github className="w-8 h-8" />
    },
    {
      platform: "LeetCode", 
      username: "Sai_mani123",
      url: "https://leetcode.com/u/Sai_mani123/",
      description: "Algorithmic problem solving and competitive programming",
      color: "from-orange-500 to-yellow-500",
      icon: <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center text-white font-bold text-sm">LC</div>
    },
    {
      platform: "HackerRank",
      username: "macherlasaimani", 
      url: "https://www.hackerrank.com/profile/macherlasaimani",
      description: "5-star ratings in Java and Python programming challenges",
      color: "from-green-500 to-green-600",
      icon: <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center text-white font-bold text-sm">HR</div>
    }
  ];

  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Coding Profiles
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Track my coding journey across different platforms
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {profiles.map((profile, index) => (
            <a
              key={profile.platform}
              href={profile.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group block bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-4"
            >
              <div className="text-center">
                <div className="flex justify-center mb-4">
                  {profile.icon}
                </div>
                
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                  {profile.platform}
                </h3>
                
                <p className="text-lg text-gray-600 dark:text-gray-400 mb-4">
                  @{profile.username}
                </p>
                
                <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                  {profile.description}
                </p>

                <div className={`bg-gradient-to-r ${profile.color} text-white px-6 py-3 rounded-lg inline-flex items-center gap-2 group-hover:scale-105 transition-transform duration-300`}>
                  <span>View Profile</span>
                  <ExternalLink size={16} />
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CodingProfilesSection;
