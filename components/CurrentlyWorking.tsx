"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Code, Smartphone, Brain, Globe, Zap } from "lucide-react";

const workItems = [
  {
    icon: Code,
    title: "Java Full-Stack Projects",
    description: "Spring Boot, JSP/Servlets, Hibernate, and MySQL/PostgreSQL",
  },
  {
    icon: Smartphone,
    title: "Cross-Platform Mobile Apps",
    description: "React Native for seamless Android & iOS experiences",
  },
  {
    icon: Brain,
    title: "Deep Learning Projects",
    description: "Model building and real-world computer vision applications",
  },
  {
    icon: Globe,
    title: "MERN Stack Projects",
    description: "MongoDB, Express.js, React, Node.js for responsive web platforms",
  },
  {
    icon: Zap,
    title: "Full-Stack Projects",
    description: "React, Supabase, TypeScript, and FastAPI for cloud-native, scalable applications",
  },
];

export default function CurrentlyWorking() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section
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
            <span className="gradient-text">Currently Working On</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-indigo-600 mx-auto mb-12"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {workItems.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  className="p-6 rounded-xl bg-white dark:bg-gray-800 shadow-lg hover:shadow-xl transition-all border border-gray-200 dark:border-gray-700"
                  whileHover={{ scale: 1.05, y: -5 }}
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div className="p-3 rounded-lg bg-gradient-to-br from-purple-500 to-indigo-500 text-white">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-gray-600 dark:text-gray-400">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

