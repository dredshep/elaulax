import Link from "next/link";
import { teachers, courses } from "../lib/data";
import { TeacherPlaceholder } from "../components/Icons";

export const metadata = {
  title: "Profesores | ElAulaX",
  description:
    "Conoce a nuestros profesores. Profesionales apasionados por la enseñanza con contacto directo por WhatsApp.",
};

export default function ProfesoresPage() {
  return (
    <>
      {/* Hero */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-primary/5 via-background to-accent/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Nuestros profesores
          </h1>
          <p className="text-muted text-lg max-w-2xl mx-auto">
            Profesionales apasionados por la enseñanza, listos para ayudarte a
            alcanzar tus metas. Contacto directo, sin intermediarios.
          </p>
        </div>
      </section>

      {/* Teachers Grid */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            {teachers.map((teacher) => {
              const teacherCourses = courses.filter((c) =>
                teacher.courses.includes(c.slug)
              );
              const whatsappMessage = encodeURIComponent(
                `Hola ${teacher.name}! Me interesa tomar clases contigo en ElAulaX.`
              );

              return (
                <div
                  key={teacher.id}
                  className="bg-card rounded-2xl border border-border overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-primary/5"
                >
                  <div className="grid sm:grid-cols-5">
                    {/* Image */}
                    <div className="sm:col-span-2 aspect-square sm:aspect-auto bg-gradient-to-br from-secondary/20 to-accent/20 flex items-center justify-center">
                      <TeacherPlaceholder className="w-full h-full" />
                    </div>

                    {/* Content */}
                    <div className="sm:col-span-3 p-6 flex flex-col">
                      <h2 className="text-2xl font-bold text-foreground mb-1">
                        {teacher.name}
                      </h2>
                      <p className="text-accent font-medium mb-3">
                        {teacher.specialization}
                      </p>
                      <p className="text-muted text-sm mb-4 flex-grow">
                        {teacher.bio}
                      </p>

                      {/* Courses taught */}
                      <div className="mb-4">
                        <p className="text-xs text-muted uppercase tracking-wide mb-2">
                          Cursos que imparte:
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {teacherCourses.map((course) => (
                            <Link
                              key={course.slug}
                              href={`/cursos/${course.slug}`}
                              className="text-xs px-3 py-1 bg-primary/10 text-primary rounded-full hover:bg-primary/20 transition-colors"
                            >
                              {course.title}
                            </Link>
                          ))}
                        </div>
                      </div>

                      {/* WhatsApp CTA */}
                      <Link
                        href={`https://wa.me/${teacher.whatsappPhone}?text=${whatsappMessage}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 bg-whatsapp hover:bg-whatsapp-hover text-white px-5 py-3 rounded-xl font-semibold transition-all text-sm"
                      >
                        <svg
                          className="w-5 h-5"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                        >
                          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                        </svg>
                        Contactar por WhatsApp
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Join us CTA */}
      <section className="py-16 lg:py-20 bg-gradient-to-br from-accent/10 to-secondary/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl lg:text-3xl font-bold text-foreground mb-4">
            ¿Eres profesor y quieres unirte?
          </h2>
          <p className="text-muted text-lg mb-8 max-w-2xl mx-auto">
            ElAulaX es un colectivo abierto de profesores independientes.
            Si compartes nuestra visión de educación directa y personalizada,
            nos encantaría conocerte.
          </p>
          <Link
            href="https://wa.me/1234567890?text=Hola!%20Soy%20profesor%20y%20me%20interesa%20unirme%20al%20colectivo%20ElAulaX"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 bg-primary hover:bg-primary-dark text-white px-8 py-4 rounded-full font-semibold transition-all hover:scale-105"
          >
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
                d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"
              />
            </svg>
            Quiero unirme
          </Link>
        </div>
      </section>
    </>
  );
}

