import Reveal from '../components/Reveal'

function About() {
  return (
    <section
      id="a-propos"
      className="scroll-mt-20 bg-slate-50 py-24 dark:bg-slate-900"
    >
      <div className="mx-auto max-w-5xl px-6">
        <Reveal>
          <h2 className="mb-10 text-center text-3xl font-bold text-slate-900 dark:text-white">
            À propos
          </h2>
          <div className="mx-auto flex max-w-2xl flex-col gap-4 text-slate-600 dark:text-slate-400">
            <p>
              Passionné(e) par le développement web, je conçois des interfaces
              claires et des applications robustes, du prototype à la mise en
              production. J'aime résoudre des problèmes concrets et apprendre
              de nouvelles technologies en continu.
            </p>
            <p>
              Curieux(se), rigoureux(se) et orienté(e) résultat, je travaille
              aussi bien en autonomie qu'en équipe, avec une attention
              particulière portée à la qualité du code et à l'expérience
              utilisateur.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default About
