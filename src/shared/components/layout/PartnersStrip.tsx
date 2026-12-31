import { Container } from "./Container";

type Partner = {
	name: string;
	logo: string;
	/** Omitted when the partner no longer has a working web site. */
	href?: string;
	small?: boolean;
};

const PARTNERS: Partner[] = [
	{
		name: "ARC Centre of Excellence for Mine Site Restoration",
		href: "http://www.miningrestoration.com/index.php",
		logo: "/images/logo_msr.png",
	},
	{
		name: "ARC Centre of Excellence in Plant Energy Biology",
		logo: "/images/logo_cpeb.png",
	},
	{
		name: "Fortescue",
		href: "https://www.fortescue.com/",
		logo: "/images/logo_fmg.png",
	},
	{
		name: "Department of Biodiversity, Conservation and Attractions",
		href: "https://www.dbca.wa.gov.au/",
		logo: "/images/logo_dbca.png",
	},
	{
		name: "Bioplatforms Australia",
		href: "https://bioplatforms.com/about/",
		logo: "/images/logo_bpa.png",
		small: true,
	},
	{
		name: "Curtin University",
		href: "https://www.curtin.edu.au/",
		logo: "/images/logo_curtin.png",
		small: true,
	},
];

/** Project partner logos, each linking to the partner where a site exists. */
export const PartnersStrip = () => (
	<section
		aria-labelledby="partners-heading"
		className="bg-soft py-[2em] medium:py-[4em]"
	>
		<Container>
			<h2 id="partners-heading">Project Members:</h2>
			<div className="text-center">
				{PARTNERS.map((partner) => {
					const logo = (
						<img
							src={partner.logo}
							alt={partner.name}
							className={
								partner.small
									? "m-0 inline h-[60px] pr-[20px]"
									: "m-0 inline h-[80px] pr-[20px]"
							}
						/>
					);
					return partner.href ? (
						<a key={partner.name} href={partner.href} className="inline">
							{logo}
						</a>
					) : (
						<span key={partner.name}>{logo}</span>
					);
				})}
			</div>
		</Container>
	</section>
);
