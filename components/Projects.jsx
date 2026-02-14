import React from 'react'

const projects = [
  {
    pic: "/Shorts/Bit-LInks.jpeg",
    title: "BitLinks – URL Shortener",
    desc: "Shorten URLs with dynamic routing and MongoDB storage.",
    tech: "Next.js, MongoDB, REST API",
    github: "https://github.com/Yash-Shekh/BitLinks.git",
    link: "https://bit-links-black.vercel.app/"
  },
  {
    pic: "Shorts/get-me-a-chai.jpeg",
    title: "GetMeAChai – Payment Platform",
    desc: "Creator support platform with Razorpay integration.",
    tech: "Next.js, NextAuth, Razorpay, MongoDB",
    github: "https://github.com/Yash-Shekh/GetMeAChai-Payment-Platform.git",
    link: "https://get-me-a-chai-payment-platform.vercel.app/"
  },
  {
    pic: "/Shorts/linktree.jpeg",
    title: "LinkTree Clone",
    desc: "Personal link hub with authentication and profile pages.",
    tech: "Next.js, MongoDB",
    github: "https://github.com/Yash-Shekh/Link-Tree.git",
    link: "https://link-tree-vert-six.vercel.app/"
  }
];

const Projects = () => {
  return (
   <section id="projects" className="px-8 py-20">
      <h2 className="text-4xl font-bold text-blue-400 mb-10 text-center">
        Projects
      </h2>

      <div className="grid md:grid-cols-3 gap-8">
        {projects.map((p, i) => (
          <div
            key={i}
            className="bg-slate-800 p-6 rounded-2xl border border-slate-700 hover:scale-105 transition"
          >
            <img src={p.pic} alt={p.title} className="w-full h-48 object-cover rounded-lg mb-4" />
            <h3 className="text-xl font-semibold mb-3">{p.title}</h3>

            <p className="text-gray-400 mb-4">{p.desc}</p>

            <p className="text-sm text-blue-300 mb-4">
              {p.tech}
            </p>

            <a
              href={p.github}
              target="_blank"
              className="text-blue-400 font-semibold mx-5"
            >
              View Code →
            </a>
            <a
              href={p.link}
              target="_blank"
              className="text-blue-400 font-semibold mx-5"
            >
              Visit Site →
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects
