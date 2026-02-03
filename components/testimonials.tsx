"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { Star } from "lucide-react"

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

const testimonials = [
  {
    id: 1,
    name: "Lucas Mendes",
    role: "Empreendedor",
    content:
      "Viajo toda semana a trabalho. A camiseta sai da mala impecável. Nunca mais usei ferro de passar.",
    rating: 5,
  },
  {
    id: 2,
    name: "Marina Costa",
    role: "Designer",
    content:
      "A qualidade é igual ou melhor que marcas que cobram R$200+. Não entendo como conseguem esse preço.",
    rating: 5,
  },
  {
    id: 3,
    name: "Rafael Silva",
    role: "Personal Trainer",
    content:
      "Uso Aeroshield no dia a dia. Treino de manhã, trabalho de tarde. Zero odor, mesmo no calor.",
    rating: 5,
  },
]

function TestimonialCard({
  testimonial,
}: {
  testimonial: (typeof testimonials)[0]
}) {
  return (
    <motion.div
      variants={fadeUp}
      className="group rounded-2xl bg-card p-6 transition-all hover:shadow-lg sm:p-8"
    >
      {/* Stars */}
      <div className="mb-4 flex gap-1">
        {Array.from({ length: testimonial.rating }).map((_, i) => (
          <Star
            key={i}
            className="h-4 w-4 fill-accent text-accent"
          />
        ))}
      </div>

      {/* Quote */}
      <p className="mb-6 text-lg text-card-foreground text-pretty">
        "{testimonial.content}"
      </p>

      {/* Author */}
      <div>
        <p className="font-semibold text-card-foreground">{testimonial.name}</p>
        <p className="text-sm text-muted-foreground">{testimonial.role}</p>
      </div>
    </motion.div>
  )
}

export function Testimonials() {
  const headerRef = useRef<HTMLDivElement>(null)
  const isHeaderInView = useInView(headerRef, { once: true, margin: "-100px" })

  return (
    <section className="bg-secondary py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 30 }}
          animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
          className="mx-auto mb-16 max-w-2xl text-center sm:mb-20"
        >
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
            Depoimentos
          </p>
          <h2 className="mb-6 font-serif text-4xl font-medium tracking-tight text-foreground sm:text-5xl text-balance">
            Quem usa, comprova.
          </h2>
          <p className="text-lg text-muted-foreground text-pretty">
            Mais de 5.000 clientes satisfeitos. Veja o que eles dizem sobre a
            experiência Mynke.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid gap-6 md:grid-cols-3 lg:gap-8"
        >
          {testimonials.map((testimonial) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} />
          ))}
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-16 grid grid-cols-2 gap-8 border-t border-border pt-16 sm:mt-20 sm:pt-20 md:grid-cols-4"
        >
          <div className="text-center">
            <p className="text-3xl font-semibold text-foreground sm:text-4xl">
              5.000+
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              Clientes satisfeitos
            </p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-semibold text-foreground sm:text-4xl">
              4.9
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              Avaliação média
            </p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-semibold text-foreground sm:text-4xl">
              50%
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              Mais barato
            </p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-semibold text-foreground sm:text-4xl">
              30 dias
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              Garantia total
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
