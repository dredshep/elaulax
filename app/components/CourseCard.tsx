import Link from "next/link";

export interface CourseCardProps {
  slug: string;
  title: string;
  description: string;
  level?: string;
  timeCommitment?: string;
  format?: string;
  icon: React.ReactNode;
  accentColor?: string;
  ctaText?: string;
}

export default function CourseCard({
  slug,
  title,
  description,
  level,
  timeCommitment,
  format,
  icon,
  accentColor = "bg-accent",
  ctaText = "Ver curso",
}: CourseCardProps) {
  return (
    <div className="group bg-card rounded-2xl border border-border p-6 transition-all duration-300 hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-1 flex flex-col h-full">
      {/* Icon */}
      <div
        className={`w-14 h-14 ${accentColor} rounded-xl flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform`}
      >
        {icon}
      </div>

      {/* Content */}
      <h3 className="text-xl font-bold text-foreground mb-2">{title}</h3>
      <p className="text-muted text-sm mb-4 flex-grow">{description}</p>

      {/* Tags */}
      {(level || timeCommitment || format) && (
        <div className="flex flex-wrap gap-2 mb-4">
          {level && (
            <span className="text-xs px-3 py-1 bg-secondary/10 text-secondary rounded-full font-medium">
              {level}
            </span>
          )}
          {timeCommitment && (
            <span className="text-xs px-3 py-1 bg-tertiary/10 text-tertiary rounded-full font-medium">
              {timeCommitment}
            </span>
          )}
          {format && (
            <span className="text-xs px-3 py-1 bg-accent/10 text-accent-hover rounded-full font-medium">
              {format}
            </span>
          )}
        </div>
      )}

      {/* CTA */}
      <Link
        href={`/cursos/${slug}`}
        className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-dark text-white px-5 py-3 rounded-xl font-semibold transition-all text-sm group-hover:gap-3"
      >
        {ctaText}
        <svg
          className="w-4 h-4 transition-transform group-hover:translate-x-1"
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
    </div>
  );
}

