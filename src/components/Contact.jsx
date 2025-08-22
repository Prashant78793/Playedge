import React from "react";

function Contact() {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-900 flex flex-col items-center pt-12 pb-20">
      <h1 className="text-4xl font-bold text-center mb-2 text-slate-900 dark:text-white">Contact Us</h1>
      <p className="text-lg text-center mb-8 text-slate-700 dark:text-slate-300">Any questions or remarks? Just write us a message!</p>
      <form className="w-full max-w-2xl flex flex-col md:flex-row gap-4 justify-center items-center mb-6">
        <input
          type="email"
          placeholder="Enter a valid email address"
          className="flex-1 px-4 py-2 rounded bg-gray-100 dark:bg-slate-800 border border-gray-300 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-cyan-400 text-slate-900 dark:text-white"
        />
        <input
          type="text"
          placeholder="Enter your Name"
          className="flex-1 px-4 py-2 rounded bg-gray-100 dark:bg-slate-800 border border-gray-300 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-cyan-400 text-slate-900 dark:text-white"
        />
      </form>
      <button
        type="submit"
        className="w-full max-w-2xl py-2 rounded-full bg-cyan-400 hover:bg-cyan-500 text-white font-semibold text-lg shadow transition-colors mb-12"
      >
        SUBMIT
      </button>
      <div className="w-full max-w-5xl bg-gray-100 dark:bg-slate-800 rounded-lg shadow flex flex-col md:flex-row justify-between items-center px-6 py-10 gap-8">
        {/* About Club */}
        <div className="flex-1 flex flex-col items-center text-center">
          <div className="bg-cyan-400 dark:bg-yellow-300 rounded-full p-4 mb-3">
            {/* Running Icon */}
            <svg className="w-10 h-10 text-white dark:text-slate-900" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M13 16l-1 2-4-4 1-2m6-2a2 2 0 1 1-4 0 2 2 0 0 1 4 0zm-2 2v4m0 0l-2 2m2-2l2 2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <h3 className="font-bold text-lg mb-1 text-slate-900 dark:text-white">ABOUT CLUB</h3>
          <p className="text-slate-700 dark:text-slate-300">Running Guide<br/>Workouts</p>
        </div>
        {/* Phone */}
        <div className="flex-1 flex flex-col items-center text-center">
          <div className="bg-cyan-400 dark:bg-yellow-300 rounded-full p-4 mb-3">
            {/* Phone Icon */}
            <svg className="w-10 h-10 text-white dark:text-slate-900" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M22 16.92V19a2 2 0 0 1-2.18 2A19.72 19.72 0 0 1 3 5.18 2 2 0 0 1 5 3h2.09a2 2 0 0 1 2 1.72c.13 1.05.37 2.07.72 3.06a2 2 0 0 1-.45 2.11l-.27.27a16 16 0 0 0 6.29 6.29l.27-.27a2 2 0 0 1 2.11-.45c.99.35 2.01.59 3.06.72A2 2 0 0 1 22 16.92z" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <h3 className="font-bold text-lg mb-1 text-slate-900 dark:text-white">PHONE (LANDLINE)</h3>
          <p className="text-slate-700 dark:text-slate-300">+91 93100 62469<br/>+ 91 9525939312</p>
        </div>
        {/* Office Location */}
        <div className="flex-1 flex flex-col items-center text-center">
          <div className="bg-cyan-400 dark:bg-yellow-300 rounded-full p-4 mb-3">
            {/* Location Icon */}
            <svg className="w-10 h-10 text-white dark:text-slate-900" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5A2.5 2.5 0 1 1 14.5 9 2.5 2.5 0 0 1 12 11.5z" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <h3 className="font-bold text-lg mb-1 text-slate-900 dark:text-white">OUR OFFICE LOCATION</h3>
          <p className="text-slate-700 dark:text-slate-300">The Interior Design Studio Company<br/>The Courtyard, Al Quoz 1, Colorado, USA</p>
        </div>
      </div>
    </div>
  );
}

export default Contact;
