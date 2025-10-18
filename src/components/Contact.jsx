import React, { useState } from 'react'

export default function Contact() {
  const [status, setStatus] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    // Simulate network request
    setStatus('Sending...')
    setTimeout(() => setStatus('Thanks! I will get back to you.'), 900)
  }

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="mx-auto max-w-xl">
          <h2 className="text-3xl md:text-4xl font-bold">Contact</h2>
          <p className="mt-2 text-slate-300">Have a question or want to collaborate? Send a message.</p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-4">
            <div>
              <label className="block text-sm mb-1" htmlFor="name">Name</label>
              <input id="name" name="name" required className="w-full rounded-xl border border-white/10 bg-slate-900/40 px-4 py-3 outline-none ring-1 ring-transparent focus:ring-fuchsia-500/40 transition-shadow" placeholder="Your name" />
            </div>
            <div>
              <label className="block text-sm mb-1" htmlFor="email">Email</label>
              <input id="email" name="email" type="email" required className="w-full rounded-xl border border-white/10 bg-slate-900/40 px-4 py-3 outline-none ring-1 ring-transparent focus:ring-fuchsia-500/40 transition-shadow" placeholder="you@example.com" />
            </div>
            <div>
              <label className="block text-sm mb-1" htmlFor="message">Message</label>
              <textarea id="message" name="message" rows="5" required className="w-full rounded-xl border border-white/10 bg-slate-900/40 px-4 py-3 outline-none ring-1 ring-transparent focus:ring-fuchsia-500/40 transition-shadow" placeholder="Hello!"></textarea>
            </div>
            <div className="flex items-center gap-3">
              <button type="submit" className="rounded-full bg-gradient-to-r from-blue-600 to-fuchsia-600 px-6 py-3 font-semibold shadow-lg shadow-fuchsia-800/20 hover:shadow-fuchsia-700/30 transition-all">Send</button>
              <span className="text-sm text-slate-300">{status}</span>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}
