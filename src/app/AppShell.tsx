"use client";

import { useCallback, useRef, useState, type ReactNode } from "react";
import { ToastProvider } from "@/components/Toast";
import { ApiKeyProvider } from "@/context/ApiKeyContext";
import { ChatsProvider } from "@/context/ChatsContext";
import { ScrollContainerContext } from "@/context/ScrollContainerContext";
import { LeaveWarning } from "@/features/guest/LeaveWarning";
import { MobileDrawer } from "@/features/sidebar/MobileDrawer";
import { Sidebar } from "@/features/sidebar/Sidebar";
import { TopBar } from "@/features/sidebar/TopBar";

export function AppShell({ children }: { children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const mainRef = useRef<HTMLElement>(null);

  return (
    <ToastProvider>
      <ApiKeyProvider>
        <ChatsProvider>
          <div className="flex h-dvh">
            <div className="flex min-w-0 flex-1">
              <aside className="hidden w-60 shrink-0 lg:block">
                <Sidebar />
              </aside>
              <div className="flex min-w-0 flex-1 flex-col">
                <TopBar menuOpen={menuOpen} onOpenMenu={() => setMenuOpen(true)} />
                <main
                  ref={mainRef}
                  className="flex-1 overflow-y-auto px-4 pt-12 md:px-8 lg:px-16 lg:pt-20"
                >
                  {/* Pages fill at least the viewport so the message box can sit at the bottom. */}
                  <div className="mx-auto flex min-h-full max-w-[712px] flex-col">
                    <ScrollContainerContext.Provider value={mainRef}>
                      {children}
                    </ScrollContainerContext.Provider>
                  </div>
                </main>
              </div>
            </div>
            <MobileDrawer open={menuOpen} onClose={closeMenu} />
          </div>
          <LeaveWarning />
        </ChatsProvider>
      </ApiKeyProvider>
    </ToastProvider>
  );
}
