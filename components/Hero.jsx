const Hero = () => {
  return (
    <section className="flex flex-col items-center justify-center text-center h-[80vh] px-6">
      <h1 className="md:text-5xl text-3xl font-bold text-blue-400 mb-4">
        Hello, I'm Yash Shekh
      </h1>

      <h2 className="text-2xl text-gray-300 mb-6">
        Full Stack Developer
      </h2>

      <p className="max-w-2xl text-gray-400 mb-8">
        I build real-world web applications with authentication,
        payments, APIs, and database-backed systems using modern
        full stack technologies.
      </p>

      <div className="flex md:flex-row flex-col gap-4">
        <a
          href="#projects"
          className="bg-blue-600 px-6 py-2 rounded-lg font-semibold"
        >
          View Projects
        </a>

        <a
          href="#projects"
          className="bg-blue-600 px-6 py-2 rounded-lg font-semibold"
        >
           Resume
        </a>

        <a
          href="https://github.com/Yash-Shekh"
          target="_blank"
          className="border border-slate-600 px-6 py-2 rounded-lg"
        >
          GitHub
        </a>
      </div>
    </section>
  );
};

export default Hero;
