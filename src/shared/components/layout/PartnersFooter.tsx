import { Container } from "./Container";

const PARTNERS = [
	{
		name: "ARC Centre of Excellence for Mine Site Restoration",
		href: "http://www.miningrestoration.com/index.php",
		logo: "/images/logo_msr.png",
	},
	{
		name: "ARC Centre of Excellence in Plant Energy Biology",
		href: "http://www.plantenergy.uwa.edu.au",
		logo: "/images/logo_cpeb.png",
	},
	{
		name: "Fortescue Metals Group",
		href: "http://fmgl.com.au/about-fortescue/company-overview/",
		logo: "/images/logo_fmg.png",
	},
	{
		name: "Department of Parks and Wildlife",
		href: "https://www.dpaw.wa.gov.au",
		logo: "/images/logo_dpaw.gif",
	},
	{
		name: "Bioplatforms Australia",
		href: "http://www.bioplatforms.com/about-us/",
		logo: "/images/logo_bpa.png",
		small: true,
	},
	{
		name: "Curtin University",
		href: "http://www.curtin.edu.au/",
		logo: "/images/logo_curtin.png",
		small: true,
	},
];

/** Project partners, then the copyright lines. */
export const PartnersFooter = () => (
	<footer
		id="footer"
		className="bg-soft py-[2em] medium:py-[4em] xxlarge:pb-[6em]"
	>
		<Container>
			<h2>Project Members:</h2>
			<div className="text-center">
				{PARTNERS.map((partner) => (
					<a key={partner.name} href={partner.href} className="inline">
						<img
							src={partner.logo}
							alt={partner.name}
							className={
								partner.small
									? "m-0 inline h-[60px] pr-[20px]"
									: "m-0 inline h-[80px] pr-[20px]"
							}
						/>
					</a>
				))}
			</div>
			<ul className="m-0 mt-[2em] list-none p-0 text-center text-[0.9em] text-[#bbb]">
				<li className="inline-block list-none p-0">
					&copy; (2017) Julian Tonti-Filippini. All rights reserved.
				</li>
				<li className="ml-[1.5em] inline-block list-none border-l border-line pl-[1.5em]">
					Design: <a href="http://templated.co">ION by TEMPLATED</a> Creative
					Commons Attribution 3.0 license (templated.co/license)
				</li>
			</ul>
		</Container>
	</footer>
);
