/**
 * Department footer: Government of Western Australia copyright notice with
 * links to the DBCA accessibility, copyright and privacy pages.
 *
 * Self-contained. It has no imports and uses only default Tailwind CSS
 * utilities, so it can be copied into another React and Tailwind application
 * as it is. Place it after the main content, for example in a column that
 * fills the window height so it sits at the bottom of short pages.
 *
 * The background is #212529 unless the application defines the CSS variable
 * --app-bar-bg, so it can follow the header colour.
 */

const FOOTER_LINKS = [
	{ label: "Accessibility", href: "https://www.dbca.wa.gov.au/accessibility" },
	{ label: "Copyright", href: "https://www.dbca.wa.gov.au/copyright" },
	{ label: "Privacy", href: "https://www.dbca.wa.gov.au/privacy" },
] as const;

const LINK_CLASS =
	"inline-flex h-8 shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-md bg-transparent px-3 text-sm font-medium whitespace-nowrap text-slate-200 no-underline underline-offset-4 outline-none hover:underline focus-visible:ring-[3px] focus-visible:ring-white/50";

export const Footer = () => (
	<footer className="mt-3 flex justify-center bg-[var(--app-bar-bg,#212529)] px-8 py-4 text-white">
		<div className="flex flex-col text-center">
			<p className="m-0 pb-2 text-sm text-balance text-slate-300">
				© Government of Western Australia {new Date().getFullYear()}. All rights
				reserved.
			</p>
			<nav aria-label="Policies" className="flex justify-between">
				{FOOTER_LINKS.map((link, index) => (
					<span key={link.href} className="contents">
						{index > 0 && (
							<span aria-hidden className="h-full w-px shrink-0 bg-gray-400" />
						)}
						<a
							href={link.href}
							target="_blank"
							rel="noopener noreferrer"
							className={LINK_CLASS}
						>
							{link.label}
							<span className="sr-only"> (opens in a new tab)</span>
						</a>
					</span>
				))}
			</nav>
		</div>
	</footer>
);
