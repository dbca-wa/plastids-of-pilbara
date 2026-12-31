import { ButtonLink } from "@/shared/components/Button";
import { IMAGES } from "@/shared/constants/assets";
import { ROUTES } from "@/shared/constants/routes";

/** Full-width photo with the site title and the two main calls to action. */
export const HomeBanner = () => (
	<section
		id="banner"
		style={{ backgroundImage: `url("${IMAGES.banner}")` }}
		className="relative bg-[#666] bg-cover bg-center bg-no-repeat px-[2em] pt-[5em] pb-[4em] text-center text-[#e8e8e8] before:absolute before:inset-0 before:bg-[rgb(64_72_80_/_0.45)] before:content-[''] medium:px-[1em] medium:py-[6em] large:px-0 large:py-[8em] xlarge:py-[9em] xxlarge:py-[14em]"
	>
		<div className="relative z-[1]">
			<h2 className="mb-[0.5em] p-0 text-[2em] leading-[1em] text-white medium:text-[2.5em] xlarge:text-[3.5em]">
				Plastids of the Pilbara
			</h2>
			<p className="mb-[2em] text-[1.25em] medium:text-[1.5em]">
				A database of plastid genomes sequenced from the Pilbara region of
				Western Australia
			</p>
			<ul className="m-0 list-none p-0">
				<li className="block w-full p-0 text-center align-middle small:inline-block small:w-auto small:pr-[1em]">
					<ButtonLink
						to={ROUTES.SEARCH}
						variant="special"
						big
						wide
						className="w-full small:w-auto"
					>
						Search
					</ButtonLink>
				</li>{" "}
				<li className="block w-full p-0 pt-[1em] text-center align-middle small:inline-block small:w-auto small:pt-0">
					<ButtonLink
						to={ROUTES.LEARN}
						variant="alt"
						big
						wide
						className="w-full text-white shadow-[inset_0_0_0_1px_rgb(144_144_144_/_0.75)] hover:bg-[rgb(144_144_144_/_0.275)] active:bg-[rgb(144_144_144_/_0.4)] small:w-auto"
					>
						Learn More
					</ButtonLink>
				</li>
			</ul>
		</div>
	</section>
);
