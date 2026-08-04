import { motion } from 'framer-motion'

function Hero() {
  return (
    <section
      id="accueil"
      className="mx-auto flex max-w-5xl scroll-mt-20 flex-col items-center px-6 py-32 text-center md:py-40"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="size-28 overflow-hidden rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 shadow-lg shadow-violet-500/20"
      >
        <img
          src={`${import.meta.env.BASE_URL}photo.jpg`}
          alt="Tsiry RARIVOSON"
          className="size-full object-cover"
        />
      </motion.div>

      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.15 }}
        className="mt-8 text-sm font-medium tracking-wide text-violet-600 dark:text-violet-400"
      >
        Bonjour, je suis
      </motion.p>

      <motion.h1
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.25 }}
        className="mt-2 text-4xl font-bold text-slate-900 md:text-6xl dark:text-white"
      >
        Tsiry RARIVOSON
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.35 }}
        className="mt-3 text-xl text-slate-700 dark:text-slate-300"
      >
        Développeur Web Full-Stack
      </motion.p>

      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.45 }}
        className="mt-4 max-w-xl text-slate-500 dark:text-slate-400"
      >
        Je conçois et développe des applications web modernes, performantes et
        centrées sur l'utilisateur.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.55 }}
        className="mt-8 flex flex-wrap justify-center gap-4"
      >
        <a
          href="#projets"
          className="rounded-md bg-violet-600 px-6 py-2.5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-violet-700"
        >
          Voir mes projets
        </a>
        <a
          href="#contact"
          className="rounded-md border border-slate-300 px-6 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:border-violet-400 hover:text-violet-600 dark:border-slate-700 dark:text-slate-200 dark:hover:border-violet-500 dark:hover:text-violet-400"
        >
          Me contacter
        </a>
      </motion.div>
    </section>
  )
}

export default Hero
