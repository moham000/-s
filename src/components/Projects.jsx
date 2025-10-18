import React from 'react'

const projects = [
  {
    title: 'Gradient Gallery',
    description: 'A gallery with GLSL-inspired gradients and smooth transitions.',
    link: '#',
    image: 'https://images.unsplash.com/photo-1529136461054-2d1e6949c324?q=80&w=1200&auto=format&fit=crop'
  },
  {
    title: 'Task Flow',
    description: 'Productivity web app with drag-and-drop and offline support.',
    link: '#',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1200&auto=format&fit=crop'
  },
  {
    title: 'Charts Pro',
    description: 'Interactive chart builder using modern React patterns.',
    link: '#',
    image: 'https://images.unsplash.com/photo-1541462608143-67571c6738dd?q=80&w=1200&auto=format&fit=crop'
  },
]

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-3xl md:text-4xl font-bold">Projects</h2>
          <a href="#" className="text-sm text-slate-300 hover:text-white">View all</a>
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <a key={p.title} href={p.link} className="group relative overflow-hidden rounded-2xl border border-white/10 bg-slate-900/40 backdrop-blur">
              <img src={p.image} alt="" className="h-48 w-full object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className="p-5">
                <h3 className="text-lg font-semibold">{p.title}</h3>
                <p className="mt-1 text-sm text-slate-300">{p.description}</p>
              </div>
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity bg-gradient-to-t from-slate-950/70 to-transparent"/>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
