import { Link } from "react-router";
import { IMAGES } from "@/shared/constants/assets";
import { ROUTES } from "@/shared/constants/routes";
import { APP_VERSION } from "@/shared/constants/version";
import { useSampleStats } from "@/shared/services/data/useSamples";

export const LearnContent = () => {
	const stats = useSampleStats();
	const sampleCount = stats ? stats.sampleCount : "…";
	const speciesCount = stats ? stats.speciesCount : "…";
	return (
		<>
			<section className="text-center">
				<img
					className="mb-[2em] block w-full rounded-md"
					src={IMAGES.hamersley}
					alt=""
				/>
				<p>
					<a target="_blank" rel="noreferrer" href={IMAGES.hamersley}>
						Hamersley Range
					</a>
					&nbsp;by <i>Stephen van Leeuwen</i>. &nbsp;Licensed under{" "}
					<a
						target="_blank"
						rel="noreferrer"
						href="https://creativecommons.org/licenses/by-sa/2.0/"
					>
						CC BY 2.0
					</a>
				</p>
			</section>

			<section>
				<h2>Overview</h2>
				<p>
					This website serves as a warehouse and search interface for{" "}
					{sampleCount} chloroplast genome sequences, collected from native
					plants that grow in the Pilbara region of Western Australia. By
					applying DNA sequencing to the problem of species identification, this
					project aims to improve the accuracy of biosurveys conducted at sites
					in Western Australia whilst also building a valuable data resource for
					scientific analysis related to the unique plants in this region.
				</p>

				<h3>Chloroplasts</h3>
				<p>
					The leaves of plants are enriched for chloroplasts, small organelles
					that carry out photosynthesis and that each contain a full copy of the
					chloroplast genome. The small size of the chloroplast genome, its high
					copy count, and the declining cost of modern DNA sequencing makes the
					chloroplast genome attractive as a DNA barcode for plant
					identification purposes.
				</p>
				<p>
					In certain circumstances, it is not easy for an expert botanist to
					identify a plant specimen with high confidence. For example, it may
					not be possible to obtain seed or flower material to discriminate
					between otherwise highly similar species. Molecular techniques, such
					as DNA sequencing, can highlight very small genetic differences
					between samples to help resolve difficult cases and can also do this
					at scale. Typically, plant identification is conducted by expert
					botanists based on visual characteristics. This is made more difficult
					where species (such as grasses) have few distinguishing features or it
					is outside of flowering time. Consequently, there is increasing
					interest in molecular identification techniques as the capability of
					DNA sequencing technology has advanced rapidly over the last 10 years,
					matched by an equivalent decline in costs.{" "}
				</p>

				<h3>The Pilbara</h3>
				<p>
					The Pilbara region is economically significant as a major source of
					iron ore for global markets. It is also of natural significance,
					recognised as one of fifteen
					<a
						target="_blank"
						rel="noreferrer"
						href="https://www.dcceew.gov.au/search?search_api_fulltext=national+biodiversity+hotspots"
					>
						Australian biodiversity hotspots
					</a>
					, creating a potential conflict between the conservation of flora and
					fauna, and the economic benefits of mining activities. Ideally, both
					objectives are aimed for, optimising resource extraction whilst
					minimising long-term environmental impact.
				</p>

				<p>
					Western Australia's native habitats are protected by the Federal
					Government's{" "}
					<a href="https://www.dcceew.gov.au/environment/epbc/publications">
						<i>
							Environment Protection and Biodiversity Conservation Act 1999
							(EPBC Act)
						</i>
					</a>{" "}
					and by the WA Government's{" "}
					<a href="https://www.legislation.wa.gov.au/legislation/statutes.nsf/main_mrtitle_11727_homepage.html">
						<i>Environmental Protection Act 1986</i>
					</a>
					. As part of the approval process, mining companies submit an{" "}
					<a href="https://www.dcceew.gov.au/environment/epbc/approvals">
						Environmental Assessment
					</a>{" "}
					that describes expected environmental impacts of mining activities and
					the methods that will be used to minimise damage. Mining permits are
					administered at the State level and set out requirements that must be
					adhered to during active mining and post shutdown. Tenement holders
					that fail to comply with the environmental conditions of their
					tenement must pay an{" "}
					<a href="https://www.wa.gov.au/organisation/department-of-mines-petroleum-and-exploration/mining-securities-unconditional-performance-bonds-mineral-resources-mining-act-1978">
						Unconditional Performance Bond
					</a>
					, to be returned upon re-establishment of compliance.
				</p>

				<h3>Project collaborators</h3>
				<ul>
					<li>
						<a href="https://www.fortescue.com/">Fortescue Metals Group Ltd</a>
					</li>
					<li>
						<a href="http://miningrestoration.com/">
							ARC CoE for Mine Site Restoration
						</a>
					</li>
					<li>ARC CoE in Plant Energy Biology</li>
					<li>
						<a href="https://www.dbca.wa.gov.au/">
							WA Department of Parks and Wildlife
						</a>
					</li>
					<li>
						<a href="https://www.agrf.org.au/">
							Australian Genome Research Facility
						</a>
					</li>
					<li>
						<a href="https://bioplatforms.com/about/">Bioplatforms Australia</a>
					</li>
				</ul>

				<p>
					Conducting a comprehensive and accurate biosurvey is essential for the
					compilation of a high quality environmental impact assessment and for
					the design of an appropriate rehabilitation system. Doing this cheaply
					and rapidly can be challenging in a region as remote, expansive and
					climatically harsh as the Pilbara.
				</p>

				<div className="float-left w-1/2 pr-[20px] pb-[20px] text-center">
					<img className="inline w-full rounded-md" src={IMAGES.train} alt="" />
					<br />
					<a
						target="_blank"
						rel="noreferrer"
						href="https://commons.wikimedia.org/wiki/File:Brockman_4_train_6.JPG#/media/File:Brockman_4_train_6.JPG"
					>
						An iron ore train loading at the Brockman 4 mine, Western Australia.
					</a>
					&nbsp;by{" "}
					<i>
						<a
							target="_blank"
							rel="noreferrer"
							href="https://commons.wikimedia.org/wiki/User:Calistemon"
							title="User:Calistemon"
						>
							Calistemon (own work)
						</a>
					</i>
					. &nbsp;Licensed under{" "}
					<a
						target="_blank"
						rel="noreferrer"
						href="https://creativecommons.org/licenses/by-sa/3.0/"
						title="Creative Commons Attribution-Share Alike 3.0"
					>
						CC BY-SA 3.0
					</a>
				</div>

				<p>
					This database includes complete (or nearly complete){" "}
					<a href="https://en.wikipedia.org/wiki/Chloroplast">chloroplast</a>{" "}
					genomes and{" "}
					<a href="https://en.wikipedia.org/wiki/Ribosomal_DNA">rDNA</a>{" "}
					<a href="https://en.wikipedia.org/wiki/Internal_transcribed_spacer">
						ITS
					</a>{" "}
					sequences for plant species found on mining tenures in the Pilbara
					region. To date, {sampleCount} samples have been sequenced, comprising{" "}
					{speciesCount} species. Data for these can be viewed and downloaded at
					the <Link to={ROUTES.EXPLORER}>data explorer</Link> section of this
					website.
				</p>
			</section>

			<hr className="major" />

			<section>
				<h2>Technical Methods</h2>

				<h3>Specimen Selection</h3>

				<p>
					In consultation with taxonomic and identification specialists at the{" "}
					<a href="https://www.dbca.wa.gov.au/science/wa-herbarium">
						Western Australian Herbarium
					</a>
					, plant samples were assigned an initial identification, linked to
					metadata and selected for sequencing according to the following
					criteria:
				</p>
				<ol>
					<li>
						conservation-priority species that occur on mining tenure in the
						Pilbara that are difficult to identify
					</li>
					<li>
						for each represented family, all other species that occur on mining
						tenure in the Pilbara
					</li>
					<li>
						off-tenure species from the Pilbara to increase breadth of taxonomic
						coverage
					</li>
					<li>quality, quantity and recency of sample</li>
				</ol>
				<hr className="major" />

				<h3>DNA Extraction</h3>
				<ol>
					<li>
						<b>extraction:</b> DNeasy Plant Mini Kit (Qiagen) with slight
						modifications to the manufacturer's protocol.
					</li>
					<li>
						<b>elution:</b> 100 μl of AE buffer.
					</li>
					<li>
						<b>quality control:</b> NanoDrop ND-1000 spectrophotometer (ND-1000;
						Thermo Fisher Scientific).
					</li>
					<li>
						<b>confirmation:</b> gel electrophoresis and QUBIT fluorometric
						quantitation.
					</li>
					<li>
						<b>enhancement:</b> DNA Clean &amp; Concentrator™-5 Kit (Zymo
						Research).
					</li>
				</ol>
				<hr className="major" />

				<h3>DNA Sequencing</h3>
				<p>
					Samples, with a minimum concentration of 1 ng/µl, were sequenced at
					the{" "}
					<a target="_blank" rel="noreferrer" href="https://www.agrf.org.au/">
						Australian Genome Research Facility
					</a>{" "}
					node in Melbourne, Victoria.
				</p>
				<ol>
					<li>
						<b>sonication:</b> Covaris E220 Focused Ultrasonicator (50 µl
						preps).
					</li>
					<li>
						<b>library construction:</b> TruSeq Nano DNA Library kits following
						manufacturer protocol (350bp median insert).
					</li>
					<li>
						<b>library assessment:</b> gel electrophoresis, Agilent D1000
						ScreenTape Assay.
					</li>
					<li>
						<b>library quantification:</b> qPCR, KAPA Library Quantification
						Kits for Illumina.
					</li>
					<li>
						<b>sequencing:</b> Illumina HiSeq 2500, 2x125 bp paired-end, HiSeq
						PE Cluster Kit, v5 and HiSeq SBS Kit, v4 (250 cycles).
					</li>
				</ol>
				<hr className="major" />

				<h3>Chloroplast Genome Assembly</h3>
				<p>
					DNA sequence reads were assembled at the ARC CoE in Plant Energy
					Biology as follows:
				</p>
				<p className="text-center">
					<img
						src={IMAGES.assemblyFigure}
						alt="DNA assembly bioinformatic pipeline"
					/>
				</p>
				<ol>
					<li>
						removed adapter sequences with{" "}
						<a
							href="https://github.com/marcelm/cutadapt"
							target="_blank"
							rel="noreferrer"
						>
							cutadapt
						</a>{" "}
						(v1.9.1).
					</li>
					<li>
						normalized read depth based on k-mer counts using BBNorm (a tool in
						the <a href="https://sourceforge.net/projects/bbmap/">BBMap</a>{" "}
						package), with a k-mer low/high coverage cut-off of 10/500.
					</li>
					<li>
						corrected read errors using{" "}
						<a
							href="https://github.com/ablab/spades"
							target="_blank"
							rel="noreferrer"
						>
							SPAdes
						</a>{" "}
						(v3.6.1).
					</li>
					<li>
						merged overlapping paired-end reads using BBMerge (v8.82), another
						tool in BBMap package.
					</li>
					<li>
						assembled merged reads with{" "}
						<a
							href="https://github.com/dzerbino/velvet/tree/master"
							target="_blank"
							rel="noreferrer"
						>
							Velvet
						</a>{" "}
						(v1.2.10) with k-mer values of 51, 71, 91 and 111, and with low
						coverage cut-off values of 10, 7, 15 and 20. Velvet assembly was
						terminated if assembled contigs of a plastid under one set of
						parameters met the desired criteria for length and k-mer coverage.
					</li>
					<li>
						for each assembly,{" "}
						<a
							href="https://mummer.sourceforge.net/"
							target="_blank"
							rel="noreferrer"
						>
							MUMmer
						</a>{" "}
						(version 3.23) was used to align assembled contigs with all
						sequences in a local database comprising plastid genomes from{" "}
						<a
							href="https://www.ncbi.nlm.nih.gov/genome/organelle/"
							target="_blank"
							rel="noreferrer"
						>
							GenBank
						</a>{" "}
						(1366 organisms) and the newly assembled genomes in this study.
					</li>
					<li>
						for each assembly, the best reference sequence was chosen as that
						which covered the most sequence with the least number of contigs
						based in the alignment.
					</li>
					<li>
						aligned contigs were ordered, oriented and connected directly to be
						a single longer sequence if the assembled plastid sequences
						satisfied the above requirement. Otherwise, Velvet assembly under
						other coverage cut-off and k-mer values could be launched until all
						running rounds for one sample were finished. When quality contigs
						were not yet obtained using the de novo approach ultimately,
						assembly could be switched to reference-guided approach. The best
						pair of a reference and contigs set in all alignments was chosen and
						plastid contigs were connected to be a single sequence.
						Additionally, a new assembler, the{" "}
						<a href="https://git.metabarcoding.org/org-asm/org-asm">
							ORGanelle ASeMbler
						</a>{" "}
						(v b2.2) was used to assemble corrected reads into a single contig
						for all samples.
					</li>
					<li>
						draft genomes were refined by:
						<ol>
							<li>
								filling gaps using{" "}
								<a
									href="https://sourceforge.net/projects/gapfiller/"
									target="_blank"
									rel="noreferrer"
								>
									GapFiller
								</a>{" "}
								(v1.10)
							</li>
							<li>
								mapping the raw reads to the genomes using{" "}
								<a
									href="https://bio-bwa.sourceforge.net/"
									target="_blank"
									rel="noreferrer"
								>
									BWA
								</a>{" "}
								(v0.7.5a-r405)
							</li>
							<li>
								correcting and verifying the assembly with{" "}
								<a href="https://github.com/broadinstitute/pilon">Pilon</a>{" "}
								(v1.16)
							</li>
						</ol>
					</li>
					<li>
						for multiple assemblies of some samples, one assembly containing the
						maximum number of nucleotides supported by reads was kept.
					</li>
					<li>
						the resultant assembly was added to the local database and the
						protocol repeated for the next sample.
					</li>
				</ol>
			</section>
			<p className="mt-[2em] text-[0.9em] text-muted" data-testid="app-version">
				v{APP_VERSION}
			</p>
		</>
	);
};
