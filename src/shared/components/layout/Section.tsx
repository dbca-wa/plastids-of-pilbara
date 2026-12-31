import type { ReactNode } from "react";
import { cn } from "@/shared/utils/cn";
import { Container } from "./Container";

interface SectionProps {
	id?: string;
	children: ReactNode;
	className?: string;
}

/** White content band with the department's generous vertical padding. */
export const Section = ({ id, children, className }: SectionProps) => (
	<section
		id={id}
		className={cn(
			"bg-white py-[3em] pb-[1em] text-ink medium:py-[4em] medium:pb-[2em] large:py-[6em] large:pb-[4em]",
			className,
		)}
	>
		<Container>{children}</Container>
	</section>
);

interface PageHeaderProps {
	title: string;
	subtitle?: string;
}

/** Centred page title with a lighter subtitle. */
export const PageHeader = ({ title, subtitle }: PageHeaderProps) => (
	<header className="mx-auto mb-[4em] w-[90%] text-center medium:w-auto">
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
