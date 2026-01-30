import { Outlet, useRouterState } from "@tanstack/react-router";
import { useEffect } from "react";
import { useIsFetching, useIsMutating } from "@tanstack/react-query";

import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import { useSidebarStore } from "../../store/sidebar.store";
import { useLoaderStore } from "../../store/ui/loader.store";

export default function Layout() {
  const { isExpanded } = useSidebarStore();

  const show = useLoaderStore((s) => s.show);
  const hide = useLoaderStore((s) => s.hide);

  /* 🔹 ROUTE NAVIGATION LOADER */
  const isNavigating = useRouterState({
    select: (s) => s.isLoading,
  });

  /* 🔹 API LOADER */
  const fetching = useIsFetching();
  const mutating = useIsMutating();

  useEffect(() => {
    if (isNavigating || fetching > 0 || mutating > 0) {
      show();
    } else {
      hide();
    }
  }, [isNavigating, fetching, mutating, show, hide]);

  return (
    <div className="flex">
      <Sidebar />

      <div
        className={`
          flex-1 transition-all duration-300
          ml-0
          md:ml-20
          ${isExpanded ? "md:ml-64" : ""}
          lg:ml-64
        `}
      >
        <Navbar />
        <main className="p-4 sm:p-6 bg-gray-50 min-h-screen">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
