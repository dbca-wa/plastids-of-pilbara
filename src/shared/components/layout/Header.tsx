import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
	faBars,
	faCircleInfo,
	faDatabase,
	faHouse,
	faMagnifyingGlass,
	faXmark,
	type IconDefinition,
} from "@fortawesome/free-solid-svg-icons";
import { ROUTES } from "@/shared/constants/routes";
import { cn } from "@/shared/utils/cn";

const NAV_ITEMS: { label: string; to: string; icon: IconDefinition }[] = [
	{ label: "Sequence Search", to: ROUTES.SEARCH, icon: faMagnifyingGlass },
	{ label: "Data Explorer", to: ROUTES.EXPLORER, icon: faDatabase },
	{ label: "Learn More", to: ROUTES.LEARN, icon: faCircleInfo },
];

/**
 * Fixed top bar on large screens. On smaller screens a menu button opens a
 * slide-out panel with the same links.
 */
export const Header = () => {
	// The page the menu was opened on. Navigating elsewhere closes it.
	const { pathname } = useLocation();
	const [openedOn, setOpenedOn] = useState<string | null>(null);
	const open = openedOn === pathname;

	// Close the panel on Escape.
	useEffect(() => {
		if (!open) return;
		const onKey = (event: KeyboardEvent) => {
			if (event.key === "Escape") setOpenedOn(null);
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [open]);

	return (
		<>
			<header
				id="header"
				className="fixed top-0 left-0 z-[10000] hidden h-[3em] w-full cursor-default bg-[var(--app-bar-bg,#212529)] leading-[3em] text-white shadow-[0_0_0.1em_0_rgba(0,0,0,0.25)] large:block"
			>
				<h1 className="absolute top-0 left-[1.25em] m-0 h-[inherit] p-0 leading-[inherit] font-medium text-white">
					<Link to={ROUTES.HOME} className="text-[1.25em] text-white">
						<FontAwesomeIcon icon={faHouse} size="lg" className="mr-[0.3em]" />
						Home
					</Link>
				</h1>
				<nav
					aria-label="Main"
					className="absolute top-0 right-[1.25em] h-[inherit] leading-[inherit]"
				>
					<ul className="m-0 list-none p-0">
						{NAV_ITEMS.map(({ label, to, icon }) => (
							<li
								key={to}
								className="ml-[2em] inline-block rounded-md pl-0 first:ml-0"
							>
								<NavLink
									to={to}
									className={({ isActive }) =>
										cn(
											"inline-block text-white no-underline transition-colors duration-200 hover:text-accent-on-dark",
											isActive && "text-accent-on-dark",
										)
									}
								>
									<FontAwesomeIcon
										icon={icon}
										size="lg"
										className="mr-[0.3em]"
									/>
									{label}
								</NavLink>
							</li>
						))}
					</ul>
				</nav>
			</header>

			<div className="large:hidden">
				<button
					type="button"
					aria-label={open ? "Close menu" : "Open menu"}
					aria-expanded={open}
					aria-controls="mobile-menu"
					onClick={() => setOpenedOn(open ? null : pathname)}
					className="fixed top-[0.5em] left-[0.5em] z-[10002] flex h-[2em] w-[3.5em] cursor-pointer items-center justify-center rounded-md bg-[rgb(144_149_154_/_0.75)] text-[17px] text-white"
				>
					<FontAwesomeIcon icon={open ? faXmark : faBars} />
				</button>
				{open && (
					<div
						aria-hidden
						className="fixed inset-0 z-[10000] bg-black/30"
						onClick={() => setOpenedOn(null)}
					/>
				)}
				<nav
					id="mobile-menu"
					aria-label="Main"
					className={cn(
						"fixed inset-y-0 left-0 z-[10001] w-[250px] overflow-y-auto bg-dark pt-[3.5em] text-[#c5c7c8] transition-transform duration-300",
						open ? "translate-x-0" : "-translate-x-full",
					)}
					inert={!open}
				>
					<ul className="m-0 list-none px-[1.25em] py-[0.5em]">
						{[
							{ label: "Home", to: ROUTES.HOME },
							...NAV_ITEMS.map(({ label, to }) => ({ label, to })),
						].map(({ label, to }) => (
							<li key={to} className="p-0 first:[&>a]:border-t-0">
								<NavLink
									to={to}
									end
									className="block border-t border-line py-[0.75em] text-white no-underline"
								>
									{label}
								</NavLink>
							</li>
						))}
					</ul>
				</nav>
			</div>
		</>
	);
};
