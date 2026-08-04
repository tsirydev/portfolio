import { Download } from 'lucide-react'
import Reveal from '../components/Reveal'

function Resume() {
  return (
    <section id="cv" className="scroll-mt-20 py-24 text-center">
      <div className="mx-auto max-w-5xl px-6">
        <Reveal>
          <h2 className="mb-4 text-3xl font-bold text-slate-900 dark:text-white">
            CV
          </h2>
          <p className="mx-auto mb-8 max-w-md text-slate-600 dark:text-slate-400">
            Téléchargez mon CV pour en savoir plus sur mon parcours et mes
            compétences.
          </p>
          <a
            href={`${import.meta.env.BASE_URL}cv.pdf`}
            download
            className="inline-flex items-center gap-2 rounded-md bg-violet-600 px-6 py-2.5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-violet-700"
          >
            <Download size={16} />
            Télécharger mon CV
          </a>
        </Reveal>
      </div>
    </section>
  )
}

export default Resume
