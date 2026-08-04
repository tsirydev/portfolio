import { ExternalLink } from 'lucide-react'
import Reveal from '../components/Reveal'
import GithubIcon from '../components/icons/GithubMark'

type Project = {
  title: string
  description: string
  tags: string[]
  demo: string
  repo: string
}

const PROJECTS: Project[] = [
  {
    title: 'Frontend React (Projet confidentiel)',
    description: 'Migration de l\'ancien site web (Symfony Frontend) en React.',
    tags: ['React', 'Vite', 'Tailwind CSS', 'TypeScript', 'API Rest', 'Symfony', 'MySQL'],
    demo: '#',
    repo: '#',
  },
  {
    title: 'Extraction document (Projet confidentiel)',
    description: 'Extraction de données dans un document avec API AI.',
    tags: ['React', 'Node.js', 'API', 'OpenAI', 'Express', 'MySQL', 'Tailwind CSS'],
    demo: '#',
    repo: '#',
  },
  {
    title: 'Intranet (Projet confidentiel)',
    description: 'Maintenance et développement de l\'intranet du Ministère de l\'Education Nationale.',
    tags: ['PHP', 'Symfony', 'MySQL', 'API Rest', 'jQuery', 'Bootstrap'],
    demo: '#',
    repo: '#',
  },
]

function Projects() {
  return (
    <section id="projets" className="scroll-mt-20 py-24">
      <div className="mx-auto max-w-5xl px-6">
        <Reveal>
          <h2 className="mb-10 text-center text-3xl font-bold text-slate-900 dark:text-white">
            Projets
          </h2>
        </Reveal>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project, index) => (
            <Reveal key={project.title} delay={index * 0.1}>
              <article className="flex h-full flex-col gap-3 rounded-xl border border-slate-200 p-6 transition-shadow hover:shadow-lg dark:border-slate-800">
                <h3 className="font-semibold text-slate-900 dark:text-white">
                  {project.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  {project.description}
                </p>
                <ul className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full border border-violet-200 bg-violet-50 px-3 py-1 text-xs text-violet-700 dark:border-violet-500/30 dark:bg-violet-500/10 dark:text-violet-300"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto flex gap-4 pt-2">
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-sm text-violet-600 hover:underline dark:text-violet-400"
                  >
                    <ExternalLink size={14} /> Démo
                  </a>
                  <a
                    href={project.repo}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-sm text-violet-600 hover:underline dark:text-violet-400"
                  >
                    <GithubIcon size={14} /> Code source
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
