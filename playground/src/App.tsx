import { useState, useRef } from "react";
import { ScratchModal } from "./components/scratch/ScratchModal";
import { ScratchTabs } from "./components/scratch/ScratchTabs";
import { ScratchDisclosure } from "./components/scratch/ScratchDisclosure";

import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "./components/ui/dialog";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "./components/ui/tabs";

export function App() {
  const [isScratchModalOpen, setIsScratchModalOpen] = useState(false);
  const [isShadcnDialogOpen, setIsShadcnDialogOpen] = useState(false);
  const initialInputRef = useRef<HTMLInputElement | null>(null);

  const tabItems = [
    {
      id: "overview",
      label: "Overview",
      content: (
        <div className="space-y-2">
          <h4 className="font-semibold text-indigo-300">W3C ARIA APG Tabs Pattern</h4>
          <p className="text-sm text-slate-300">
            Use <kbd className="px-1.5 py-0.5 text-xs bg-slate-800 border border-slate-700 rounded text-slate-200">Left Arrow</kbd> and{" "}
            <kbd className="px-1.5 py-0.5 text-xs bg-slate-800 border border-slate-700 rounded text-slate-200">Right Arrow</kbd> to navigate tabs with roving tabIndex.
          </p>
          <button type="button" className="mt-2 px-3 py-1.5 text-xs bg-indigo-600 hover:bg-indigo-500 rounded text-white font-medium focus:ring-2 focus:ring-indigo-400 focus:outline-none">
            Interactive Tab Action
          </button>
        </div>
      ),
    },
    {
      id: "keyboard",
      label: "Keyboard Shortcuts",
      content: (
        <div className="space-y-2 text-sm">
          <p>Key behaviors supported in this implementation:</p>
          <ul className="list-disc list-inside space-y-1 text-slate-300">
            <li><strong className="text-white">Tab / Shift+Tab:</strong> Focus trap inside active modal</li>
            <li><strong className="text-white">Escape:</strong> Instantly close active dialog/modal</li>
            <li><strong className="text-white">Arrow Right/Left:</strong> Roving focus between tab controls</li>
            <li><strong className="text-white">Home / End:</strong> Jump to first / last tab</li>
            <li><strong className="text-white">Enter / Space:</strong> Expand or collapse disclosure panel</li>
          </ul>
        </div>
      ),
    },
    {
      id: "accessibility",
      label: "Accessibility Info",
      content: (
        <div className="space-y-2 text-sm text-slate-300">
          <p>
            Built using HTML5 semantic elements and ARIA 1.2 attributes: <code className="text-indigo-400 font-mono">role="tablist"</code>, <code className="text-indigo-400 font-mono">aria-selected</code>, <code className="text-indigo-400 font-mono">aria-controls</code>, and <code className="text-indigo-400 font-mono">aria-labelledby</code>.
          </p>
        </div>
      ),
    },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans p-6 md:p-12">
      <header className="max-w-6xl mx-auto mb-12 border-b border-slate-800 pb-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-white flex items-center gap-3">
              <span className="bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">
                W3C ARIA Component Playground
              </span>
            </h1>
            <p className="text-slate-400 mt-2 text-sm">
              Scratch implementations (No component libraries) vs. Shadcn UI / Radix Primitives
            </p>
          </div>
          <div className="flex gap-2">
            <span className="px-3 py-1 bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 text-xs rounded-full font-medium flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span> Keyboard-Only Tested
            </span>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* SECTION 1: SCRATCH COMPONENTS */}
        <section className="space-y-8 bg-slate-900/40 border border-slate-800/80 rounded-2xl p-6 md:p-8 backdrop-blur-md">
          <div className="border-b border-slate-800 pb-4">
            <span className="text-xs uppercase tracking-wider text-indigo-400 font-bold">Part 1</span>
            <h2 className="text-2xl font-bold text-white mt-1">Scratch Components</h2>
            <p className="text-xs text-slate-400 mt-1">Written from scratch in React + TypeScript (No UI library)</p>
          </div>

          {/* Component 1: Scratch Modal */}
          <div className="space-y-3 bg-slate-900/80 border border-slate-800 p-5 rounded-xl">
            <h3 className="text-lg font-semibold text-slate-200">1. Modal Dialog</h3>
            <p className="text-xs text-slate-400">
              Traps focus, handles Escape key, restores focus to trigger on close, body overflow lock.
            </p>

            <button
              type="button"
              onClick={() => setIsScratchModalOpen(true)}
              className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-sm rounded-lg shadow-lg shadow-indigo-600/20 focus:ring-2 focus:ring-indigo-400 focus:outline-none transition-all cursor-pointer"
            >
              Open Scratch Modal
            </button>

            <ScratchModal
              isOpen={isScratchModalOpen}
              onClose={() => setIsScratchModalOpen(false)}
              title="Accessible Scratch Modal"
              description="Test keyboard navigation: press Tab/Shift+Tab to verify focus trap, or Escape to close."
              initialFocusRef={initialInputRef}
            >
              <form onSubmit={(e) => { e.preventDefault(); setIsScratchModalOpen(false); }} className="space-y-4">
                <div>
                  <label htmlFor="scratch-name" className="block text-xs font-medium text-slate-300 mb-1">
                    Your Name (Auto-Focused)
                  </label>
                  <input
                    ref={initialInputRef}
                    id="scratch-name"
                    type="text"
                    placeholder="Jane Doe"
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                <div>
                  <label htmlFor="scratch-role" className="block text-xs font-medium text-slate-300 mb-1">
                    Role
                  </label>
                  <select
                    id="scratch-role"
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    <option>Frontend Engineer</option>
                    <option>Accessibility Specialist</option>
                    <option>UI/UX Designer</option>
                  </select>
                </div>

                <div className="flex justify-end gap-2 pt-2 border-t border-slate-800">
                  <button
                    type="button"
                    onClick={() => setIsScratchModalOpen(false)}
                    className="px-3.5 py-2 text-xs font-medium text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-lg focus:ring-2 focus:ring-indigo-400 focus:outline-none transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-3.5 py-2 text-xs font-medium text-white bg-indigo-600 hover:bg-indigo-500 rounded-lg focus:ring-2 focus:ring-indigo-400 focus:outline-none transition-colors"
                  >
                    Save Changes
                  </button>
                </div>
              </form>
            </ScratchModal>
          </div>

          {/* Component 2: Scratch Tabs */}
          <div className="space-y-3 bg-slate-900/80 border border-slate-800 p-5 rounded-xl">
            <h3 className="text-lg font-semibold text-slate-200">2. Accessible Tabs</h3>
            <p className="text-xs text-slate-400">
              Roving tabIndex focus management, Arrow keys, Home, and End key support.
            </p>
            <ScratchTabs items={tabItems} ariaLabel="Main features tabs" />
          </div>

          {/* Component 3: Scratch Disclosure */}
          <div className="space-y-3 bg-slate-900/80 border border-slate-800 p-5 rounded-xl">
            <h3 className="text-lg font-semibold text-slate-200">3. Disclosure / Accordion</h3>
            <p className="text-xs text-slate-400">
              Native button with <code className="text-indigo-400 font-mono">aria-expanded</code> and <code className="text-indigo-400 font-mono">aria-controls</code>. Activated by Enter or Space.
            </p>
            <div className="space-y-3">
              <ScratchDisclosure title="What is W3C ARIA APG?" defaultOpen={true}>
                The W3C ARIA Authoring Practices Guide (APG) provides patterns, designs, and code examples for building accessible web applications that work seamlessly with screen readers and keyboard navigation.
              </ScratchDisclosure>
              <ScratchDisclosure title="How does keyboard focus trap work?">
                Focus trapping ensures that when a modal dialog is active, pressing the Tab key loops through focusable elements inside the modal rather than leaking out to the background page.
              </ScratchDisclosure>
            </div>
          </div>
        </section>

        {/* SECTION 2: SHADCN / RADIX UI COMPONENTS */}
        <section className="space-y-8 bg-slate-900/40 border border-slate-800/80 rounded-2xl p-6 md:p-8 backdrop-blur-md">
          <div className="border-b border-slate-800 pb-4">
            <span className="text-xs uppercase tracking-wider text-purple-400 font-bold">Part 2</span>
            <h2 className="text-2xl font-bold text-white mt-1">Shadcn / Radix UI</h2>
            <p className="text-xs text-slate-400 mt-1">Components powered by Radix UI Primitives</p>
          </div>

          {/* Shadcn Dialog */}
          <div className="space-y-3 bg-slate-900/80 border border-slate-800 p-5 rounded-xl">
            <h3 className="text-lg font-semibold text-slate-200">Shadcn Dialog</h3>
            <p className="text-xs text-slate-400">
              Radix Dialog primitive handles focus guards, portal stacking, scrollbar width offset, and screen reader announcements.
            </p>

            <Dialog open={isShadcnDialogOpen} onOpenChange={setIsShadcnDialogOpen}>
              <DialogTrigger asChild>
                <button
                  type="button"
                  className="px-4 py-2.5 bg-purple-600 hover:bg-purple-500 text-white font-medium text-sm rounded-lg shadow-lg shadow-purple-600/20 focus:ring-2 focus:ring-purple-400 focus:outline-none transition-all cursor-pointer"
                >
                  Open Shadcn Dialog
                </button>
              </DialogTrigger>
              <DialogContent className="bg-slate-900 border-slate-800 text-slate-100 sm:max-w-md">
                <DialogHeader>
                  <DialogTitle className="text-white">Shadcn / Radix Dialog</DialogTitle>
                  <DialogDescription className="text-slate-400 text-xs">
                    This component utilizes Radix UI primitives under the hood.
                  </DialogDescription>
                </DialogHeader>
                <div className="py-4 space-y-3">
                  <p className="text-sm text-slate-300">
                    Notice how Radix handles body scrollbar layout shifts, focus trap guard elements, and screen reader live region setup.
                  </p>
                  <input
                    type="text"
                    placeholder="Type something..."
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-sm text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                </div>
                <DialogFooter>
                  <button
                    type="button"
                    onClick={() => setIsShadcnDialogOpen(false)}
                    className="px-3.5 py-2 text-xs font-medium text-white bg-purple-600 hover:bg-purple-500 rounded-lg focus:ring-2 focus:ring-purple-400 focus:outline-none transition-colors"
                  >
                    Close Dialog
                  </button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>

          {/* Shadcn Tabs */}
          <div className="space-y-3 bg-slate-900/80 border border-slate-800 p-5 rounded-xl">
            <h3 className="text-lg font-semibold text-slate-200">Shadcn Tabs</h3>
            <p className="text-xs text-slate-400">
              Radix Tabs primitive supports automatic vs. manual tab activation modes, orientation, and ARIA state sync.
            </p>
            <Tabs defaultValue="account" className="w-full">
              <TabsList className="bg-slate-950 border border-slate-800 text-slate-400">
                <TabsTrigger value="account" className="data-[state=active]:bg-purple-600 data-[state=active]:text-white">
                  Account
                </TabsTrigger>
                <TabsTrigger value="password" className="data-[state=active]:bg-purple-600 data-[state=active]:text-white">
                  Password
                </TabsTrigger>
                <TabsTrigger value="settings" className="data-[state=active]:bg-purple-600 data-[state=active]:text-white">
                  Settings
                </TabsTrigger>
              </TabsList>
              <TabsContent value="account" className="p-4 bg-slate-950 border border-slate-800 rounded-xl text-slate-200 text-sm mt-3">
                Account Settings Content
              </TabsContent>
              <TabsContent value="password" className="p-4 bg-slate-950 border border-slate-800 rounded-xl text-slate-200 text-sm mt-3">
                Password Settings Content
              </TabsContent>
              <TabsContent value="settings" className="p-4 bg-slate-950 border border-slate-800 rounded-xl text-slate-200 text-sm mt-3">
                General Settings Content
              </TabsContent>
            </Tabs>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
