"use client"

import { useRef } from "react"
import Image from "next/image"
import { motion, useInView, useScroll, useTransform } from "framer-motion"
import { Leaf, Droplets, Wind, Shield } from "lucide-react"

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.4, 0, 0.2, 1] },
  },
}

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
}

const features = [
  {
    icon: Leaf,
    title: "Sustentável",
    description:
      "Tencel é feito de eucalipto de florestas manejadas. 50% menos água que algodão.",
  },
  {
    icon: Droplets,
    title: "Anti-odor",
    description:
      "Fibras com estrutura única que inibe o crescimento de bactérias naturalmente.",
  },
  {
    icon: Wind,
    title: "Não amassa",
    description:
      "Tecnologia de recuperação de forma. Vista direto da mala sem precisar passar.",
  },
  {
    icon: Shield,
    title: "Durabilidade",
    description:
      "Construção premium que mantém cor e forma por anos, não meses.",
  },
]

export function Technology() {
  const containerRef = useRef<HTMLElement>(null)
  const headerRef = useRef<HTMLDivElement>(null)
  const isHeaderInView = useInView(headerRef, { once: true, margin: "-100px" })

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  })

  const imageY = useTransform(scrollYProgress, [0, 1], [100, -100])

  return (
    <section
      ref={containerRef}
      id="tecnologia"
      className="relative overflow-hidden bg-primary py-24 text-primary-foreground sm:py-32"
    >
      {/* Background Pattern */}
      <div className="pointer-events-none absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary-foreground via-transparent to-transparent" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 lg:items-center">
          {/* Content */}
          <div>
            <motion.div
              ref={headerRef}
              initial={{ opacity: 0, y: 30 }}
              animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
              className="mb-12"
            >
              <p className="mb-4 text-xs font-medium uppercase tracking-[0.2em] text-primary-foreground/60">
                Nossa Tecnologia
              </p>
              <h2 className="mb-6 font-serif text-4xl font-medium tracking-tight sm:text-5xl text-balance">
                Engenharia
                <br />
                no tecido.
              </h2>
              <p className="text-lg text-primary-foreground/80 text-pretty">
                Cada fibra foi pensada para resolver problemas reais. Não é
                marketing – é ciência têxtil aplicada ao seu conforto.
              </p>
            </motion.div>

            {/* Features Grid */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              className="grid gap-6 sm:grid-cols-2"
            >
              {features.map((feature) => (
                <motion.div
                  key={feature.title}
                  variants={fadeUp}
                  className="group"
                >
                  <div className="mb-3 inline-flex rounded-xl bg-primary-foreground/10 p-3 transition-colors group-hover:bg-primary-foreground/20">
                    <feature.icon className="h-5 w-5" />
                  </div>
                  <h3 className="mb-2 text-lg font-semibold">{feature.title}</h3>
                  <p className="text-sm text-primary-foreground/70 text-pretty">
                    {feature.description}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Image with Parallax */}
          <motion.div
            style={{ y: imageY }}
            className="relative hidden lg:block"
          >
            <div className="relative aspect-[3/4] overflow-hidden rounded-2xl">
              <Image
                src="/images/lifestyle-1.jpg"
                alt="Pessoa vestindo camiseta Mynke"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/30 to-transparent" />
            </div>

            {/* Floating Stats */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="absolute -left-8 bottom-24 rounded-xl bg-background p-4 text-foreground shadow-xl"
            >
              <p className="text-3xl font-semibold">50%</p>
              <p className="text-sm text-muted-foreground">menos água</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.7, duration: 0.6 }}
              className="absolute -right-8 top-24 rounded-xl bg-background p-4 text-foreground shadow-xl"
            >
              <p className="text-3xl font-semibold">3x</p>
              <p className="text-sm text-muted-foreground">mais durável</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
