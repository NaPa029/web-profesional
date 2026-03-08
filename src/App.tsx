import { motion } from "framer-motion";

const strengths = [
  {
    title: "Se entiende rapido",
    body:
      "La portada deja claro que hace el negocio, para quien trabaja y cual es la accion principal.",
  },
  {
    title: "Se ve profesional",
    body:
      "Fotos reales, tono cuidado y una estructura limpia elevan la percepcion sin recargar la pagina.",
  },
  {
    title: "Pide contacto",
    body:
      "Cada bloque empuja hacia una llamada, WhatsApp o formulario sin distraer con elementos innecesarios.",
  },
];

const sectors = [
  {
    name: "Clinicas y centros",
    body: "Servicios, equipo, confianza y reserva visible desde el primer scroll.",
  },
  {
    name: "Comercios y tiendas",
    body: "Producto destacado, ubicacion, horarios y pedido rapido para vender sin friccion.",
  },
  {
    name: "Despachos y estudios",
    body: "Especialidad, proceso y autoridad para captar consultas bien filtradas.",
  },
  {
    name: "Talleres y servicios",
    body: "Cobertura, urgencia, ventajas y contacto directo para cerrar antes.",
  },
];

const structure = [
  {
    step: "01",
    title: "Apertura fuerte",
    body: "Nombre, propuesta y una accion clara. Sin rodeos, sin menus saturados, sin ruido.",
  },
  {
    step: "02",
    title: "Oferta bien ordenada",
    body: "Los servicios se explican por prioridad para que el cliente se ubique en segundos.",
  },
  {
    step: "03",
    title: "Prueba y diferencia",
    body: "Casos, metodo, opiniones o argumentos que justifican la confianza y el precio.",
  },
  {
    step: "04",
    title: "Cierre directo",
    body: "Un unico siguiente paso: pedir presupuesto, reservar o hablar por WhatsApp.",
  },
];

const reveal = {
  hidden: { opacity: 0, y: 36 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75 },
  },
};

const heroList = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

const heroItem = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8 },
  },
};

function SectionTitle({ label, title, body }: { label: string; title: string; body: string }) {
  return (
    <div className="max-w-3xl space-y-4">
      <p className="text-sm font-medium uppercase tracking-[0.28em] text-amber-300/80">{label}</p>
      <h2 className="text-3xl font-semibold tracking-tight text-stone-50 sm:text-4xl lg:text-5xl">{title}</h2>
      <p className="max-w-2xl text-base leading-7 text-stone-300 sm:text-lg">{body}</p>
    </div>
  );
}

function StorefrontPanorama() {
  return (
    <motion.svg
      viewBox="0 0 1600 760"
      className="h-full w-full"
      initial={{ opacity: 0, y: 32 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.1, delay: 0.35 }}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="sky" x1="800" x2="800" y1="0" y2="760">
          <stop offset="0%" stopColor="#292524" />
          <stop offset="50%" stopColor="#1c1917" />
          <stop offset="100%" stopColor="#0c0a09" />
        </linearGradient>
        <linearGradient id="glass" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stopColor="#fed7aa" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.2" />
        </linearGradient>
        <linearGradient id="street" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#1c1917" />
          <stop offset="100%" stopColor="#09090b" />
        </linearGradient>
        <linearGradient id="awning" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#fb923c" />
        </linearGradient>
      </defs>

      <rect width="1600" height="760" fill="url(#sky)" />

      <motion.g
        animate={{ x: [0, 34, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        opacity="0.55"
      >
        <path
          d="M116 118c31-39 98-44 133-10 25-18 73-18 93 14 33-5 65 16 65 49H63c0-29 22-53 53-53Z"
          fill="#d6d3d1"
        />
      </motion.g>

      <motion.g
        animate={{ x: [0, -24, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        opacity="0.4"
      >
        <path
          d="M1226 154c23-32 76-36 103-9 20-16 59-16 76 11 29-5 55 13 55 42h-266c0-25 19-44 43-44Z"
          fill="#e7e5e4"
        />
      </motion.g>

      <motion.circle
        cx="1320"
        cy="116"
        r="62"
        fill="#f59e0b"
        animate={{ cy: [116, 104, 116], opacity: [0.22, 0.32, 0.22] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />

      <g opacity="0.4">
        <rect x="80" y="314" width="210" height="258" rx="8" fill="#292524" />
        <rect x="330" y="280" width="180" height="292" rx="8" fill="#1c1917" />
        <rect x="1080" y="252" width="182" height="320" rx="8" fill="#292524" />
        <rect x="1288" y="328" width="210" height="244" rx="8" fill="#1c1917" />
      </g>

      <g opacity="0.18" fill="#f5f5f4">
        <rect x="116" y="346" width="28" height="48" rx="6" />
        <rect x="156" y="346" width="28" height="48" rx="6" />
        <rect x="196" y="346" width="28" height="48" rx="6" />
        <rect x="236" y="346" width="28" height="48" rx="6" />
        <rect x="364" y="314" width="26" height="52" rx="6" />
        <rect x="404" y="314" width="26" height="52" rx="6" />
        <rect x="1116" y="286" width="26" height="52" rx="6" />
        <rect x="1156" y="286" width="26" height="52" rx="6" />
        <rect x="1196" y="286" width="26" height="52" rx="6" />
        <rect x="1326" y="360" width="28" height="48" rx="6" />
        <rect x="1366" y="360" width="28" height="48" rx="6" />
        <rect x="1406" y="360" width="28" height="48" rx="6" />
      </g>

      <rect y="544" width="1600" height="104" fill="#1c1917" />
      <rect y="620" width="1600" height="140" fill="url(#street)" />
      <rect y="654" width="1600" height="3" fill="#57534e" opacity="0.45" />
      <path d="M0 690h1600" stroke="#a8a29e" strokeDasharray="22 18" opacity="0.45" />

      <g>
        <rect x="454" y="220" width="694" height="324" rx="18" fill="#312e2b" />
        <rect x="496" y="262" width="610" height="244" rx="14" fill="#44403c" />
        <rect x="538" y="302" width="526" height="162" rx="10" fill="#1c1917" />

        <motion.g animate={{ y: [0, -6, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}>
          <rect x="656" y="236" width="288" height="42" rx="12" fill="#0c0a09" stroke="#f59e0b" strokeWidth="2" />
          <text
            x="800"
            y="263"
            textAnchor="middle"
            fontFamily="Arial, sans-serif"
            fontSize="20"
            letterSpacing="6"
            fill="#f5f5f4"
          >
            TU NEGOCIO
          </text>
        </motion.g>

        <g>
          <rect x="526" y="284" width="550" height="56" rx="10" fill="url(#awning)" />
          <path d="M526 284h550v20H526z" fill="#fb923c" opacity="0.65" />
          <path d="M548 284v56M616 284v56M684 284v56M752 284v56M820 284v56M888 284v56M956 284v56M1024 284v56" stroke="#fff7ed" strokeWidth="20" opacity="0.75" />
        </g>

        <motion.g
          animate={{ opacity: [0.72, 1, 0.72] }}
          transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
        >
          <rect x="566" y="328" width="182" height="116" rx="8" fill="url(#glass)" />
          <rect x="852" y="328" width="182" height="116" rx="8" fill="url(#glass)" />
        </motion.g>

        <rect x="760" y="314" width="80" height="192" rx="10" fill="#0c0a09" />
        <rect x="776" y="334" width="48" height="136" rx="8" fill="#292524" />
        <circle cx="812" cy="404" r="4" fill="#f5f5f4" opacity="0.9" />

        <rect x="540" y="476" width="518" height="18" rx="9" fill="#78716c" opacity="0.8" />
        <rect x="588" y="472" width="34" height="72" rx="10" fill="#57534e" />
        <rect x="978" y="472" width="34" height="72" rx="10" fill="#57534e" />
      </g>

      <g>
        <ellipse cx="628" cy="556" rx="30" ry="10" fill="#09090b" opacity="0.5" />
        <rect x="612" y="504" width="20" height="44" rx="10" fill="#d6d3d1" />
        <circle cx="622" cy="490" r="16" fill="#f5f5f4" />
        <path d="M606 520c12 8 20 8 32 0" stroke="#d6d3d1" strokeWidth="10" strokeLinecap="round" />
      </g>

      <g>
        <ellipse cx="976" cy="556" rx="32" ry="10" fill="#09090b" opacity="0.5" />
        <rect x="960" y="502" width="20" height="46" rx="10" fill="#a8a29e" />
        <circle cx="970" cy="488" r="16" fill="#fafaf9" />
        <path d="M954 520c12 10 22 10 34 0" stroke="#a8a29e" strokeWidth="10" strokeLinecap="round" />
      </g>

      <g>
        <path d="M490 566c10-30 22-46 36-46s26 16 36 46" fill="#84cc16" opacity="0.78" />
        <rect x="506" y="556" width="28" height="28" rx="8" fill="#44403c" />
        <path d="M1074 566c10-30 22-46 36-46s26 16 36 46" fill="#65a30d" opacity="0.74" />
        <rect x="1090" y="556" width="28" height="28" rx="8" fill="#44403c" />
      </g>

      <motion.g
        animate={{ x: [-260, 1690] }}
        transition={{ duration: 14, repeat: Infinity, ease: "linear", repeatDelay: 1.8 }}
      >
        <ellipse cx="0" cy="650" rx="66" ry="14" fill="#09090b" opacity="0.35" />
        <circle cx="-32" cy="644" r="20" fill="#0c0a09" />
        <circle cx="34" cy="644" r="20" fill="#0c0a09" />
        <path d="M-78 614h98l30 24H-30l-22 8h-36l10-32Z" fill="#f59e0b" />
        <rect x="-24" y="588" width="44" height="28" rx="10" fill="#fb923c" />
        <circle cx="-44" cy="644" r="9" fill="#d6d3d1" />
        <circle cx="26" cy="644" r="9" fill="#d6d3d1" />
      </motion.g>
    </motion.svg>
  );
}

export function App() {
  return (
    <div className="bg-stone-950 text-stone-100">
      <header className="relative isolate overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(251,146,60,0.16),transparent_38%),linear-gradient(180deg,#0c0a09_0%,#0c0a09_45%,#1c1917_100%)]" />

        <nav className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-6 lg:px-10">
          <a href="#inicio" className="text-lg font-semibold uppercase tracking-[0.3em] text-stone-50">
            Escaparate
          </a>
          <div className="hidden items-center gap-8 text-sm text-stone-300 md:flex">
            <a href="#modelo" className="transition hover:text-white">
              Modelo
            </a>
            <a href="#sectores" className="transition hover:text-white">
              Sectores
            </a>
            <a href="#estructura" className="transition hover:text-white">
              Estructura
            </a>
          </div>
          <a
            href="#contacto"
            className="rounded-full border border-white/15 px-4 py-2 text-sm font-medium text-stone-100 transition hover:border-amber-300/60 hover:bg-white/5"
          >
            Usar esta base
          </a>
        </nav>

        <section id="inicio" className="relative z-10 mx-auto flex min-h-[calc(100vh-84px)] w-full max-w-7xl flex-col justify-between px-6 pb-0 pt-6 lg:px-10">
          <motion.div variants={heroList} initial="hidden" animate="show" className="max-w-4xl space-y-7 pt-8 sm:pt-14 lg:pt-16">
            <motion.p variants={heroItem} className="text-sm font-medium uppercase tracking-[0.34em] text-amber-300/80">
              Web modelo para pymes
            </motion.p>
            <motion.h1
              variants={heroItem}
              className="text-[clamp(4rem,15vw,9rem)] font-semibold uppercase leading-[0.9] tracking-[-0.05em] text-stone-50"
            >
              Escaparate
            </motion.h1>
            <motion.p variants={heroItem} className="max-w-2xl text-lg leading-8 text-stone-300 sm:text-xl">
              Una pagina pensada para ensenar a cualquier negocio pequeno o mediano como puede verse, explicarse
              y captar clientes con una presencia clara, seria y facil de adaptar.
            </motion.p>
            <motion.div variants={heroItem} className="flex flex-col gap-3 sm:flex-row">
              <a
                href="#modelo"
                className="inline-flex items-center justify-center rounded-full bg-amber-400 px-6 py-3 text-sm font-semibold text-stone-950 transition hover:bg-amber-300"
              >
                Ver bloques clave
              </a>
              <a
                href="#contacto"
                className="inline-flex items-center justify-center rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-stone-100 transition hover:border-white/35 hover:bg-white/5"
              >
                Adaptarla a un sector
              </a>
            </motion.div>
          </motion.div>

          <div className="relative mt-10 h-[42vh] min-h-[290px] w-[116%] -translate-x-[8%] sm:mt-14 sm:h-[46vh] lg:w-[124%] lg:-translate-x-[12%]">
            <StorefrontPanorama />
          </div>
        </section>
      </header>

      <main>
        <motion.section
          id="modelo"
          className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-28"
          variants={reveal}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          <SectionTitle
            label="Lo que demuestra"
            title="Una web que hace entender el negocio antes de venderlo"
            body="Este modelo esta pensado para que cualquier gerente, propietario o socio vea en pocos segundos como una web bien planteada ordena la oferta, transmite confianza y mueve a contactar."
          />

          <div className="mt-14 grid gap-10 border-t border-white/10 pt-8 md:grid-cols-3 md:gap-8 md:pt-10">
            {strengths.map((item, index) => (
              <motion.article
                key={item.title}
                className="space-y-4 md:border-l md:border-white/10 md:pl-8 first:md:border-l-0 first:md:pl-0"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.65, delay: index * 0.1 }}
              >
                <p className="text-sm font-medium uppercase tracking-[0.28em] text-amber-300/70">0{index + 1}</p>
                <h3 className="text-2xl font-semibold tracking-tight text-stone-50">{item.title}</h3>
                <p className="max-w-sm text-base leading-7 text-stone-300">{item.body}</p>
              </motion.article>
            ))}
          </div>
        </motion.section>

        <motion.section
          id="sectores"
          className="border-y border-white/10 bg-white/[0.02]"
          variants={reveal}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-28">
            <SectionTitle
              label="Sectores"
              title="La misma base sirve para negocios locales, servicios y marcas de cercania"
              body="No depende de una industria concreta. Cambiando textos, fotos, prueba social y CTA, esta estructura funciona para negocios con venta presencial, reserva o captacion de leads."
            />

            <div className="mt-14 border-t border-white/10">
              {sectors.map((sector, index) => (
                <motion.div
                  key={sector.name}
                  className="grid gap-3 border-b border-white/10 py-7 md:grid-cols-[1.2fr_1fr] md:items-center"
                  initial={{ opacity: 0, x: -24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 0.65, delay: index * 0.08 }}
                >
                  <h3 className="text-2xl font-semibold tracking-tight text-stone-50 sm:text-3xl">{sector.name}</h3>
                  <p className="max-w-xl text-base leading-7 text-stone-300">{sector.body}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.section>

        <motion.section
          id="estructura"
          className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-28"
          variants={reveal}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          <SectionTitle
            label="Estructura"
            title="Cuatro bloques bastan cuando cada uno tiene un trabajo claro"
            body="En negocios pequenos y medianos suele funcionar mejor una sola narrativa ordenada que una web cargada de elementos. Cada seccion de este modelo tiene una mision concreta."
          />

          <div className="mt-14 space-y-1 border-t border-white/10">
            {structure.map((item, index) => (
              <motion.article
                key={item.step}
                className="grid gap-4 border-b border-white/10 py-7 md:grid-cols-[120px_1fr_1.2fr] md:gap-8"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.65, delay: index * 0.08 }}
              >
                <p className="text-sm font-medium uppercase tracking-[0.3em] text-amber-300/70">{item.step}</p>
                <h3 className="text-2xl font-semibold tracking-tight text-stone-50">{item.title}</h3>
                <p className="max-w-xl text-base leading-7 text-stone-300">{item.body}</p>
              </motion.article>
            ))}
          </div>
        </motion.section>

        <motion.section
          id="contacto"
          className="border-t border-white/10 bg-[linear-gradient(180deg,rgba(28,25,23,0)_0%,rgba(28,25,23,0.72)_100%)]"
          variants={reveal}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-28">
            <div className="max-w-4xl space-y-6">
              <p className="text-sm font-medium uppercase tracking-[0.32em] text-amber-300/80">Siguiente paso</p>
              <h2 className="text-3xl font-semibold tracking-tight text-stone-50 sm:text-4xl lg:text-5xl">
                Si esta pagina convence, ya tienes una base seria para cualquier pyme.
              </h2>
              <p className="max-w-2xl text-base leading-8 text-stone-300 sm:text-lg">
                Solo hace falta cambiar el relato, la identidad visual y las pruebas del negocio para convertirla en una
                version final lista para presentar, vender o captar contactos.
              </p>
              <div className="flex flex-col gap-3 sm:flex-row">
                <a
                  href="mailto:hola@escaparate.demo"
                  className="inline-flex items-center justify-center rounded-full bg-stone-100 px-6 py-3 text-sm font-semibold text-stone-950 transition hover:bg-white"
                >
                  hola@escaparate.demo
                </a>
                <a
                  href="tel:+34000000000"
                  className="inline-flex items-center justify-center rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-stone-100 transition hover:border-white/35 hover:bg-white/5"
                >
                  +34 000 000 000
                </a>
              </div>
            </div>
          </div>
        </motion.section>
      </main>
    </div>
  );
}
