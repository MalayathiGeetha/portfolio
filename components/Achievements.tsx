"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Trophy, Medal, Target } from "lucide-react";

const achievements = [
  {
    icon: Trophy,
    title: "Finalist — Mumbai Hacks 2025",
    description: "Selected as one of the top teams for building an AI project prototype.",
    gradient: "from-yellow-500 to-orange-500",
  },
  {
    icon: Target,
    title: "Participant — Meta Code Challenge",
    subtitle: "IIT Kharagpur",
    description: "Participated in India's competitive coding challenge.",
    gradient: "from-blue-500 to-indigo-500",
  },
];

export default function Achievements() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section
      id="achievements"
      ref={ref}
      className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-900"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-center mb-4">
            <span className="gradient-text">Achievements</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-indigo-600 mx-auto mb-12"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {achievements.map((achievement, index) => {
              const Icon = achievement.icon;
              return (
                <motion.div
                  key={achievement.title}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: index * 0.2, duration: 0.6 }}
                  className="relative p-8 bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-2xl transition-all border border-gray-200 dark:border-gray-700"
                  whileHover={{ scale: 1.05, y: -5 }}
                >
                  <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${achievement.gradient}`}></div>
                  
                  <div className="flex items-start gap-4">
                    <div className={`p-4 rounded-lg bg-gradient-to-br ${achievement.gradient} text-white flex-shrink-0`}>
                      <Icon className="w-8 h-8" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-800 dark:text-gray-200 mb-2">
                        {achievement.title}
                      </h3>
                      {achievement.subtitle && (
                        <p className="text-sm text-purple-600 dark:text-purple-400 font-medium mb-2">
                          {achievement.subtitle}
                        </p>
                      )}
                      <p className="text-gray-600 dark:text-gray-400">
                        {achievement.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

