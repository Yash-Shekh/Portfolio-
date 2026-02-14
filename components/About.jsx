import React from 'react'
const skills = [
    "JavaScript",
    "React.js",
    "Next.js",
    "Node.js",
    "MongoDB",
    "REST APIs",
    "JWT Auth",
    "Git & GitHub",
    "Tailwind CSS"
];

const About = () => {
    return (
        <section id="about" className="px-8 py-20 bg-slate-900">
            <h2 className="text-4xl font-bold text-blue-400 mb-10 text-center">
                About Me
            </h2>

            <div className="max-w-4xl mx-auto text-center mb-12">
                <p className="text-gray-300 md:text-lg leading-relaxed">
                    I am a full-stack developer focused on building real-world web
                    applications with modern technologies. I enjoy solving backend
                    problems, building APIs, and creating scalable systems while
                    maintaining clean UI experiences.
                </p>
            </div>

            <div className="flex flex-wrap justify-center gap-4">
                {skills.map((skill, i) => (
                    <span
                        key={i}
                        className="px-4 py-2 bg-slate-800 border border-slate-700 rounded-full text-sm text-blue-300"
                    >
                        {skill}
                    </span>
                ))}
            </div>
        </section>
    );
};

export default About;
