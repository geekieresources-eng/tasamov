import {
  QueryClient,
  defaultShouldDehydrateQuery,
  dehydrate,
  hydrate,
} from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";

export const getRouter = () => {
  const queryClient = new QueryClient();

  const router = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    defaultPreloadStaleTime: 0,
    // Pass the server's loaded data to the browser so the first client render
    // matches the server HTML instead of briefly showing empty placeholders.
    dehydrate: () => {
      const state = dehydrate(queryClient, {
        shouldDehydrateQuery: (query) =>
          defaultShouldDehydrateQuery(query) || query.state.status === "pending",
      });
      return { queries: state.queries ?? [] };
    },
    hydrate: (dehydrated) => hydrate(queryClient, dehydrated),
  });

  return router;
};
