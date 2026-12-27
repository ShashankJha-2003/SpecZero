export function PageContainer({ title, description, routePath, children }) {
  return (
    <section className="container-ironspec py-12">
      <div className="glass-card rounded-[var(--radius-card)] p-6 sm:p-8 lg:p-10">
        {routePath ? (
          <p className="font-mono text-xs font-bold uppercase tracking-wider text-brand-cyan">
            {routePath}
          </p>
        ) : null}
        {title ? (
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {title}
          </h1>
        ) : null}
        {description ? (
          <p className="mt-3 max-w-2xl text-base text-ink-secondary sm:text-lg">{description}</p>
        ) : null}
        {children ? <div className="mt-6">{children}</div> : null}
      </div>
    </section>
  );
}
