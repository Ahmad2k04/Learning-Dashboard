"use client";

import React from "react";

import { motion } from "framer-motion";

import { supabase } from "../lib/supabase";





import {
  Home,
  BookOpen,
  BarChart3,
  Settings,
  Flame,
  Code2,
  Database,
  Globe,
  Cpu,
} from "lucide-react";

const navItems = [
  {
    icon: Home,
    label: "Home",
  },
  {
    icon: BookOpen,
    label: "Courses",
  },
  {
    icon: BarChart3,
    label: "Analytics",
  },
  {
    icon: Settings,
    label: "Settings",
  },
];

export default function HomePage() {

  const [courses, setCourses] = React.useState<any[]>([]);

  React.useEffect(() => {
  async function fetchCourses() {
    try {
      const { data, error } = await supabase
        .from("courses")
        .select("*");

      console.log("data:", data);
      console.log("error:", error);

      if (data) setCourses(data);
    } catch (err) {
      console.log("fetch failed:", err);
    }
  }

  fetchCourses();
}, []);

  return (
    <div className="min-h-screen bg-black text-white flex overflow-hidden relative">

      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-cyan-500/20 rounded-full blur-[120px]" />

        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-500/20 rounded-full blur-[120px]" />
      </div>

      <nav className="fixed left-0 top-0 h-screen w-20 lg:w-64 bg-white/5 backdrop-blur-xl border-r border-white/10 p-4">

        <div className="flex flex-col gap-4 mt-10">

          {navItems.map((item) => (

            <motion.button
              key={item.label}
              whileHover={{ scale: 1.05 }}
              transition={{
                type: "spring",
                stiffness: 300,
                damping: 20,
              }}
              className="flex items-center gap-4 p-4 rounded-xl hover:bg-white/10"
            >
              <item.icon size={22} />

              <span className="hidden lg:block">
                {item.label}
              </span>

            </motion.button>
          ))}

        </div>

      </nav>

      <main className="flex-1 ml-20 lg:ml-64 p-6">

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              type: "spring",
              stiffness: 300,
              damping: 20,
            }}
            whileHover={{ scale: 1.01 }}
            className="col-span-2 rounded-3xl bg-white/5 backdrop-blur-xl border border-cyan-500/20 p-8 min-h-[220px] shadow-2xl shadow-cyan-500/10"
          >

            <h1 className="text-4xl font-bold">
              Welcome back, Ahmad 👋
            </h1>

            <div className="flex items-center gap-2 mt-5 text-orange-400">
              <Flame />

              <span>12 Day Streak</span>
            </div>

          </motion.section>

          {courses.map((course, index) => (

            <motion.article
              key={course.id}
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                type: "spring",
                stiffness: 300,
                damping: 20,
                delay: index * 0.1,
              }}
              whileHover={{
                scale: 1.02,
              }}
              className="relative overflow-hidden rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 p-6 hover:border-cyan-400/40 shadow-xl shadow-cyan-500/5"
            >

              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-purple-500/10" />

              <div className="relative z-10">

                <Code2 className="mb-4" />

                <h2 className="text-xl font-semibold">
                  {course.title}
                </h2>

                <div className="mt-6 h-2 rounded-full bg-white/10 overflow-hidden">

                  <motion.div
                    initial={{
                      width: 0,
                    }}
                    animate={{
                      width: `${course.progress}%`,
                    }}
                    transition={{
                      duration: 1,
                    }}
                    className="h-full bg-gradient-to-r from-cyan-400 to-purple-500"
                  />

                </div>

                <p className="mt-2 text-sm text-gray-400">
                  {course.progress}% Complete
                </p>

              </div>

            </motion.article>
          ))}

          <motion.section
            initial={{
              opacity: 0,
              y: 20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              type: "spring",
              stiffness: 300,
              damping: 20,
              delay: 0.5,
            }}
            whileHover={{
              scale: 1.02,
            }}
            className="rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 p-6 shadow-xl shadow-cyan-500/5"
          >

            <h2 className="text-xl font-semibold mb-4">
              Activity
            </h2>

            <div className="grid grid-cols-7 gap-2">

              {Array.from({ length: 35 }).map((_, i) => (

                <div
                  key={i}
                  className={`h-6 rounded ${
                    i % 2 === 0
                      ? "bg-cyan-500/70"
                      : "bg-white/10"
                  }`}
                />

              ))}

            </div>

          </motion.section>

        </div>

      </main>

    </div>
  );
}