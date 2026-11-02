import {
  QueryClient,
  defaultShouldDehydrateQuery,
  dehydrate,
  hydrate,
  type DehydratedState,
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
    // Hand the data the server already loaded to the browser, so the first
    // client render matches the server HTML instead of briefly showing the
    // empty "[Official Phone Number]" style placeholders.
    dehydrate: (): Record<string, any> => {
      const state = dehydrate(queryClient, {
        shouldDehydrateQuery: (query) =>
          defaultShouldDehydrateQuery(query) || query.state.status === "pending",
      });
      return { queries: state.queries, mutations: state.mutations };
    },
    hydrate: (dehydrated) => hydrate(queryClient, dehydrated as DehydratedState),
  });

  return router;
};
