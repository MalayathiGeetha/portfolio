"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Calendar, Award, Code, Users } from "lucide-react";

const experiences = [
  {
    icon: Award,
    title: "Mumbai Hacks 2025",
    subtitle: "World's Largest GenAI Hackathon",
    type: "Hackathon",
    items: [
      "Developed a GenAI prototype that processed real-time data under strict delivery deadlines",
      "Built secure APIs, authentication modules, and dashboards using microservices architecture",
      "Collaborated in a team of 5 to integrate Spring Boot + AI APIs for scalable workflows",
      "Improved feature delivery efficiency through rapid prototyping and debugging",
    ],
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    icon: Users,
    title: "Member — Communication Club",
    subtitle: "DELIT Community",
    type: "Community",
    items: [
      "Conducted group discussions, observation activities, and technical debates to enhance communication",
      "Strengthened team leadership and coordination among diverse members",
    ],
    gradient: "from-purple-500 to-pink-500",
  },
  {
    icon: Code,
    title: "Software Development Experience",
    subtitle: "Full Stack & Project Engineering",
    type: "Professional",
    items: [
      "Built 6+ full-stack projects using Spring Boot, React, MySQL & Servlets",
      "Architected REST APIs and JWT authentication for secure multi-role systems",
      "Optimized database queries and backend workflows improving latency and reliability",
    ],
    gradient: "from-green-500 to-emerald-500",
  },
];

export default function Experience() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section
      id="experience"
      ref={ref}
      className="py-20 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-center mb-4">
            <span className="gradient-text">Experience</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-indigo-600 mx-auto mb-12"></div>

          <div className="space-y-8">
            {experiences.map((exp, index) => {
              const Icon = exp.icon;
              return (
                <motion.div
                  key={exp.title}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: index * 0.2, duration: 0.6 }}
                  className="relative"
                >
                  <div className="flex flex-col md:flex-row gap-6">
                    <div className="md:w-1/3">
                      <div className="flex items-center gap-4 mb-4">
                        <div className={`p-3 rounded-lg bg-gradient-to-br ${exp.gradient} text-white`}>
                          <Icon className="w-6 h-6" />
                        </div>
                        <div>
                          <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-200">
                            {exp.title}
                          </h3>
                          <p className="text-purple-600 dark:text-purple-400 font-medium">
                            {exp.subtitle}
                          </p>
                          <span className="inline-block mt-2 px-3 py-1 text-xs font-semibold rounded-full bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300">
                            {exp.type}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="md:w-2/3">
                      <ul className="space-y-3">
                        {exp.items.map((item, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-3 text-gray-700 dark:text-gray-300"
                          >
                            <span className={`text-2xl text-transparent bg-clip-text bg-gradient-to-r ${exp.gradient} mt-1`}>
                              ▹
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  {index < experiences.length - 1 && (
                    <div className="my-8 h-px bg-gradient-to-r from-transparent via-gray-300 dark:via-gray-700 to-transparent"></div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

