export default function PublicFooter() {
  return (
          <footer className="border-t border-border bg-surface">
            <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-6 text-sm text-text-muted sm:flex-row sm:items-center sm:justify-between lg:px-8">
              <p>© 2026 SynSphere. Built for better collaboration.</p>

              <div className="flex gap-6">
                <a
                  href="https://github.com/neilnr7"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-primary"
                >
                  GitHub
                </a>

                <a
                  href="https://www.linkedin.com/in/neil-rego"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-primary"
                >
                  LinkedIn
                </a>
              </div>
            </div>
          </footer>
  );
}
