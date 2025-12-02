"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { ExternalLink, Github, Brain, Building2, Clipboard, Train, Briefcase, Bot, Utensils, Car, ShoppingCart, Stethoscope } from "lucide-react";

const projects = [
  {
    icon: Brain,
    title: "Veritas AI – Verification-as-a-Service",
    subtitle: "Fact Checker AI + Agents + RAG",
    description: "Multi-agent fact verification system that checks fake news, claims, and content reliability using LLMs + Deep Learning.",
    features: [
      "Claim parsing, trust analysis, and source scoring",
      "Multi-agent architecture with CrewAI + LangGraph",
      "RAG + Vector DB powered real-time fact checking",
      "Supports images, text, URLs, and documents",
      "Fake/real evidence ranking and report generation",
    ],
    tech: "Python, LangGraph, FastAPI, React.js, Deep Learning",
    gradient: "from-purple-500 to-pink-500",
  },
  {
    icon: Building2,
    title: "Hospital Management System",
    subtitle: "Desktop Application",
    description: "Java + JDBC + Swing based desktop application to manage hospital workflows.",
    features: [],
    tech: "Java, JDBC, Swing",
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    icon: Clipboard,
    title: "Project Management System",
    subtitle: "Web Application",
    description: "Web-based task and team management portal using Java Servlets, JSP, and MySQL.",
    features: [],
    tech: "Java Servlets, JSP, MySQL",
    gradient: "from-green-500 to-emerald-500",
  },
  {
    icon: Train,
    title: "Train Reservation System",
    subtitle: "Frontend Only",
    description: "A responsive frontend app using React, TailwindCSS, and localStorage to simulate train booking, search, and ticket confirmation — all without a backend.",
    features: [],
    tech: "React, TailwindCSS, localStorage",
    gradient: "from-orange-500 to-red-500",
  },
  {
    icon: Briefcase,
    title: "Job Portal Management System",
    subtitle: "Full-Stack Web App",
    description: "Full-stack web app using React, Spring Boot, and MySQL to manage job listings, applications, secure OTP login, and role-based dashboards for applicants and employers.",
    features: [],
    tech: "React, Spring Boot, MySQL",
    gradient: "from-indigo-500 to-purple-500",
  },
  {
    icon: Bot,
    title: "CryptoGPT – AI Chatbot for Crypto Market",
    subtitle: "AI-Powered Chatbot",
    description: "AI-powered chatbot built with Next.js, Spring Boot, Particles and GEMINI API that delivers real-time cryptocurrency insights via a smart conversational UI.",
    features: [],
    tech: "Next.js, Spring Boot, GEMINI API, Particles",
    gradient: "from-yellow-500 to-orange-500",
  },
  {
    icon: Utensils,
    title: "Cook Share – Recipe Sharing Platform",
    subtitle: "Social Recipe App",
    description: "Social recipe-sharing app developed with React with Vite, Javascript, SpringBoot, and MySQL featuring user authentication, image uploads, and interactive recipe feeds.",
    features: [],
    tech: "React, Vite, SpringBoot, MySQL",
    gradient: "from-pink-500 to-rose-500",
  },
  {
    icon: Car,
    title: "GoGearStack – Car Rental Web App",
    subtitle: "Full Stack",
    description: "A full-stack car rental platform built with React, TailwindCSS, Node.js, and Express.js for browsing, booking, and managing cars. Backend powered by MongoDB and secure JWT-based auth.",
    features: [],
    tech: "React, TailwindCSS, Node.js, Express.js, MongoDB",
    gradient: "from-teal-500 to-cyan-500",
    links: {
      demo: "#",
      github: "#",
    },
  },
  {
    icon: ShoppingCart,
    title: "GreatKart – Ecommerce Platform",
    subtitle: "Full-Stack Ecommerce",
    description: "Full-stack Ecommerce project built with Django, React.js, and Bootstrap.",
    features: [
      "Product browsing, cart management, user authentication",
      "Order handling, and secure PayPal payment integration",
    ],
    tech: "Django, React.js, Bootstrap",
    gradient: "from-violet-500 to-purple-500",
  },
  {
    icon: Stethoscope,
    title: "Medical Chatbot (RAG + GPT-4o)",
    subtitle: "AI-Powered Medical Q&A",
    description: "AI-powered medical question-answering system using PDFs as knowledge sources.",
    features: [
      "Loads medical PDFs, splits into chunks, and stores embeddings in Pinecone vector DB",
      "Uses HuggingFace embeddings for semantic search",
      "RAG pipeline with GPT-4o to answer questions concisely and accurately",
      "Dynamically adds new knowledge to the database",
    ],
    tech: "Python, GPT-4o, Pinecone, HuggingFace, RAG",
    gradient: "from-red-500 to-pink-500",
  },
];

export default function Projects() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section
      id="projects"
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
            <span className="gradient-text">Projects I've Built</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-indigo-600 mx-auto mb-12"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => {
              const Icon = project.icon;
              return (
                <motion.div
                  key={project.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  className="group relative bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-2xl transition-all overflow-hidden border border-gray-200 dark:border-gray-700"
                  whileHover={{ y: -5 }}
                >
                  <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${project.gradient}`}></div>
                  
                  <div className="p-6">
                    <div className="flex items-start gap-4 mb-4">
                      <div className={`p-3 rounded-lg bg-gradient-to-br ${project.gradient} text-white flex-shrink-0`}>
                        <Icon className="w-6 h-6" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-bold text-gray-800 dark:text-gray-200 mb-1">
                          {project.title}
                        </h3>
                        <p className="text-sm text-purple-600 dark:text-purple-400 font-medium">
                          {project.subtitle}
                        </p>
                      </div>
                    </div>

                    <p className="text-gray-600 dark:text-gray-400 mb-4">
                      {project.description}
                    </p>

                    {project.features.length > 0 && (
                      <ul className="mb-4 space-y-2">
                        {project.features.map((feature, idx) => (
                          <li key={idx} className="text-sm text-gray-600 dark:text-gray-400 flex items-start gap-2">
                            <span className="text-purple-600 dark:text-purple-400 mt-1">▹</span>
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    <div className="mb-4">
                      <p className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                        Tech Stack:
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {project.tech}
                      </p>
                    </div>

                    {project.links && (
                      <div className="flex gap-3 mt-4">
                        {project.links.demo && (
                          <a
                            href={project.links.demo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors text-sm"
                          >
                            <ExternalLink className="w-4 h-4" />
                            Live Demo
                          </a>
                        )}
                        {project.links.github && (
                          <a
                            href={project.links.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors text-sm"
                          >
                            <Github className="w-4 h-4" />
                            GitHub
                          </a>
                        )}
                      </div>
                    )}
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

