"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Instagram, Mail } from "lucide-react"

const footerLinks = {
  produtos: [
    { name: "Tencel Premium", href: "#" },
    { name: "Aeroshield Tech", href: "#" },
    { name: "Kit Completo", href: "#" },
  ],
  empresa: [
    { name: "Nossa História", href: "#sobre" },
    { name: "Sustentabilidade", href: "#" },
    { name: "Blog", href: "#" },
  ],
  suporte: [
    { name: "Perguntas Frequentes", href: "#" },
    { name: "Trocas e Devoluções", href: "#" },
    { name: "Contato", href: "#" },
  ],
}

export function Footer() {
  return (
    <footer id="sobre" className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-8">
          {/* Brand Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-md"
          >
            <Link href="/" className="inline-block">
              <span className="font-serif text-3xl font-semibold">Mynke</span>
            </Link>
            <p className="mt-6 text-primary-foreground/70 text-pretty">
              Tecnologia têxtil premium que você merece, pelo preço que você
              pode pagar. Feito no Brasil com os melhores materiais do mundo.
            </p>

            {/* Social Links */}
            <div className="mt-6 flex gap-4">
              <a
                href="#"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary-foreground/10 transition-colors hover:bg-primary-foreground/20"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="mailto:contato@mynke.com.br"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary-foreground/10 transition-colors hover:bg-primary-foreground/20"
                aria-label="Email"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </motion.div>

          {/* Links Grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="grid grid-cols-3 gap-8"
          >
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider">
                Produtos
              </h3>
              <ul className="mt-4 space-y-3">
                {footerLinks.produtos.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="text-sm text-primary-foreground/70 transition-colors hover:text-primary-foreground"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider">
                Empresa
              </h3>
              <ul className="mt-4 space-y-3">
                {footerLinks.empresa.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="text-sm text-primary-foreground/70 transition-colors hover:text-primary-foreground"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider">
                Suporte
              </h3>
              <ul className="mt-4 space-y-3">
                {footerLinks.suporte.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="text-sm text-primary-foreground/70 transition-colors hover:text-primary-foreground"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 border-t border-primary-foreground/10 pt-8 lg:mt-16">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <p className="text-sm text-primary-foreground/50">
              © {new Date().getFullYear()} Mynke. Todos os direitos reservados.
            </p>
            <div className="flex gap-6">
              <a
                href="#"
                className="text-sm text-primary-foreground/50 transition-colors hover:text-primary-foreground/70"
              >
                Termos de Uso
              </a>
              <a
                href="#"
                className="text-sm text-primary-foreground/50 transition-colors hover:text-primary-foreground/70"
              >
                Privacidade
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
