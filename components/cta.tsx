"use client"

import { useRef } from "react"
import { motion, useInView, useScroll, useTransform } from "framer-motion"
import { ArrowRight } from "lucide-react"

export function CTA() {
  const containerRef = useRef<HTMLElement>(null)
  const headerRef = useRef<HTMLDivElement>(null)
  const isHeaderInView = useInView(headerRef, { once: true, margin: "-100px" })

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  })

  const scale = useTransform(scrollYProgress, [0, 0.5], [0.95, 1])
  const opacity = useTransform(scrollYProgress, [0, 0.3], [0.8, 1])

  return (
    <section
      ref={containerRef}
      id="comprar"
      className="bg-background py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          style={{ scale, opacity }}
          className="relative overflow-hidden rounded-3xl bg-primary px-6 py-16 text-primary-foreground sm:px-12 sm:py-24 lg:py-32"
        >
          {/* Background Elements */}
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute -right-1/4 -top-1/4 h-[500px] w-[500px] rounded-full bg-primary-foreground/5" />
            <div className="absolute -bottom-1/4 -left-1/4 h-[400px] w-[400px] rounded-full bg-primary-foreground/5" />
          </div>

          {/* Content */}
          <motion.div
            ref={headerRef}
            initial={{ opacity: 0, y: 30 }}
            animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
            className="relative mx-auto max-w-2xl text-center"
          >
            <p className="mb-4 text-xs font-medium uppercase tracking-[0.2em] text-primary-foreground/60">
              Pronto para mudar?
            </p>
            <h2 className="mb-6 font-serif text-4xl font-medium tracking-tight sm:text-5xl lg:text-6xl text-balance">
              Qualidade premium.
              <br />
              Preço justo.
            </h2>
            <p className="mb-10 text-lg text-primary-foreground/80 text-pretty">
              Experimente por 30 dias. Se não amar, devolvemos seu dinheiro. Sem
              perguntas, sem burocracia.
            </p>

            {/* Product Options */}
            <div className="mb-10 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6">
              <div className="flex items-center gap-3 rounded-full bg-primary-foreground/10 px-6 py-3">
                <span className="text-sm text-primary-foreground/70">
                  Tencel
                </span>
                <span className="text-xl font-semibold">R$90</span>
              </div>
              <div className="flex items-center gap-3 rounded-full bg-primary-foreground/10 px-6 py-3">
                <span className="text-sm text-primary-foreground/70">
                  Aeroshield
                </span>
                <span className="text-xl font-semibold">R$60</span>
              </div>
            </div>

            {/* CTA Button */}
            <motion.a
              href="#"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 rounded-full bg-primary-foreground px-8 py-4 text-base font-medium text-primary transition-all hover:bg-primary-foreground/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
            >
              Comprar agora
              <ArrowRight className="h-4 w-4" />
            </motion.a>

            <p className="mt-6 text-sm text-primary-foreground/60">
              Frete grátis para todo Brasil • Entrega em até 7 dias
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
