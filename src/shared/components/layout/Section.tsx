import type { ReactNode } from "react";
import { cn } from "@/shared/utils/cn";
import { Container } from "./Container";

interface SectionProps {
	id?: string;
	/** Rendered across the full width, above the content column. */
	header?: ReactNode;
	children: ReactNode;
	className?: string;
}

/** White content band with the department's generous vertical padding. */
export const Section = ({ id, header, children, className }: SectionProps) => (
	<section
		id={id}
		className={cn(
			"bg-white pt-[3em] pb-[1em] text-ink medium:pt-[4em] medium:pb-[2em] large:pt-[6em] large:pb-[4em]",
			// The main band of a page starts lower and has no bottom padding on phones.
			id === "main" &&
				"pt-[4em] pb-0 medium:pt-[4em] medium:pb-[2em] large:pt-[6em] large:pb-[4em]",
			className,
		)}
	>
		{header}
		<Container>{children}</Container>
	</section>
);

interface PageHeaderProps {
	title: string;
	subtitle?: string;
}

/** Centred page title with a lighter subtitle. */
export const PageHeader = ({ title, subtitle }: PageHeaderProps) => (
	<header className="mx-auto mb-0 w-[90%] text-center medium:mb-[4em] medium:w-auto">
		<h2 className="mb-[1em] text-[1.5em] leading-[1.5em] medium:text-[2em]">
			{title}
		</h2>
		{subtitle && (
			<p className="mt-[-0.5em] mb-[2em] text-[1.25em] leading-[1.5em] text-[#bbb] medium:mt-[-1em] medium:text-[1.5em]">
				{subtitle}
			</p>
		)}
	</header>
);

interface BoxProps {
	children: ReactNode;
	className?: string;
}

/** Outlined, rounded panel. */
export const Box = ({ children, className }: BoxProps) => (
	<section
		className={cn(
			"mb-[2em] rounded-md border border-line px-[2em] py-[3em] text-center [&>:last-child]:mb-0",
			className,
		)}
	>
		{children}
	</section>
);
