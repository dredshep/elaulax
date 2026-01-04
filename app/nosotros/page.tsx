import Link from "next/link";
import Image from "next/image";
import { CheckIcon } from "../components/Icons";

export const metadata = {
  title: "Nosotros | ElAulaX",
  description:
    "Somos un colectivo de profesores independientes que creen en la educación directa y personalizada. Sin intermediarios, sin plataformas complicadas.",
};

export default function NosotrosPage() {
  return (
    <>
      {/* Hero */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-primary/5 via-background to-accent/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
                Educación directa,{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
                  sin intermediarios
                </span>
              </h1>
              <p className="text-lg text-muted leading-relaxed">
                ElAulaX es un colectivo de profesores independientes que creen
                que la mejor educación ocurre cuando estudiante y profesor se
                conectan directamente, sin plataformas complicadas ni
                intermediarios que diluyan la experiencia.
              </p>
            </div>
            <div className="relative">
              <div className="bg-white rounded-3xl shadow-2xl shadow-primary/10 p-8">
                <Image
                  src="/logo.png"
                  alt="ElAulaX"
                  width={400}
                  height={200}
                  className="w-full h-auto"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Model */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              El modelo colectivo
            </h2>
            <p className="text-muted text-lg">
              Cada profesor en ElAulaX es un profesional independiente.
              Compartimos una visión, no una empresa.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: (
                  <svg
                    className="w-8 h-8"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z"
                    />
                  </svg>
                ),
                title: "Profesores reales",
                description:
                  "No somos una plataforma que contrata profesores. Cada profesor es un profesional independiente con su propia experiencia y metodología.",
              },
              {
                icon: (
                  <svg
                    className="w-8 h-8"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                    />
                  </svg>
                ),
                title: "Contacto directo",
                description:
                  "Hablas directamente con tu profesor por WhatsApp. Sin formularios, sin esperas, sin intermediarios que compliquen la comunicación.",
              },
              {
                icon: (
                  <svg
                    className="w-8 h-8"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                    />
                  </svg>
                ),
                title: "Sin compromisos",
                description:
                  "No hay suscripciones mensuales obligatorias ni contratos largos. Pagas directamente al profesor por las clases que tomas.",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-background rounded-2xl p-8 text-center"
              >
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4 text-primary">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2">
                  {item.title}
                </h3>
                <p className="text-muted">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why different */}
      <section className="py-16 lg:py-20 bg-gradient-to-br from-primary to-primary-dark text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold mb-6">
                ¿Por qué somos diferentes?
              </h2>
              <p className="text-white/70 text-lg mb-8">
                Las plataformas de educación online típicas ponen barreras entre
                estudiantes y profesores. Cobran comisiones altas, controlan la
                comunicación y estandarizan la experiencia.
              </p>
              <p className="text-white/70 text-lg">
                En ElAulaX creemos que la educación funciona mejor cuando es
                personal. Por eso facilitamos el encuentro entre estudiantes y
                profesores, pero no nos interponemos en la relación.
              </p>
            </div>
            <div className="space-y-4">
              {[
                "Hablas directo con tu profesor por WhatsApp",
                "Acuerdas horarios y modalidad directamente",
                "El pago es entre tú y tu profesor",
                "Sin comisiones de plataforma",
                "Flexibilidad total en metodología",
                "Relación real, no transaccional",
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 bg-white/10 rounded-xl px-5 py-4"
                >
                  <CheckIcon className="w-5 h-5 text-accent flex-shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Nuestros valores
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                emoji: "🎯",
                title: "Enfoque",
                description:
                  "Cada curso está diseñado con objetivos claros y resultados medibles.",
              },
              {
                emoji: "🤝",
                title: "Cercanía",
                description:
                  "La relación profesor-estudiante es personal, no transaccional.",
              },
              {
                emoji: "⚡",
                title: "Agilidad",
                description:
                  "Sin burocracia. Hablas, acuerdas y empiezas cuando quieras.",
              },
              {
                emoji: "💎",
                title: "Calidad",
                description:
                  "Cada profesor es un experto en su campo con experiencia real.",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-background rounded-2xl p-6 text-center"
              >
                <div className="text-4xl mb-4">{item.emoji}</div>
                <h3 className="text-lg font-bold text-foreground mb-2">
                  {item.title}
                </h3>
                <p className="text-muted text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 lg:py-20 bg-gradient-to-br from-accent/10 to-secondary/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl lg:text-3xl font-bold text-foreground mb-4">
            ¿Listo para aprender diferente?
          </h2>
          <p className="text-muted text-lg mb-8 max-w-2xl mx-auto">
            Escríbenos por WhatsApp y descubre cómo es aprender con profesores
            reales, sin intermediarios.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/cursos"
              className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-dark text-white px-8 py-4 rounded-full font-semibold transition-all hover:scale-105"
            >
              Ver cursos
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </Link>
            <Link
              href="https://wa.me/1234567890?text=Hola!%20Me%20interesa%20saber%20más%20sobre%20ElAulaX"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-whatsapp hover:bg-whatsapp-hover text-white px-8 py-4 rounded-full font-semibold transition-all hover:scale-105"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Contáctanos
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

