import React from 'react';
import { ChevronRight } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export interface BreadcrumbItem {
  label: string;
  onClick?: () => void;
}

interface PageHeaderProps {
  category?: string;
  title: string;
  subtitle?: string;
  badge?: React.ReactNode;
  actions?: React.ReactNode;
  breadcrumbs?: BreadcrumbItem[];
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  category = 'Legal Metrology Surveillance Platform',
  title,
  subtitle,
  badge,
  actions,
  breadcrumbs
}) => {
  const { user } = useAuth();
  const isOfficer = user?.role === 'inspector';
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4 mb-6">
      <div className="space-y-1">
        {/* Breadcrumbs or Category Tag */}
        {breadcrumbs && breadcrumbs.length > 0 ? (
          <nav className="flex items-center space-x-1.5 text-xs text-slate-500 font-medium">
            {breadcrumbs.map((bc, idx) => (
              <React.Fragment key={idx}>
                {idx > 0 && <ChevronRight className="h-3 w-3 text-slate-400 shrink-0" />}
                {bc.onClick ? (
                  <button
                    onClick={bc.onClick}
                    className="hover:text-blue-600 transition truncate max-w-[150px] sm:max-w-xs"
                  >
                    {bc.label}
                  </button>
                ) : (
                  <span className="text-slate-700 font-semibold truncate max-w-[150px] sm:max-w-xs">
                    {bc.label}
                  </span>
                )}
              </React.Fragment>
            ))}
          </nav>
        ) : (
          <div className="flex items-center space-x-2">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded-md border border-blue-200">
              {category}
            </span>
            <span className="text-xs text-slate-400 font-mono hidden md:inline">
              {isOfficer ? 'Rule 6 & 7 PCR Surveillance Engine' : 'FSSAI & Consumer Nutrition Intelligence'}
            </span>
          </div>
        )}

        {/* Title & Badge */}
        <div className="flex flex-wrap items-center gap-3 pt-0.5">
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            {title}
          </h1>
          {badge}
        </div>

        {/* Subtitle */}
        {subtitle && (
          <p className="text-xs text-slate-500 leading-normal max-w-3xl">
            {subtitle}
          </p>
        )}
      </div>

      {/* Action Buttons */}
      {actions && (
        <div className="flex items-center space-x-2.5 shrink-0 self-start sm:self-center">
          {actions}
        </div>
      )}
    </div>
  );
};

