export const loadHomePage = () => import("../pages/Home");
export const loadProjectsPage = () => import("../pages/Projects");
export const loadAboutPage = () => import("../pages/About");

export const ROUTE_PRELOADERS: Record<string, () => Promise<unknown>> = {
  "/": loadHomePage,
  "/projects": loadProjectsPage,
  "/about": loadAboutPage,
};

export function preloadAllRoutes() {
  Object.values(ROUTE_PRELOADERS).forEach((preload) => {
    void preload();
  });
}
