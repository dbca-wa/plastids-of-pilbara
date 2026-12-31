import { Outlet, ScrollRestoration } from "react-router";
import { Header } from "./Header";
import { PartnersFooter } from "./PartnersFooter";

export const RootLayout = () => (
	<div className="flex min-h-screen flex-col large:pt-[3em]">
		<Header />
		<main className="flex-1">
			<Outlet />
		</main>
		<PartnersFooter />
		<ScrollRestoration />
	</div>
);
