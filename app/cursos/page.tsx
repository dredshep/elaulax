import CourseCard from "../components/CourseCard";
import { courses } from "../lib/data";
import {
  FastTrackIcon,
  IntensiveIcon,
  MusicIcon,
  AIIcon,
  SalesIcon,
  MarketingIcon,
} from "../components/Icons";

const courseIcons: Record<string, React.ReactNode> = {
  "ingles-rapido": <FastTrackIcon className="w-7 h-7" />,
  "ingles-intensivo": <IntensiveIcon className="w-7 h-7" />,
  "spanish-fast-track": <FastTrackIcon className="w-7 h-7" />,
  "spanish-intensive": <IntensiveIcon className="w-7 h-7" />,
  musica: <MusicIcon className="w-7 h-7" />,
  "ia-profesionales": <AIIcon className="w-7 h-7" />,
  ventas: <SalesIcon className="w-7 h-7" />,
  marketing: <MarketingIcon className="w-7 h-7" />,
};

export const metadata = {
  title: "Cursos | ElAulaX",
  description:
    "Explora nuestros cursos de inglés, español, música, IA, ventas y marketing. Aprende con profesores reales.",
};

export default function CursosPage() {
  const englishCourses = courses.filter(
    (c) => c.category === "idiomas" && c.slug.includes("ingles")
  );
  const spanishCourses = courses.filter(
    (c) => c.category === "idiomas" && c.slug.includes("spanish")
  );
  const musicCourses = courses.filter((c) => c.category === "musica");
  const businessCourses = courses.filter((c) => c.category === "negocios");
  const techCourses = courses.filter((c) => c.category === "tecnologia");

  return (
    <>
      {/* Hero */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-primary/5 via-background to-accent/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Nuestros cursos
          </h1>
          <p className="text-muted text-lg max-w-2xl mx-auto">
            Encuentra el curso perfecto para ti. Todos incluyen contacto directo
            con tu profesor y horarios flexibles.
          </p>
        </div>
      </section>

      {/* English Courses */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center">
              <svg
                className="w-6 h-6 text-secondary"
                viewBox="0 0 24 24"
                fill="none"
              >
                <rect x="2" y="4" width="20" height="16" rx="2" fill="#012169" />
                <path d="M2 4L22 20M22 4L2 20" stroke="white" strokeWidth="2" />
                <path
                  d="M12 4V20M2 12H22"
                  stroke="white"
                  strokeWidth="4"
                />
                <path
                  d="M12 4V20M2 12H22"
                  stroke="#C8102E"
                  strokeWidth="2"
                />
              </svg>
            </div>
            <div>
              <h2 className="text-2xl lg:text-3xl font-bold text-foreground">
                Cursos de Inglés
              </h2>
              <p className="text-muted">Dos formatos para adaptarse a tu vida</p>
            </div>
          </div>

          {/* Format explanation */}
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="bg-secondary/5 border border-secondary/20 rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-3">
                <FastTrackIcon className="w-6 h-6 text-secondary" />
                <h3 className="font-bold text-lg text-foreground">Fast-Track</h3>
              </div>
              <p className="text-muted text-sm">
                Para personas con poco tiempo. Sesiones cortas de 30-45 minutos,
                horarios 100% flexibles, enfoque práctico. Resultados rápidos sin
                sacrificar tu agenda.
              </p>
            </div>
            <div className="bg-accent/5 border border-accent/20 rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-3">
                <IntensiveIcon className="w-6 h-6 text-accent" />
                <h3 className="font-bold text-lg text-foreground">Intensivo</h3>
              </div>
              <p className="text-muted text-sm">
                Para quienes tienen tiempo y quieren dominar el idioma. Alta carga
                horaria, inmersión total, progresión estructurada. De principiante
                a conversacional en tiempo récord.
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {englishCourses.map((course) => (
              <CourseCard
                key={course.slug}
                slug={course.slug}
                title={course.title}
                description={course.shortDescription}
                level={course.level}
                timeCommitment={course.timeCommitment}
                format={course.format}
                icon={courseIcons[course.slug]}
                accentColor={course.accentColor}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Spanish Courses */}
      <section className="py-16 lg:py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 bg-tertiary/10 rounded-xl flex items-center justify-center">
              <svg
                className="w-6 h-6 text-tertiary"
                viewBox="0 0 24 24"
                fill="none"
              >
                <rect x="2" y="4" width="20" height="16" rx="2" fill="#C60B1E" />
                <rect x="2" y="8" width="20" height="8" fill="#FFC400" />
              </svg>
            </div>
            <div>
              <h2 className="text-2xl lg:text-3xl font-bold text-foreground">
                Spanish Courses
              </h2>
              <p className="text-muted">Learn Spanish with native speakers</p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {spanishCourses.map((course) => (
              <CourseCard
                key={course.slug}
                slug={course.slug}
                title={course.title}
                description={course.shortDescription}
                level={course.level}
                timeCommitment={course.timeCommitment}
                format={course.format}
                icon={courseIcons[course.slug]}
                accentColor={course.accentColor}
                ctaText="View course"
              />
            ))}
          </div>
        </div>
      </section>

      {/* Music */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
              <MusicIcon className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <h2 className="text-2xl lg:text-3xl font-bold text-foreground">
                Música
              </h2>
              <p className="text-muted">Despierta tu creatividad musical</p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {musicCourses.map((course) => (
              <CourseCard
                key={course.slug}
                slug={course.slug}
                title={course.title}
                description={course.shortDescription}
                level={course.level}
                timeCommitment={course.timeCommitment}
                icon={courseIcons[course.slug]}
                accentColor={course.accentColor}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Technology */}
      <section className="py-16 lg:py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 bg-cyan-100 rounded-xl flex items-center justify-center">
              <AIIcon className="w-6 h-6 text-cyan-600" />
            </div>
            <div>
              <h2 className="text-2xl lg:text-3xl font-bold text-foreground">
                Tecnología
              </h2>
              <p className="text-muted">Domina las herramientas del futuro</p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {techCourses.map((course) => (
              <CourseCard
                key={course.slug}
                slug={course.slug}
                title={course.title}
                description={course.shortDescription}
                level={course.level}
                timeCommitment={course.timeCommitment}
                icon={courseIcons[course.slug]}
                accentColor={course.accentColor}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Business */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 bg-rose-100 rounded-xl flex items-center justify-center">
              <SalesIcon className="w-6 h-6 text-rose-600" />
            </div>
            <div>
              <h2 className="text-2xl lg:text-3xl font-bold text-foreground">
                Negocios
              </h2>
              <p className="text-muted">Impulsa tu carrera profesional</p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {businessCourses.map((course) => (
              <CourseCard
                key={course.slug}
                slug={course.slug}
                title={course.title}
                description={course.shortDescription}
                level={course.level}
                timeCommitment={course.timeCommitment}
                icon={courseIcons[course.slug]}
                accentColor={course.accentColor}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 lg:py-20 bg-gradient-to-br from-primary to-primary-dark text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl lg:text-3xl font-bold mb-4">
            ¿No sabes cuál elegir?
          </h2>
          <p className="text-white/70 mb-8">
            Escríbenos por WhatsApp y te ayudamos a encontrar el curso perfecto
            según tus objetivos y disponibilidad.
          </p>
          <a
            href="https://wa.me/1234567890?text=Hola!%20Necesito%20ayuda%20para%20elegir%20un%20curso%20en%20ElAulaX"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 bg-whatsapp hover:bg-whatsapp-hover text-white px-8 py-4 rounded-full font-semibold transition-all hover:scale-105"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Te ayudamos a elegir
          </a>
        </div>
      </section>
    </>
  );
}

