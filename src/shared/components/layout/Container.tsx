import type { ReactNode } from "react";
import { cn } from "@/shared/utils/cn";

interface ContainerProps {
	children: ReactNode;
	className?: string;
}

/** Centred content column whose width steps up with the screen size. */
export const Container = ({ children, className }: ContainerProps) => (
	<div
		className={cn(
			"mx-auto w-[90%] large:w-[960px] xlarge:w-[1200px] xxlarge:w-[1400px]",
			className,
		)}
	>
		{children}
	</div>
);
