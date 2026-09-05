import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full bg-background border-t border-border">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">
          {/* Left Column */}
          <div className="md:col-span-6">
            <Link
              href="/"
              className="text-2xl font-semibold text-foreground tracking-tight"
            >
              Opeoluwa Bello
            </Link>
            <p className="mt-4 text-sm text-muted-foreground max-w-sm">
              Frontend Engineer specializing in React, React Native, and
              TypeScript. Building fast, scalable web and mobile experiences.
            </p>
            <div className="mt-6 flex flex-wrap gap-6">
              <Link
                href="https://github.com/opeoluwa44"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                GitHub
              </Link>
              <Link
                href="https://www.linkedin.com/in/opeoluwa-bello-1a7850115/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                LinkedIn
              </Link>
              <Link
                href="mailto:opeoluwabello44@gmail.com"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                Email
              </Link>
            </div>
          </div>

          {/* Right Column */}
          <div className="md:col-span-6 md:text-right">
            <div className="flex flex-col md:items-end gap-2">
              <span className="text-sm text-muted-foreground">
                React • React Native • TypeScript
              </span>
              <span className="text-sm text-muted-foreground">
                Lagos, Nigeria
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <span className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} Opeoluwa Bello. All rights
            reserved.
          </span>
          <span className="text-xs text-muted-foreground">
            Built with Next.js, React, and TypeScript
          </span>
        </div>
      </div>
    </footer>
  );
}
