import { Code, Code2, Database, Package, Server, Wrench } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import Reveal from '../components/Reveal'

type SkillGroup = {
  category: string
  icon: LucideIcon
  items: string[]
}

const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Frontend',
    icon: Code2,
    items: [ 'React', 'HTML', 'CSS', 'JavaScript', 'Vite', 'Tailwind CSS', 'TypeScript'],
  },
  {
    category: 'Backend',
    icon: Server,
    items: ['Node.js', 'PHP', 'Symfony REST API', 'Express', 'API Rest', 'MySQL'],
  },
  {
    category: 'Outils',
    icon: Wrench,
    items: ['Git', 'Docker', 'GitHub', 'Cursor'],
  },
  {
    category: 'Bases de données',
    icon: Database,
    items: ['MySQL', 'PostgreSQL'],
  },
  {
    category: 'Framework / CMS',
    icon: Package,
    items: ['Symfony', 'Drupal', 'WordPress', 'MediaWiki'],
  },
  {
    category: 'Langages de programmation',
    icon: Code,
    items: ['PHP', 'JavaScript', 'HTML', 'CSS', "SQL"],
  },
]

function Skills() {
  return (
    <section id="competences" className="scroll-mt-20 py-24">
      <div className="mx-auto max-w-5xl px-6">
        <Reveal>
          <h2 className="mb-10 text-center text-3xl font-bold text-slate-900 dark:text-white">
            Compétences
          </h2>
        </Reveal>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((group, index) => (
            <Reveal key={group.category} delay={index * 0.1}>
              <div className="h-full rounded-xl border border-slate-200 p-6 dark:border-slate-800">
                <div className="mb-4 flex size-10 items-center justify-center rounded-lg bg-violet-100 text-violet-600 dark:bg-violet-500/10 dark:text-violet-400">
                  <group.icon size={20} />
                </div>
                <h3 className="mb-3 font-semibold text-slate-900 dark:text-white">
                  {group.category}
                </h3>
                <ul className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-violet-200 bg-violet-50 px-3 py-1 text-xs text-violet-700 dark:border-violet-500/30 dark:bg-violet-500/10 dark:text-violet-300"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
