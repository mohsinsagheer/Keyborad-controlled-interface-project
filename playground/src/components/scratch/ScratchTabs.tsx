import { useState, useRef, useId, type FC, type ReactNode, type KeyboardEvent } from "react";

export interface TabItem {
  id: string;
  label: string;
  content: ReactNode;
  disabled?: boolean;
}

export interface ScratchTabsProps {
  items: TabItem[];
  defaultTabId?: string;
  ariaLabel?: string;
  onTabChange?: (id: string) => void;
}

export const ScratchTabs: FC<ScratchTabsProps> = ({
  items,
  defaultTabId,
  ariaLabel = "Tabs",
  onTabChange,
}) => {
  const baseId = useId();
  const [activeTabId, setActiveTabId] = useState<string>(
    defaultTabId || (items[0] ? items[0].id : "")
  );

  const tabRefs = useRef<Map<string, HTMLButtonElement>>(new Map());

  const handleSelectTab = (id: string) => {
    setActiveTabId(id);
    onTabChange?.(id);
  };

  const enabledItems = items.filter((item) => !item.disabled);

  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>, currentId: string) => {
    const currentIndex = enabledItems.findIndex((item) => item.id === currentId);
    if (currentIndex === -1) return;

    let targetIndex = -1;

    switch (e.key) {
      case "ArrowRight":
      case "ArrowDown":
        e.preventDefault();
        targetIndex = (currentIndex + 1) % enabledItems.length;
        break;
      case "ArrowLeft":
      case "ArrowUp":
        e.preventDefault();
        targetIndex = (currentIndex - 1 + enabledItems.length) % enabledItems.length;
        break;
      case "Home":
        e.preventDefault();
        targetIndex = 0;
        break;
      case "End":
        e.preventDefault();
        targetIndex = enabledItems.length - 1;
        break;
      default:
        return;
    }

    if (targetIndex !== -1) {
      const targetItem = enabledItems[targetIndex];
      handleSelectTab(targetItem.id);
      const targetEl = tabRefs.current.get(targetItem.id);
      targetEl?.focus();
    }
  };

  return (
    <div className="w-full space-y-4">
      {/* Tab List */}
      <div
        role="tablist"
        aria-label={ariaLabel}
        className="flex items-center gap-1 border border-slate-800 bg-slate-900/80 p-1.5 rounded-lg text-slate-400"
      >
        {items.map((item) => {
          const isSelected = item.id === activeTabId;
          const tabId = `${baseId}-tab-${item.id}`;
          const panelId = `${baseId}-panel-${item.id}`;

          return (
            <button
              key={item.id}
              ref={(el) => {
                if (el) tabRefs.current.set(item.id, el);
                else tabRefs.current.delete(item.id);
              }}
              id={tabId}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls={panelId}
              disabled={item.disabled}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => !item.disabled && handleSelectTab(item.id)}
              onKeyDown={(e) => !item.disabled && handleKeyDown(e, item.id)}
              className={`px-4 py-2 text-sm font-medium rounded-md transition-all focus:outline-none focus:ring-2 focus:ring-indigo-500 ${isSelected
                  ? "bg-indigo-600 text-white shadow-md font-semibold"
                  : "hover:text-slate-200 hover:bg-slate-800/60"
                } ${item.disabled ? "opacity-40 cursor-not-allowed" : "cursor-pointer"}`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      {/* Tab Panels */}
      {items.map((item) => {
        const isSelected = item.id === activeTabId;
        const tabId = `${baseId}-tab-${item.id}`;
        const panelId = `${baseId}-panel-${item.id}`;

        return (
          <div
            key={item.id}
            id={panelId}
            role="tabpanel"
            aria-labelledby={tabId}
            tabIndex={0}
            hidden={!isSelected}
            className={`p-4 rounded-xl bg-slate-900 border border-slate-800 text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 ${!isSelected ? "hidden" : "block animate-in fade-in-50 duration-150"
              }`}
          >
            {item.content}
          </div>
        );
      })}
    </div>
  );
};
