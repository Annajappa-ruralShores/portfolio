"use client";

import { motion } from "framer-motion";
import { Code, Database, Layout, Server } from "lucide-react";

const features = [
    {
        icon: <Layout className="w-8 h-8 text-cyan-400" />,
        title: "Frontend Development",
        description: "Building responsive and interactive UIs with React, Next.js, and Tailwind CSS.",
    },
    {
        icon: <Server className="w-8 h-8 text-purple-400" />,
        title: "Backend Development",
        description: "Creating robust APIs and servers using Node.js, Express, and scalable architectures.",
    },
    {
        icon: <Database className="w-8 h-8 text-pink-400" />,
        title: "Database Management",
        description: "Designing efficient schemas with MongoDB and ensuring data integrity.",
    },
    {
        icon: <Code className="w-8 h-8 text-green-400" />,
        title: "GenAI Integration",
        description: "Automating workflows and enhancing apps with Generative AI solutions.",
    },
];

export default function About() {
    return (
        <section id="about" className="py-20 relative">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">
                        About <span className="text-gradient">Me</span>
                    </h2>
                    <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-cyan-500 mx-auto rounded-full" />
                </motion.div>

                <div className="grid md:grid-cols-2 gap-12 items-center">
                    {/* Text Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="space-y-6"
                    >
                        <p className="text-lg text-muted-foreground leading-relaxed">
                            I am a passionate <span className="text-cyan-400 font-medium">Full Stack MERN Developer</span> with strong expertise in Next.js, React, Tailwind CSS, Node.js, Express, MongoDB and Generative AI workflow automation.
                        </p>
                        <p className="text-lg text-muted-foreground leading-relaxed">
                            I love building clean, modern and animated UI with high performance. My goal is to create digital solutions that not only look great but also solve real-world problems efficiently.
                        </p>
                        <div className="pt-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="p-4 glass rounded-xl text-center">
                                    <h3 className="text-3xl font-bold text-purple-400">2+</h3>
                                    <p className="text-sm text-muted-foreground">Years Experience</p>
                                </div>
                                <div className="p-4 glass rounded-xl text-center">
                                    <h3 className="text-3xl font-bold text-cyan-400">10+</h3>
                                    <p className="text-sm text-muted-foreground">Projects Completed</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Feature Cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {features.map((feature, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                whileHover={{ scale: 1.05 }}
                                className="p-6 glass rounded-xl border border-border hover:border-primary/20 transition-all group"
                            >
                                <div className="mb-4 p-3 bg-primary/10 rounded-lg w-fit group-hover:bg-primary/20 transition-colors">
                                    {feature.icon}
                                </div>
                                <h3 className="text-lg font-semibold mb-2 text-foreground">{feature.title}</h3>
                                <p className="text-sm text-muted-foreground">{feature.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
