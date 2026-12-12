import React from 'react';

interface PageHeaderProps {
  title: string;
  description: string;
  actions?: React.ReactNode;
}

export const PageHeader: React.FC<PageHeaderProps> = ({ title, description, actions }) => {
  return (
    <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[var(--cm-border)]">
      <div className="min-w-0">
        <h1 className="text-2xl font-semibold tracking-tight text-[var(--cm-text)] text-balance">
          {title}
        </h1>
        <p className="text-sm text-[var(--cm-muted)] mt-1">
          {description}
        </p>
      </div>
      {actions && (
        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          {actions}
        </div>
      )}
    </header>
  );
};
