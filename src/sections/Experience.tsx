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
    role: 'Développeur Web FULL STACK (PHP/Symfony/React/Node.js/Docker/Git/CI/CD)',
    company: "KOLAB GROUP",
    period: '2018 — Présent',
    description:
      "Développement et maintenance d'applications web, collaboration avec l'équipe produit et design.",
  },
  {
    role: 'Développeur WEB (Framework Symfony)',
    company: "Ministère de l'Education Nationale",
    period: '2015 — 2024',
    description:
      "Maintenance projet intranet en utilisant le framework Symfony.",
  },
  {
    role: 'Développeur CMS (Drupal/Wordpress)',
    company: "NETAPSYS Madagascar",
    period: '2011 — 2015',
    description:
      "Développeur CMS Drupal et Wordpress.",
  },
  {
    role: 'Développeur WEB (PHP/CMS Typo3)',
    company: "Interlatitudes Madagascar",
    period: '2010 — 2011',
    description:
      "Développement et maintenance d'applications web avec interaction du logiciel Asterisk.",
  },
  {
    role: 'Développeur WEB (Framework Symfony)',
    company: "Ankoay Consulting",
    period: '2009 — 2010',
    description:
      "Conception, développement et maintenance du système d'information.",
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
