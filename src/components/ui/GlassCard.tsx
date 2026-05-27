import React from 'react';

type GlassCardProps = {
  title?: string;
  description?: string;
  className?: string;
  children: React.ReactNode;
};

export default function GlassCard({
  title,
  description,
  className,
  children,
}: GlassCardProps) {
  return (
    <section
      className={`bg-white/10 border border-white/10 rounded-2xl shadow-lg shadow-black/20 backdrop-blur-xl p-4 md:p-6 ${className ?? ''}`}
    >
      {(title || description) && (
        <header className="mb-4 flex items-start justify-between gap-2">
          <div>
            {title && (
              <h2 className="text-base md:text-lg font-semibold text-text">
                {title}
              </h2>
            )}
            {description && (
              <p className="mt-1 text-xs md:text-sm text-text/70">
                {description}
              </p>
            )}
          </div>
        </header>
      )}
      <div>{children}</div>
    </section>
  );
}
