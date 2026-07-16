import Reveal from '../components/Reveal'
import GithubIcon from '../components/icons/GithubMark'

function Github() {
  return (
    <section
      id="github"
      className="scroll-mt-20 bg-slate-50 py-24 dark:bg-slate-900"
    >
      <div className="mx-auto max-w-5xl px-6">
        <Reveal>
          <h2 className="mb-10 text-center text-3xl font-bold text-slate-900 dark:text-white">
            GitHub
          </h2>
          <div className="mx-auto flex max-w-xl flex-col items-center gap-6 text-center sm:flex-row sm:text-left">
            <div className="flex size-16 shrink-0 items-center justify-center rounded-full bg-slate-900 text-white dark:bg-white dark:text-slate-900">
              <GithubIcon size={28} />
            </div>
            <div>
              <p className="mb-4 text-slate-600 dark:text-slate-400">
                Retrouvez l'ensemble de mes projets et contributions sur
                GitHub.
              </p>
              <a
                href="https://github.com/votre-utilisateur"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-slate-300 px-6 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:border-violet-400 hover:text-violet-600 dark:border-slate-700 dark:text-slate-200 dark:hover:border-violet-500 dark:hover:text-violet-400"
              >
                Voir mon profil GitHub
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default Github
