import { createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";

export const getRouter = () => {
  const router = createRouter({
    routeTree,
    scrollRestoration: true,
    // Warm a page's code and data as soon as a visitor shows intent to open it.
    defaultPreload: "intent",
  });

  return router;
};
