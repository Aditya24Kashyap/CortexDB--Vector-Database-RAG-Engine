"use client";

interface HeaderProps {
  title: string;
  subtitle?: string;
}

export default function Header({ title, subtitle }: HeaderProps) {
  return (
    <header className="mb-8">
      <h1 className="text-4xl font-bold bg-gradient-to-r from-accent-primary via-accent-secondary to-accent-tertiary bg-clip-text text-transparent mb-2">
        {title}
      </h1>
      {subtitle && <p className="text-foreground-secondary text-lg">{subtitle}</p>}
    </header>
  );
}
