import { Mail, MapPin, Send } from 'lucide-react'
import Reveal from '../components/Reveal'

function Contact() {
  return (
    <section
      id="contact"
      className="scroll-mt-20 bg-slate-50 py-24 dark:bg-slate-900"
    >
      <div className="mx-auto max-w-5xl px-6">
        <Reveal>
          <h2 className="mb-10 text-center text-3xl font-bold text-slate-900 dark:text-white">
            Contact
          </h2>
          <div className="grid gap-10 md:grid-cols-[1fr_1.4fr]">
            <div className="flex flex-col gap-3 text-slate-600 dark:text-slate-400">
              <p className="flex items-center gap-2">
                <Mail size={16} className="text-violet-600 dark:text-violet-400" />
                tsirydev.pro@gmail.com
              </p>
              <p className="flex items-center gap-2">
                <MapPin size={16} className="text-violet-600 dark:text-violet-400" />
                Antananrivo, Madagascar
              </p>
            </div>
            <form
              className="flex flex-col gap-4"
              action="mailto:tsirydev.pro@gmail.com"
              method="post"
              encType="text/plain"
            >
              <div className="flex flex-col gap-1">
                <label htmlFor="name" className="text-sm text-slate-700 dark:text-slate-300">
                  Nom
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  className="rounded-md border border-slate-300 bg-white px-3 py-2 text-slate-900 focus:border-violet-500 focus:ring-1 focus:ring-violet-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label htmlFor="email" className="text-sm text-slate-700 dark:text-slate-300">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  className="rounded-md border border-slate-300 bg-white px-3 py-2 text-slate-900 focus:border-violet-500 focus:ring-1 focus:ring-violet-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label htmlFor="message" className="text-sm text-slate-700 dark:text-slate-300">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  className="resize-y rounded-md border border-slate-300 bg-white px-3 py-2 text-slate-900 focus:border-violet-500 focus:ring-1 focus:ring-violet-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 self-start rounded-md bg-violet-600 px-6 py-2.5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-violet-700"
              >
                <Send size={16} />
                Envoyer
              </button>
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default Contact
