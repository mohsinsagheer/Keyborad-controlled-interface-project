import { useState, useId, type FC, type ReactNode } from "react";

export interface ScratchDisclosureProps {
  title: string;
  children: ReactNode;
  defaultOpen?: boolean;
  onOpenChange?: (isOpen: boolean) => void;
  className?: string;
}

export const ScratchDisclosure: FC<ScratchDisclosureProps> = ({
  title,
  children,
  defaultOpen = false,
  onOpenChange,
  className = "",
}) => {
  const [isOpen, setIsOpen] = useState<boolean>(defaultOpen);
  const contentId = useId();

  const toggle = () => {
    const nextState = !isOpen;
    setIsOpen(nextState);
    onOpenChange?.(nextState);
  };

  return (
    <div className={`border border-slate-800 rounded-xl bg-slate-900 overflow-hidden ${className}`}>
      <h3>
        <button
          type="button"
          aria-expanded={isOpen}
          aria-controls={contentId}
          onClick={toggle}
          className="w-full flex items-center justify-between p-4 text-left font-medium text-slate-200 hover:text-white hover:bg-slate-800/60 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-colors cursor-pointer"
        >
          <span className="text-base font-semibold">{title}</span>
          <svg
            className={`w-5 h-5 text-slate-400 transition-transform duration-200 ${isOpen ? "rotate-180 text-indigo-400" : ""
              }`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>
      </h3>

      <div
        id={contentId}
        hidden={!isOpen}
        className={`p-4 border-t border-slate-800 text-sm text-slate-300 bg-slate-950/40 ${!isOpen ? "hidden" : "block animate-in fade-in-50 duration-150"
          }`}
      >
        {children}
      </div>
    </div>
  );
};
