import Link from "next/link";
import { teachers } from "../lib/data";
import { TeacherPlaceholder } from "../components/Icons";

export const metadata = {
  title: "Contacto | ElAulaX",
  description:
    "Contáctanos por WhatsApp. Sin formularios, sin esperas. Respuesta directa de nuestros profesores.",
};

export default function ContactoPage() {
  return (
    <>
      {/* Hero */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-primary/5 via-background to-accent/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Hablemos
          </h1>
          <p className="text-muted text-lg max-w-2xl mx-auto">
            Sin formularios complicados, sin esperas. Escríbenos directamente
            por WhatsApp y te respondemos al momento.
          </p>
        </div>
      </section>

      {/* Main Contact */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-whatsapp to-whatsapp-hover rounded-3xl p-8 lg:p-12 text-white text-center">
            <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg
                className="w-10 h-10"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
            </div>
            <h2 className="text-2xl lg:text-3xl font-bold mb-4">
              Contáctanos por WhatsApp
            </h2>
            <p className="text-white/80 text-lg mb-8 max-w-lg mx-auto">
              Es la forma más rápida de comunicarte con nosotros. Te ayudamos a
              elegir el curso perfecto o resolvemos cualquier duda.
            </p>
            <Link
              href="https://wa.me/1234567890?text=Hola!%20Me%20interesa%20saber%20más%20sobre%20los%20cursos%20de%20ElAulaX"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 bg-white text-whatsapp hover:bg-white/90 px-10 py-5 rounded-full font-bold transition-all hover:scale-105 text-lg"
            >
              <svg
                className="w-6 h-6"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Abrir WhatsApp
            </Link>
          </div>
        </div>
      </section>

      {/* Contact Teachers Directly */}
      <section className="py-16 lg:py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl lg:text-3xl font-bold text-foreground mb-4">
              O contacta directamente a un profesor
            </h2>
            <p className="text-muted max-w-2xl mx-auto">
              Si ya sabes qué curso te interesa, puedes escribir directamente al
              profesor que lo imparte.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {teachers.map((teacher) => {
              const whatsappMessage = encodeURIComponent(
                `Hola ${teacher.name}! Me interesa tomar clases contigo en ElAulaX.`
              );

              return (
                <div
                  key={teacher.id}
                  className="bg-white rounded-2xl border border-border p-6 text-center"
                >
                  <div className="w-20 h-20 rounded-full overflow-hidden bg-gradient-to-br from-secondary/20 to-accent/20 mx-auto mb-4">
                    <TeacherPlaceholder className="w-full h-full" />
                  </div>
                  <h3 className="font-bold text-foreground mb-1">
                    {teacher.name}
                  </h3>
                  <p className="text-accent text-sm mb-4">
                    {teacher.specialization}
                  </p>
                  <Link
                    href={`https://wa.me/${teacher.whatsappPhone}?text=${whatsappMessage}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 w-full bg-whatsapp/10 hover:bg-whatsapp text-whatsapp hover:text-white px-4 py-2.5 rounded-xl font-medium transition-all text-sm"
                  >
                    <svg
                      className="w-4 h-4"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                    Contactar
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ-like section */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl lg:text-3xl font-bold text-foreground mb-8 text-center">
            Preguntas frecuentes
          </h2>

          <div className="space-y-4">
            {[
              {
                q: "¿Cuánto cuestan los cursos?",
                a: "Los precios varían según el curso y el profesor. Escríbenos por WhatsApp y te damos toda la información sin compromiso.",
              },
              {
                q: "¿Cómo funcionan las clases?",
                a: "Las clases pueden ser online o presenciales según acuerdes con tu profesor. La mayoría usamos videollamada (Zoom, Meet, etc.) pero hay flexibilidad total.",
              },
              {
                q: "¿Hay algún compromiso mínimo?",
                a: "No. Pagas por las clases que tomas. No hay suscripciones mensuales ni contratos largos.",
              },
              {
                q: "¿Cómo se paga?",
                a: "El pago es directamente con tu profesor. Acepta los métodos de pago habituales (transferencia, efectivo, etc.).",
              },
              {
                q: "¿Puedo cambiar de profesor?",
                a: "Por supuesto. Si por alguna razón no encajas con un profesor, te ayudamos a encontrar otro.",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-background rounded-2xl p-6"
              >
                <h3 className="font-bold text-foreground mb-2">{item.q}</h3>
                <p className="text-muted">{item.a}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-muted mb-4">
              ¿Tienes otra pregunta? Escríbenos y te respondemos al momento.
            </p>
            <Link
              href="https://wa.me/1234567890?text=Hola!%20Tengo%20una%20pregunta%20sobre%20ElAulaX"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-whatsapp hover:bg-whatsapp-hover text-white px-6 py-3 rounded-full font-semibold transition-all hover:scale-105"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Hacer una pregunta
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

