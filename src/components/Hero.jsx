import React from 'react'

export default function Hero() {
  return (
    <section id="home" className="section">
      <div className="container grid md:grid-cols-[auto,1fr] items-center gap-10">
        <div className="relative h-40 w-40 md:h-56 md:w-56 place-self-center">
          <div className="absolute -inset-1 rounded-full bg-gradient-to-tr from-blue-500 via-indigo-500 to-fuchsia-500 blur opacity-60 animate-pulse" />
          <img
            src="https://images.unsplash.com/photo-1502685104226-ee32379fefbe?q=80&w=480&auto=format&fit=crop"
            alt="Portrait"
            className="relative z-10 h-full w-full rounded-full object-cover ring-4 ring-white/10"
          />
        </div>
        <div>
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
            <span className="text-white">Hi, I'm </span>
            <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-fuchsia-400 bg-clip-text text-transparent">Your Name</span>
          </h1>
          <p className="mt-4 text-slate-300 md:text-lg max-w-prose">
            I build delightful, performant web experiences with React, TypeScript, and modern tooling.
          </p>
          <div className="mt-8 flex gap-4">
            <a href="#projects" className="rounded-full bg-gradient-to-r from-blue-600 to-fuchsia-600 px-6 py-3 font-semibold shadow-lg shadow-fuchsia-800/20 hover:shadow-fuchsia-700/30 transition-all">View Projects</a>
            <a href="#contact" className="rounded-full border border-white/20 px-6 py-3 font-semibold hover:bg-white/10 transition-colors">Contact</a>
          </div>
        </div>
      </div>
    </section>
  )
}
