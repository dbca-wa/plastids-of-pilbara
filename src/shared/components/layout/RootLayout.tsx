import { Outlet, ScrollRestoration } from "react-router";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { PartnersStrip } from "./PartnersStrip";

export const RootLayout = () => (
	<div className="flex min-h-screen flex-col large:pt-[3em]">
		<Header />
		<main className="flex-1">
			<Outlet />
		</main>
		<PartnersStrip />
		<Footer />
		<ScrollRestoration />
	</div>
);
