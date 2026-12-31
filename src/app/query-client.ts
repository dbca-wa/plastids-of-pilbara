import { QueryClient } from "@tanstack/react-query";

/** The datasets are static files, so cached results never go stale in a session. */
export const queryClient = new QueryClient({
	defaultOptions: {
		queries: {
			staleTime: Infinity,
			gcTime: Infinity,
			refetchOnWindowFocus: false,
			retry: 1,
		},
	},
});
