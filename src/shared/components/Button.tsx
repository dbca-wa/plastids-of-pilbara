import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from "react";
import { Link, type LinkProps } from "react-router";
import { cn } from "@/shared/utils/cn";

type Variant = "default" | "special" | "alt";

interface StyleOptions {
	variant?: Variant;
	big?: boolean;
	/** Minimum width of 12em, used for the large buttons in the banner. */
	wide?: boolean;
}

const VARIANTS: Record<Variant, string> = {
	default: "bg-dark text-white hover:bg-[#232d33] active:bg-[#0f1315]",
	special: "bg-accent text-white hover:bg-accent-light active:bg-accent-dark",
	alt: "bg-transparent text-heading shadow-[inset_0_0_0_1px_var(--color-line)] hover:bg-tint active:bg-[rgb(144_144_144_/_0.2)]",
};

/** Class names for the department's uppercase, rounded button style. */
const buttonClass = ({ variant = "default", big, wide }: StyleOptions = {}) =>
	cn(
		"inline-block cursor-pointer rounded-md border-0 text-center align-middle font-light tracking-[0.125em] whitespace-nowrap uppercase no-underline indent-[0.25em] transition-colors duration-200 hover:no-underline",
		big
			? "h-[2.65em] px-0 text-[1.2em] small:px-[1.75em] leading-[2.65em]"
			: "h-[2.85em] px-0 text-[0.9em] small:px-[1.75em] leading-[2.85em]",
		wide && "large:min-w-[12em]",
		VARIANTS[variant],
		// Links and buttons keep white text over the heading colour of the alt style.
		variant !== "alt" && "text-white hover:text-white",
	);

export const ButtonLink = ({
	variant,
	big,
	wide,
	className,
	...props
}: LinkProps & StyleOptions) => (
	<Link
		{...props}
		className={cn(buttonClass({ variant, big, wide }), className)}
	/>
);

export const ExternalButtonLink = ({
	variant,
	big,
	wide,
	className,
	...props
}: AnchorHTMLAttributes<HTMLAnchorElement> & StyleOptions) => (
	<a
		{...props}
		className={cn(buttonClass({ variant, big, wide }), className)}
	/>
);

export const Button = ({
	variant,
	big,
	wide,
	className,
	type = "button",
	...props
}: ButtonHTMLAttributes<HTMLButtonElement> & StyleOptions) => (
	<button
		type={type}
		{...props}
		className={cn(
			buttonClass({ variant, big, wide }),
			"disabled:cursor-default disabled:bg-ink disabled:opacity-25",
			className,
		)}
	/>
);
