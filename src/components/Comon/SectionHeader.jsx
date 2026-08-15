import React from 'react';

const SectionHeader = ({ title, subtitle, icon, children, className = "" }) => {
  return (
    <div className={`bg-white dark:bg-brand-charcoal border border-brand-beige dark:border-brand-beige/25 rounded-3xl p-6 shadow-sm mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4 ${className}`}>
      <div className="flex items-center gap-3">
        {icon && (
          <div className="p-3 bg-brand-primary/10 rounded-2xl text-brand-primary flex items-center justify-center">
            {icon}
          </div>
        )}
        <div>
          <h1 className="text-xl font-black uppercase tracking-widest text-brand-black dark:text-brand-offwhite">
            {title}
          </h1>
          {subtitle && (
            <p className="text-[10px] font-bold text-brand-sage uppercase tracking-wider mt-0.5">
              {subtitle}
            </p>
          )}
        </div>
      </div>

      {children && (
        <div className="flex flex-wrap items-center gap-3">
          {children}
        </div>
      )}
    </div>
  );
};

export default SectionHeader;
