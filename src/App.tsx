import './index.css'
import { Analytics } from '@vercel/analytics/react'
import { StarIcon } from '@heroicons/react/24/solid'
import Header from './components/Header'

type Testimonio = {
  nombre: string
  texto: string
  rating: number
  fecha: string
  fuente: string
  avatar: string
}

const testimonios: Testimonio[] = [
  {
    nombre: 'Martina',
    texto: 'Puedo confirmar que es una excelente profesional y aborda las sesiones de una manera integral y te permite sentirte muy cómodo, la recomiendo mucho!',
    rating: 5,
    fecha: 'Jun 2026',
    fuente: 'Google',
    avatar: 'https://res.cloudinary.com/dzoupwn0e/image/upload/v1770839131/unnamed_63_anneeq.webp',
  },
  {
    nombre: 'Nando Sosa',
    texto: 'Súper recomendable! Pude ver las cosas desde otra perspectiva. Me animo a generar cambios que venia postergando!',
    rating: 5,
    fecha: 'Abr 2024',
    fuente: 'Google',
    avatar: 'https://res.cloudinary.com/dzoupwn0e/image/upload/v1770839130/unnamed_64_qmuk5s.webp',
  },
  {
    nombre: 'Selene Rojas',
    texto: 'Es una profesional muy humana. Me sentí en confianza desde el primer día, algo que nunca me había pasado en terapia. Gracias por acompañarme con tanta paciencia.',
    rating: 5,
    fecha: 'Ene 2024',
    fuente: 'Google',
    avatar: 'https://res.cloudinary.com/dzoupwn0e/image/upload/v1770839131/unnamed_65_hjtwl8.webp',
  },
]
import { AcademicCapIcon, HeartIcon, BriefcaseIcon, CloudIcon } from '@heroicons/react/24/outline'

function App() {
  return (
    <div className="min-h-dvh flex flex-col bg-slate-50 text-slate-800">
      <Header />

      <main id="inicio" className="flex-1 pt-16">
        {/* Hero */}
        <section className="relative overflow-hidden bg-gradient-to-b from-primary-50 to-white">
          <div className="container-page mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center py-16 md:py-24">
              <div className="fade-in">
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-slate-900 leading-tight">
                  Lic. Victoria Nazra
                  <span className="block text-primary-600">Psicóloga en Buenos Aires</span>
  </h1>
                <p className="mt-4 md:mt-6 text-slate-700 text-lg">
                  Terapia online y presencial para adolescentes y adultos.
                </p>
                <div className="mt-6 flex items-center gap-3">
                  <a
                    href="https://wa.me/5492995335603"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center rounded-full bg-primary-600 text-white px-5 py-3 font-medium shadow-sm hover:bg-primary-700 transition-colors"
                  >
                    Agendar consulta
                  </a>
                  <a
                    href="#servicios"
                    className="inline-flex items-center rounded-full border border-slate-300 text-slate-700 px-5 py-3 font-medium hover:bg-slate-100 transition-colors"
                  >
                    Ver servicios
                  </a>
                </div>
              </div>
              <div className="relative aspect-[4/3] md:aspect-[5/4] rounded-2xl bg-accent-100 overflow-hidden fade-in">
                <div className="absolute inset-0 bg-[url('https://res.cloudinary.com/dzoupwn0e/image/upload/v1755782355/Imagen_inicio_1_loexdk.webp')] bg-cover bg-center" />
              </div>
            </div>
          </div>
        </section>

        {/* Sobre mí */}
        <section id="sobre-mi" className="py-16 md:py-24 bg-gradient-to-b from-white to-accent-50/60">
          <div className="container-page mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
            <div className="md:order-2">
              <span className="inline-flex items-center rounded-full bg-accent-200/60 text-slate-700 px-3 py-1 text-xs font-medium" style={{ fontSize: 'medium' }}>Sobre mí</span>
              <h2 className="mt-4 text-2xl md:text-3xl font-semibold text-slate-900">Te acompaño con cercanía y profesionalismo</h2>
              <p className="mt-4 text-slate-700 leading-relaxed">
                Soy psicóloga clínica y trabajo con adolescentes y adultos. Construyo un espacio de confianza, cálido y seguro, para que puedas expresarte y
                encontrar recursos que te ayuden a transitar ansiedad, depresión, estrés y procesos de cambio.
              </p>
              <ul className="mt-6 space-y-3 text-slate-700">
                <li className="flex items-start gap-3"><span className="text-primary-600 mt-1">✓</span><span>Escucha empática y respeto por tus tiempos.</span></li>
                <li className="flex items-start gap-3"><span className="text-primary-600 mt-1">✓</span><span>Recursos prácticos para el día a día.</span></li>
                <li className="flex items-start gap-3"><span className="text-primary-600 mt-1">✓</span><span>Atención online y presencial en Buenos Aires.</span></li>
              </ul>
              <div className="mt-6 flex flex-wrap gap-2">
                {["Ansiedad","Depresión","Estrés","Procesos de cambio","Adolescentes","Adultos"].map((tag) => (
                  <span key={tag} className="rounded-full bg-white border border-slate-200 text-slate-700 px-3 py-1 text-sm">{tag}</span>
                ))}
              </div>
             {/*  <div className="mt-6 flex flex-wrap gap-3">
                <a href="#contacto" className="inline-flex rounded-full bg-primary-600 text-white px-5 py-3 font-medium hover:bg-primary-700 transition-colors">Agendar consulta</a>
                <a href="#servicios" className="inline-flex rounded-full border border-slate-300 text-slate-700 px-5 py-3 font-medium hover:bg-slate-100 transition-colors">Conocer servicios</a>
              </div> */}
            </div>
            <div className="md:order-1">
              <div className="relative aspect-[4/3] md:aspect-[4/4] rounded-3xl overflow-hidden shadow-sm border border-slate-200 bg-slate-100">
                <img
                  src="https://res.cloudinary.com/dzoupwn0e/image/upload/v1755782356/Imagen_sobre_mi_1_ou6684.webp"
                  alt="Foto de Victoria Nazra"
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Servicios */}
        <section id="servicios" className="py-16 md:py-24 bg-slate-100">
          <div className="container-page mx-auto px-4">
            <h2 className="text-2xl md:text-3xl font-semibold text-slate-900">Servicios</h2>
            <p className="mt-3 text-slate-700">Acompañamiento terapéutico en distintas etapas de la vida.</p>
            <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  title: 'Terapia individual',
                  desc: 'Espacio de escucha y reflexión para tu bienestar emocional.',
                  icon: AcademicCapIcon,
                },
                {
                  title: 'Ansiedad y depresión',
                  desc: 'Herramientas para gestionar emociones y recuperar el equilibrio.',
                  icon: HeartIcon,
                },
                {
                  title: 'Estrés laboral',
                  desc: 'Recursos para aliviar tensiones y mejorar tu calidad de vida.',
                  icon: BriefcaseIcon,
                },
                {
                  title: 'Procesos de duelo',
                  desc: 'Acompañamiento respetuoso en momentos de transición.',
                  icon: CloudIcon,
                },
              ].map((card) => (
                <div key={card.title} className="group rounded-2xl bg-white p-6 shadow-sm border border-slate-200 hover:shadow-md transition-shadow">
                  <div className="text-3xl" aria-hidden>
                    <card.icon className="h-8 w-8 text-primary-700" aria-hidden />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-slate-900">{card.title}</h3>
                  <p className="mt-2 text-slate-700 text-sm leading-relaxed">{card.desc}</p>
                  <a href="#contacto" className="mt-4 inline-flex text-primary-700 hover:text-primary-900 font-medium">
                    Más información →
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonios */}
        <section id="testimonios" className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl sm:text-3xl font-semibold text-slate-900 text-center">Testimonios</h2>
            <p className="mt-2 text-slate-600 text-center max-w-2xl mx-auto">Lo que dicen quienes ya trabajaron conmigo.</p>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {testimonios.map((t) => (
                <blockquote key={t.nombre} className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
                  <div className="flex items-center gap-3">
                    <img src={t.avatar} alt={`Foto de ${t.nombre}`} className="h-10 w-10 rounded-full object-cover ring-1 ring-slate-200" />
                    <div className="min-w-0">
                      <div className="font-medium text-slate-900 truncate">{t.nombre}</div>
                      <div className="text-xs text-slate-500 truncate">{t.fuente} • {t.fecha}</div>
                    </div>
                  </div>

                  <div className="mt-3 flex items-center gap-1" aria-label={`${t.rating} de 5`}>
                    {Array.from({ length: 5 }).map((_, i) => (
                      <StarIcon key={i} className={`h-4 w-4 ${i < t.rating ? 'text-yellow-400' : 'text-slate-300'}`} />
                    ))}
                  </div>

                  <p className="mt-3 text-slate-700">“{t.texto}”</p>
                </blockquote>
              ))}
            </div>

        {/*     <div className="mt-8 text-center">
              <a href="#contacto" className="inline-block text-blue-600 font-medium hover:underline">Ver más testimonios</a>
            </div> */}
          </div>
        </section>

        {/* Contacto */}
        <section id="contacto" className="py-16 md:py-24 bg-slate-100">
          <div className="container-page mx-auto px-4 grid lg:grid-cols-2 gap-10">
            <div>
              <h2 className="text-2xl md:text-3xl font-semibold text-slate-900">Contacto</h2>
              <p className="mt-3 text-slate-700">Deja tu consulta y te responderé a la brevedad.</p>
              <form className="mt-6 grid gap-4">
                <div>
                  <label className="block text-sm text-slate-700 mb-1" htmlFor="nombre">Nombre</label>
                  <input id="nombre" name="nombre" className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:ring-2 focus:ring-primary-300 focus:border-primary-400" placeholder="Tu nombre" />
                </div>
                <div>
                  <label className="block text-sm text-slate-700 mb-1" htmlFor="email">Email</label>
                  <input id="email" name="email" type="email" className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:ring-2 focus:ring-primary-300 focus:border-primary-400" placeholder="tu@email.com" />
                </div>
                <div>
                  <label className="block text-sm text-slate-700 mb-1" htmlFor="mensaje">Mensaje</label>
                  <textarea id="mensaje" name="mensaje" rows={4} className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:ring-2 focus:ring-primary-300 focus:border-primary-400" placeholder="¿En qué puedo ayudarte?" />
                </div>
                <a
                  href="https://wa.me/5492995335603"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex justify-center rounded-full bg-primary-600 text-white px-6 py-3 font-medium hover:bg-primary-700 transition-colors"
                >
                  Agendar consulta
                </a>
                <div className="text-sm text-slate-600">
                  Teléfono: <a className="text-primary-700" href="tel:+5492995335603">+54 9 299 533-5603</a><br/>
                  Email: <a className="text-primary-700" href="victorianazcontact@gmail.com ">victorianazcontact@gmail.com </a>
                </div>
              </form>
            </div>
            <div className="rounded-2xl overflow-hidden h-[360px] bg-white border border-slate-200 shadow-sm">
              <iframe
                title="Mapa Buenos Aires"
                src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d105077.8410201635!2d-58.469705350781226!3d-34.6121884667827!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95bccbbfbacd75fd%3A0x2b693fd744b8f53a!2sPsic%C3%B3loga%20en%20Buenos%20Aires%20%E2%80%93%20Lic.%20Victoria%20Nazra%20%7C%20Terapia%20online%20y%20presencial%20%7C%20Adolescentes%20y%20adultos!5e0!3m2!1ses!2sar!4v1755784535110!5m2!1ses!2sar"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200">
        <div className="container-page mx-auto px-4 py-10 grid md:grid-cols-2 gap-8">
          <div>
            <div className="text-lg font-semibold text-slate-900">Lic. Victoria Nazra</div>
            <p className="mt-2 text-sm text-slate-600">Psicóloga clínica – Buenos Aires, Argentina</p>
          </div>
          <div>
            <div className="font-medium text-slate-900">Contacto</div>
            <ul className="mt-2 text-sm text-slate-600 space-y-1">
              <li>Tel: <a className="text-primary-700" href="tel:+5492995335603">+54 9 299 533-5603</a></li>
              <li>Email: <a className="text-primary-700" href="victorianazcontact@gmail.com ">victorianazcontact@gmail.com </a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-slate-200 py-4 text-center text-xs text-slate-500 space-y-1">
          <div>© {new Date().getFullYear()} Lic. Victoria Nazra. Todos los derechos reservados.</div>
          <div>
            Creado por{' '}
            <a href="https://glomun.com" target="_blank" rel="noopener noreferrer" className="underline hover:text-slate-700">
              glomun.com
            </a>
          </div>
        </div>
      </footer>
      <Analytics />
    </div>
  )
}

export default App
