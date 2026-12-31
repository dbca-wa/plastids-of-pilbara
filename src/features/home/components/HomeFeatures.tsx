import { Link } from "react-router";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
	faCircleInfo,
	faDatabase,
	faMagnifyingGlass,
	type IconDefinition,
} from "@fortawesome/free-solid-svg-icons";
import { Box, Section } from "@/shared/components/layout/Section";
import { IMAGES } from "@/shared/constants/assets";
import { ROUTES } from "@/shared/constants/routes";

interface Feature {
	title: string;
	text: string;
	to: string;
	icon: IconDefinition;
}

const FEATURES: Feature[] = [
	{
		title: "DNA Sequence Search",
		text: "Paste a FastA sequence or upload a FastA file to search for the most similar sequence(s) in the database.",
		to: ROUTES.SEARCH,
		icon: faMagnifyingGlass,
	},
	{
		title: "Data Explorer",
		text: "Interactively explore the similarity tree and metadata table for all sequences in the database.",
		to: ROUTES.EXPLORER,
		icon: faDatabase,
	},
	{
		title: "More Information",
		text: "A detailed description of how these data were collected and processed. (Also: citation and download information).",
		to: ROUTES.LEARN,
		icon: faCircleInfo,
	},
];

/** Three boxes linking to the main areas of the site, then the banner credit. */
export const HomeFeatures = () => (
	<>
		<Section id="one">
			<div className="grid grid-cols-1 gap-x-[1.25em] medium:gap-x-[2.5em] large:grid-cols-3 xlarge:gap-x-[4em]">
				{FEATURES.map(({ title, text, to, icon }) => (
					<Box key={title}>
						<Link to={to} className="no-underline">
							<span
								aria-hidden
								className="mb-[1.25em] inline-flex size-[3em] items-center justify-center rounded-full bg-accent text-[2em] text-white shadow-[0_0_0_10px_#fff,0_0_0_11px_rgb(144_144_144_/_0.25)]"
							>
								<FontAwesomeIcon icon={icon} />
							</span>
							<h3 className="underline">{title}</h3>
						</Link>
						<p>{text}</p>
					</Box>
				))}
			</div>
		</Section>
		<section className="py-0 text-center">
			Banner image:{" "}
			<a target="_blank" rel="noreferrer" href={IMAGES.banner}>
				Karijini Escarpment at Wittenoom
			</a>
			&nbsp;by{" "}
			<i>
				<a
					target="_blank"
					rel="noreferrer"
					href="https://science.dpaw.wa.gov.au/people/?sid=118"
				>
					Stephen van Leeuwen
				</a>
			</i>
			. &nbsp;Licensed under{" "}
			<a
				target="_blank"
				rel="noreferrer"
				href="https://creativecommons.org/licenses/by-sa/2.0/"
			>
				CC BY 2.0
			</a>
		</section>
	</>
);
