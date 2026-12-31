export const ROUTES = {
	HOME: "/",
	SEARCH: "/sequence-search",
	EXPLORER: "/data-explorer",
	LEARN: "/learn-more",
} as const;

/** Addresses used by earlier versions of the site, and where they now live. */
export const OLD_PAGE_REDIRECTS: Record<string, string> = {
	"/index.html": ROUTES.HOME,
	"/sequence_search.html": ROUTES.SEARCH,
	"/data_explorer.html": ROUTES.EXPLORER,
	"/learn_more.html": ROUTES.LEARN,
};
