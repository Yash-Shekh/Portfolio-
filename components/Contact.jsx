const Contact = () => {
    return (
        <section id="contact" className="px-8 py-20 bg-slate-950 text-center">
            <h2 className="text-4xl font-bold text-blue-400 mb-8">
                Contact info
            </h2>

            <p className="text-gray-300 mb-8">
                Interested in working together or hiring me for an internship?
                Reach out through any platform below.
            </p>
            
            <div className="space-y-3 w-full max-w-md mx-auto ml-10 md:ml-140 mb-12 flex flex-col items-start">
                {/* Name */}
                <div className="flex items-center space-x-3">
                    <span className="text-gray-600 font-medium">👤</span>
                    <span className="text-white text-lg">Yash Shekh</span>
                </div>

                {/* Email */}
                <div className="flex items-center space-x-3">
                    <span className="text-gray-600 font-medium">📧</span>
                    <a
                        href="mailto:yashshekh71@gmail.com"
                        className="text-white hover:underline hover:text-blue-600 text-lg"
                    >
                        yashshekh71@gmail.com
                    </a>
                </div>

                {/* Phone */}
                <div className="flex items-center space-x-3">
                    <span className="text-gray-600 font-medium">📞</span>
                    <a
                        href="tel:+1234567890"
                        className="text-white hover:text-blue-600 text-lg"
                    >
                        +91 73399 67960
                    </a>
                </div>

                {/* Location */}
                <div className="flex items-center space-x-3">
                    <span className="text-gray-600 font-medium">📍</span>
                    <span className="text-white text-lg">India</span>
                </div>
            </div>


            <div className="flex md:flex-row flex-col justify-center gap-6 flex-wrap">
                <a
                    href="mailto:yashshekh71@gmail.com"
                    className="md:px-6 py-2 bg-blue-600 rounded-lg"
                >
                    Email
                </a>

                <a
                    href="https://github.com/Yash-Shekh"
                    target="_blank"
                    className="md:px-6 py-2 bg-slate-800 border border-slate-700 rounded-lg"
                >
                    GitHub
                </a>

                <a
                    href="https://linkedin.com"
                    target="_blank"
                    className="md:px-6 py-2 bg-slate-800 border border-slate-700 rounded-lg"
                >
                    LinkedIn
                </a>
            </div>
        </section>
    );
};

export default Contact;
