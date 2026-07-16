import { Briefcase } from 'lucide-react'
import Reveal from '../components/Reveal'

type ExperienceItem = {
  role: string
  company: string
  period: string
  description: string
}

const EXPERIENCES: ExperienceItem[] = [
  {
    role: 'Développeur Web',
    company: "Nom de l'entreprise",
    period: '2024 — Présent',
    description:
      "Développement et maintenance d'applications web, collaboration avec l'équipe produit et design.",
  },
  {
    role: 'Stagiaire Développeur',
    company: "Nom de l'entreprise",
    period: '2023 — 2024',
    description:
      "Participation à la conception d'interfaces et à l'intégration de fonctionnalités.",
  },
]

function Experience() {
  return (
    <section
      id="experiences"
      className="scroll-mt-20 bg-slate-50 py-24 dark:bg-slate-900"
    >
      <div className="mx-auto max-w-5xl px-6">
        <Reveal>
          <h2 className="mb-10 text-center text-3xl font-bold text-slate-900 dark:text-white">
            Expériences
          </h2>
        </Reveal>
        <ol className="mx-auto flex max-w-2xl flex-col gap-10 border-l border-slate-200 dark:border-slate-800">
          {EXPERIENCES.map((exp, index) => (
            <Reveal key={`${exp.role}-${exp.period}`} delay={index * 0.1}>
              <li className="relative pl-8">
                <span className="absolute top-1 -left-[9px] flex size-4 items-center justify-center rounded-full bg-violet-600 text-white">
                  <Briefcase size={10} />
                </span>
                <p className="mb-1 text-sm font-medium text-violet-600 dark:text-violet-400">
                  {exp.period}
                </p>
                <h3 className="font-semibold text-slate-900 dark:text-white">
                  {exp.role}
                </h3>
                <p className="mb-2 text-sm text-slate-500 dark:text-slate-400">
                  {exp.company}
                </p>
                <p className="text-slate-600 dark:text-slate-400">
                  {exp.description}
                </p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}

export default Experience
