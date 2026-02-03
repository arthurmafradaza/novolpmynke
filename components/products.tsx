"use client"

import { useRef } from "react"
import Image from "next/image"
import { motion, useInView } from "framer-motion"
import { ArrowRight } from "lucide-react"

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
      staggerChildren: 0.2,
    },
  },
}

const products = [
  {
    id: "tencel",
    name: "Tencel Premium",
    price: "R$90",
    originalPrice: "R$150",
    description:
      "Fibra de eucalipto sustentável. Mais macia que algodão, regula temperatura e não amassa.",
    features: ["Anti-odor natural", "Termorregulação", "Super macia"],
    image: "/images/tshirt-white.jpg",
    accent: "bg-card",
  },
  {
    id: "aeroshield",
    name: "Aeroshield Tech",
    price: "R$60",
    originalPrice: "R$120",
    description:
      "Tecnologia de performance para o dia a dia. Seca rápido, não marca suor, levíssima.",
    features: ["Secagem rápida", "Não marca suor", "Ultra leve"],
    image: "/images/tshirt-black.jpg",
    accent: "bg-primary",
  },
]

function ProductCard({
  product,
  index,
}: {
  product: (typeof products)[0]
  index: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const isDark = index === 1

  return (
    <motion.div
      ref={ref}
      variants={fadeUp}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      className={`group relative overflow-hidden rounded-2xl ${
        isDark ? "bg-primary text-primary-foreground" : "bg-card text-card-foreground"
      }`}
    >
      {/* Product Image */}
      <div className="relative aspect-[4/5] overflow-hidden">
        <Image
          src={product.image || "/placeholder.svg"}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div
          className={`absolute inset-0 ${
            isDark
              ? "bg-gradient-to-t from-primary via-primary/50 to-transparent"
              : "bg-gradient-to-t from-card via-card/50 to-transparent"
          }`}
        />
      </div>

      {/* Content Overlay */}
      <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
        {/* Price Badge */}
        <div className="mb-4 flex items-baseline gap-3">
          <span className="text-3xl font-semibold sm:text-4xl">
            {product.price}
          </span>
          <span
            className={`text-lg line-through ${
              isDark ? "text-primary-foreground/50" : "text-muted-foreground"
            }`}
          >
            {product.originalPrice}
          </span>
        </div>

        {/* Name & Description */}
        <h3 className="mb-2 text-xl font-semibold sm:text-2xl">
          {product.name}
        </h3>
        <p
          className={`mb-4 text-sm sm:text-base ${
            isDark ? "text-primary-foreground/80" : "text-muted-foreground"
          } text-pretty`}
        >
          {product.description}
        </p>

        {/* Features */}
        <ul className="mb-6 flex flex-wrap gap-2">
          {product.features.map((feature) => (
            <li
              key={feature}
              className={`rounded-full px-3 py-1 text-xs font-medium ${
                isDark
                  ? "bg-primary-foreground/10 text-primary-foreground"
                  : "bg-primary/10 text-foreground"
              }`}
            >
              {feature}
            </li>
          ))}
        </ul>

        {/* CTA */}
        <a
          href="#comprar"
          className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-all hover:scale-105 ${
            isDark
              ? "bg-primary-foreground text-primary hover:bg-primary-foreground/90"
              : "bg-primary text-primary-foreground hover:bg-primary/90"
          }`}
        >
          Saiba mais
          <ArrowRight className="h-4 w-4" />
        </a>
      </div>
    </motion.div>
  )
}

export function Products() {
  const headerRef = useRef<HTMLDivElement>(null)
  const isHeaderInView = useInView(headerRef, { once: true, margin: "-100px" })

  return (
    <section id="produtos" className="bg-background py-24 sm:py-32">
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
            Coleção
          </p>
          <h2 className="mb-6 font-serif text-4xl font-medium tracking-tight text-foreground sm:text-5xl text-balance">
            Duas tecnologias.
            <br />
            Um padrão de excelência.
          </h2>
          <p className="text-lg text-muted-foreground text-pretty">
            Escolha entre a suavidade sustentável do Tencel ou a performance
            técnica do Aeroshield. Ambas entregam qualidade premium.
          </p>
        </motion.div>

        {/* Products Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid gap-6 md:grid-cols-2 lg:gap-8"
        >
          {products.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
