"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Heart } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const socialLinks = [
    { icon: Github, href: "https://github.com/malayathigeetha", label: "GitHub" },
    { icon: Linkedin, href: "https://www.linkedin.com/in/malayathi-geetha-ab8544286/", label: "LinkedIn" },
    { icon: Mail, href: "mailto:malayathigeetha@gmail.com", label: "Email" },
  ];

  return (
    <footer className="py-12 px-4 sm:px-6 lg:px-8 border-t border-gray-200 dark:border-gray-800">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col items-center justify-center space-y-6">
          <div className="flex items-center gap-6">
            {socialLinks.map(({ icon: Icon, href, label }) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-gray-200 dark:bg-gray-800 hover:bg-purple-600 hover:text-white dark:hover:bg-purple-600 transition-all"
                whileHover={{ scale: 1.1, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
                aria-label={label}
              >
                <Icon className="w-5 h-5" />
              </motion.a>
            ))}
          </div>

          <p className="text-gray-600 dark:text-gray-400 text-center flex items-center gap-2">
            Made with <Heart className="w-4 h-4 text-red-500 fill-red-500" /> using Next.js, TypeScript & TailwindCSS
          </p>

          <p className="text-sm text-gray-500 dark:text-gray-500">
            © {currentYear} All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

