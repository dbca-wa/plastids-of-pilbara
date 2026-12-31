import { createBrowserRouter, redirect } from "react-router";
import { RootLayout } from "@/shared/components/layout/RootLayout";
import { OLD_PAGE_REDIRECTS, ROUTES } from "@/shared/constants/routes";
import { HomePage } from "@/pages/HomePage";
import { NotFoundPage } from "@/pages/NotFoundPage";

// The data heavy pages load on demand so the home page stays small.
export const router = createBrowserRouter([
	{
		path: "/",
		Component: RootLayout,
		children: [
			{ index: true, Component: HomePage },
			{
				path: ROUTES.SEARCH.slice(1),
				lazy: async () => ({
					Component: (await import("@/pages/SearchPage")).SearchPage,
				}),
			},
			{
				path: ROUTES.EXPLORER.slice(1),
				lazy: async () => ({
					Component: (await import("@/pages/ExplorerPage")).ExplorerPage,
				}),
			},
			{
				path: ROUTES.LEARN.slice(1),
				lazy: async () => ({
					Component: (await import("@/pages/LearnPage")).LearnPage,
				}),
			},
			// Addresses from earlier versions of the site.
			...Object.entries(OLD_PAGE_REDIRECTS).map(([from, to]) => ({
				path: from.slice(1),
				loader: () => redirect(to),
			})),
			{ path: "*", Component: NotFoundPage },
		],
	},
]);
