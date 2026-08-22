import React from 'react'

const page = () => {
  return (
    <div className="flex justify-center items-center h-screen">
      <img src="/Shorts/resume-2 22-08-2026.jpg" alt="Resume" className="max-w-full max-h-full" />
      {/* button to home */}
      
      <a href="/" className="absolute top-4 md:left-4 bg-blue-600 px-4 py-2 rounded-lg">
        Back to Home
      </a>
    </div>
  )
}

export default page
