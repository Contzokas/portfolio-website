/**
 * Shared page title: a shell command line, a big display heading and a one-line comment.
 * @param {{ command: string, title: string, comment: string, children?: React.ReactNode }} props
 */
export default function PageHeader({ command, title, comment, children }) {
  return (
    <header className="mb-12 boot">
      <p className="prompt text-sm text-muted mb-4">{command}</p>
      <h1 className="font-display glow text-7xl md:text-9xl text-fg uppercase">
        {title}<span className="cursor" aria-hidden="true" />
      </h1>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm text-muted"><span className="text-accent"># </span>{comment}</p>
        {children}
      </div>
    </header>
  );
}
