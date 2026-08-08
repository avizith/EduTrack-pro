'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import {
  ChevronRight,
  GraduationCap,
  ShieldCheck,
  type LucideIcon,
} from 'lucide-react'

interface PortalCardConfig {
  href: string
  icon: LucideIcon
  title: string
  iconClassName: string
  iconWrapClassName: string
}

const portalCards: PortalCardConfig[] = [
  {
    href: '/login/admin',
    icon: ShieldCheck,
    title: 'Administrator Portal',
    iconClassName: 'text-blue-400/90',
    iconWrapClassName: 'border-white/[0.06] bg-white/[0.04]',
  },
  {
    href: '/login/teacher',
    icon: GraduationCap,
    title: 'Teacher Portal',
    iconClassName: 'text-purple-400/90',
    iconWrapClassName: 'border-white/[0.06] bg-white/[0.04]',
  },
  {
    href: '/login/student',
    icon: GraduationCap,
    title: 'Student Portal',
    iconClassName: 'text-indigo-400/90',
    iconWrapClassName: 'border-white/[0.06] bg-white/[0.04]',
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.09,
      delayChildren: 0.18,
    },
  },
}

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 12,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.25, 0.1, 0.25, 1] as const,
    },
  },
}

const floatingOrbs = [
  {
    className:
      'left-[-10%] top-[-12%] h-80 w-80 bg-blue-500/15 sm:h-[26rem] sm:w-[26rem]',
    animate: {
      y: [0, -18, 0],
      x: [0, 8, 0],
    },
    duration: 24,
  },
  {
    className:
      'right-[-8%] top-[10%] h-72 w-72 bg-purple-500/12 sm:h-96 sm:w-96',
    animate: {
      y: [0, 16, 0],
      x: [0, -8, 0],
    },
    duration: 28,
  },
  {
    className:
      'bottom-[-14%] left-[28%] h-64 w-64 bg-indigo-500/10 sm:h-80 sm:w-80',
    animate: {
      y: [0, -12, 0],
      x: [0, 6, 0],
    },
    duration: 32,
  },
]

function PortalCard({
  href,
  icon: Icon,
  title,
  iconClassName,
  iconWrapClassName,
}: PortalCardConfig) {
  return (
    <motion.div variants={itemVariants}>
      <Link
        href={href}
        className="group flex items-center gap-4 rounded-2xl border border-white/[0.06] bg-white/[0.025] px-4 py-4 transition-all duration-300 hover:border-white/[0.12] hover:bg-white/[0.05]"
      >
        <div
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${iconWrapClassName}`}
        >
          <Icon
            className={`h-[1.125rem] w-[1.125rem] ${iconClassName}`}
            aria-hidden="true"
          />
        </div>

        <h2 className="min-w-0 flex-1 text-[15px] font-medium tracking-[-0.01em] text-white/95 sm:text-base">
          {title}
        </h2>

        <ChevronRight
          className="h-[18px] w-[18px] shrink-0 text-slate-500/70 transition-all duration-[250ms] ease-out group-hover:translate-x-1 group-hover:text-slate-300 sm:h-5 sm:w-5"
          aria-hidden="true"
        />
      </Link>
    </motion.div>
  )
}

export function RoleSelection() {
  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-[#070b14]">
      {floatingOrbs.map((orb, index) => (
        <motion.div
          key={index}
          className={`absolute rounded-full blur-[100px] ${orb.className}`}
          animate={orb.animate}
          transition={{
            duration: orb.duration,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}

      <main className="relative z-10 flex flex-1 items-center justify-center px-5 py-12 sm:px-8 sm:py-16 md:py-20">
        <motion.div
          className="relative w-full max-w-[420px]"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.7,
            ease: [0.25, 0.1, 0.25, 1],
          }}
        >
          <motion.div
            className="pointer-events-none absolute -inset-4 rounded-[2rem] bg-gradient-to-b from-blue-500/10 to-purple-500/10 blur-3xl"
            aria-hidden="true"
            animate={{
              opacity: [0.25, 0.4, 0.25],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />

          <div className="relative rounded-[1.75rem] border border-white/[0.08] bg-white/[0.025] px-8 py-12 shadow-[0_20px_60px_rgba(0,0,0,0.35)] backdrop-blur-2xl sm:px-10 sm:py-14 md:px-12 md:py-16">
            <motion.header
              className="mb-14 text-center sm:mb-16 md:mb-[4.5rem]"
              initial={{
                opacity: 0,
                y: 8,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.55,
                delay: 0.06,
                ease: [0.25, 0.1, 0.25, 1],
              }}
            >
              <img
                src="/logo.png"
                alt="EduTrack Pro Logo"
                className="mx-auto mb-9 h-[5.5rem] w-auto sm:mb-10 sm:h-24 md:h-[6.5rem]"
              />

              <h1 className="text-[1.75rem] font-semibold tracking-[-0.03em] text-white sm:text-[2rem]">
                EduTrack Pro
              </h1>

              <p className="mt-3 text-[15px] font-normal tracking-[-0.01em] text-slate-400/45 sm:mt-3.5 sm:text-base">
                Choose Your Portal
              </p>
            </motion.header>

            <motion.nav
              aria-label="Choose login portal"
              className="flex flex-col gap-4 sm:gap-[1.125rem]"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              {portalCards.map((card) => (
                <PortalCard
                  key={card.href}
                  {...card}
                />
              ))}
            </motion.nav>
          </div>
        </motion.div>
      </main>

      <footer className="relative z-10 pb-8 text-center sm:pb-10">
        <p className="text-[11px] font-normal tracking-wide text-slate-500/40 sm:text-xs">
          © 2026 EduTrack Pro
        </p>
      </footer>
    </div>
  )
}