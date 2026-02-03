"use client"

import { useRef } from "react"
import Image from "next/image"
import { motion, useScroll, useTransform } from "framer-motion"
import { ArrowDown } from "lucide-react"

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.4, 0, 0.2, 1] },
  },
}

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.3,
    },
  },
}

export function Hero() {
  const containerRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  })

  const y = useTransform(scrollYProgress, [0, 1], [0, 150])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen overflow-hidden bg-background"
    >
      {/* Background Image with Parallax */}
      <motion.div
        style={{ y }}
        className="absolute inset-0 z-0"
      >
        <Image
          src="/images/fabric-texture.jpg"
          alt=""
          fill
          className="object-cover opacity-20"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/60 to-background" />
      </motion.div>

      {/* Content */}
      <motion.div
        style={{ opacity }}
        className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 pt-20"
      >
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="mx-auto max-w-4xl text-center"
        >
          {/* Eyebrow */}
          <motion.p
            variants={fadeUp}
            className="mb-6 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground"
          >
            Tecnologia Têxtil Premium
          </motion.p>

          {/* Main Headline */}
          <motion.h1
            variants={fadeUp}
            className="mb-8 font-serif text-5xl font-medium leading-[1.1] tracking-tight text-foreground sm:text-6xl md:text-7xl lg:text-8xl text-balance"
          >
            Vista o futuro.
            <br />
            <span className="text-muted-foreground">Sinta a diferença.</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            variants={fadeUp}
            className="mx-auto mb-10 max-w-xl text-lg text-muted-foreground sm:text-xl text-pretty"
          >
            Camisetas com tecnologia que não amassa, não dá odor e dura anos.
            Qualidade premium por metade do preço.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={fadeUp}
            className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center"
          >
            <a
              href="#produtos"
              className="inline-flex items-center justify-center rounded-full bg-primary px-8 py-4 text-base font-medium text-primary-foreground transition-all hover:bg-primary/90 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              Explorar Coleção
            </a>
            <a
              href="#tecnologia"
              className="inline-flex items-center justify-center rounded-full border border-border bg-transparent px-8 py-4 text-base font-medium text-foreground transition-all hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              Nossa Tecnologia
            </a>
          </motion.div>

          {/* Price Badges */}
          <motion.div
            variants={fadeUp}
            className="mt-12 flex flex-wrap items-center justify-center gap-6"
          >
            <div className="flex items-baseline gap-2">
              <span className="text-sm text-muted-foreground">Tencel</span>
              <span className="text-2xl font-semibold text-foreground">
                R$90
              </span>
            </div>
            <div className="h-4 w-px bg-border" />
            <div className="flex items-baseline gap-2">
              <span className="text-sm text-muted-foreground">Aeroshield</span>
              <span className="text-2xl font-semibold text-foreground">
                R$60
              </span>
            </div>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: 1.5,
            duration: 0.6,
            repeat: Infinity,
            repeatType: "reverse",
          }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <a
            href="#produtos"
            className="flex flex-col items-center gap-2 text-muted-foreground transition-colors hover:text-foreground"
            aria-label="Rolar para ver produtos"
          >
            <span className="text-xs uppercase tracking-widest">
              Descubra
            </span>
            <ArrowDown className="h-4 w-4" />
          </a>
        </motion.div>
      </motion.div>
    </section>
  )
}
