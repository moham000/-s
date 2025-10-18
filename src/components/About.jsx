import React from 'react'

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold">About Me</h2>
          <p className="mt-4 text-slate-300">
            I'm a frontend developer passionate about crafting accessible, beautiful interfaces and smooth interactions.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {[1,2,3].map((i) => (
            <div key={i} className="group relative overflow-hidden rounded-2xl border border-white/10 bg-slate-900/40 p-6 backdrop-blur transition-all hover:shadow-xl hover:shadow-fuchsia-900/20">
              <div className="absolute -inset-px bg-gradient-to-br from-blue-500/0 via-indigo-500/0 to-fuchsia-500/0 group-hover:from-blue-500/10 group-hover:via-indigo-500/10 group-hover:to-fuchsia-500/10 transition-colors"/>
              <h3 className="relative z-10 text-lg font-semibold">Focus Area {i}</h3>
              <p className="relative z-10 mt-2 text-sm text-slate-300">Clean code, thoughtful UX, and performance-first mindset with React and Tailwind.</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
