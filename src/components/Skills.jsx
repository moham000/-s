import React from 'react'

const skills = [
  { name: 'React', icon: '⚛️' },
  { name: 'JavaScript', icon: '🟨' },
  { name: 'TypeScript', icon: '🔷' },
  { name: 'Tailwind', icon: '💠' },
  { name: 'Node.js', icon: '🟩' },
  { name: 'Git', icon: '🔧' },
]

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <h2 className="text-3xl md:text-4xl font-bold">Skills</h2>
        <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
          {skills.map((s) => (
            <div
              key={s.name}
              className="group rounded-2xl border border-white/10 bg-slate-900/40 p-6 text-center backdrop-blur transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-900/20"
            >
              <div className="text-3xl" aria-hidden>{s.icon}</div>
              <div className="mt-2 text-sm text-slate-300 group-hover:text-white transition-colors">{s.name}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
