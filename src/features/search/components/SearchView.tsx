import { useRef, useState, type ChangeEvent } from "react";
import { Button, ButtonLink } from "@/shared/components/Button";
import { PageHeader, Section } from "@/shared/components/layout/Section";
import { ROUTES } from "@/shared/constants/routes";
import { useSamples } from "@/shared/services/data/useSamples";
import { useSequenceSearch } from "../hooks/useSequenceSearch";
import { MIN_QUERY_LENGTH } from "../utils/kmer-search";
import { MAX_SEQUENCE_LENGTH, parseSequenceInput } from "../utils/sequence";
import { SearchResults } from "./SearchResults";

type Notice = { kind: "error" | "info"; text: string } | null;

const GUIDELINES = [
	"only one sequence may be submitted at a time",
	"if the first non-whitespace letter is a '>' character then the sequence will be processed as a FastA formatted sequence",
	"FastA sequences may have any number of lines for the sequence, but the header must be on a single line",
	"search is not case sensitive (lower case letters will be treated as if they are upper case)",
	"DNA bases that are not A|T|C|G will be treated as N",
	"if the sequence is not FastA, all lines will be trimmed and concatenated for a single sequence",
	`sequence size is limited to ${MAX_SEQUENCE_LENGTH >= 1_000_000 ? "1 million" : MAX_SEQUENCE_LENGTH} characters`,
	`the sequence must be at least ${MIN_QUERY_LENGTH} bases long`,
	"both strands are searched, so a reverse complement finds the same matches",
	"the ten most similar sequences in the database are listed, best first",
];

/** Sequence entry form: paste or upload a sequence and check it before searching. */
export const SearchView = () => {
	const { data: samples } = useSamples();
	const [text, setText] = useState("");
	const [notice, setNotice] = useState<Notice>(null);
	const { state, search } = useSequenceSearch();
	const fileInput = useRef<HTMLInputElement>(null);

	const handleFile = async (event: ChangeEvent<HTMLInputElement>) => {
		const file = event.target.files?.[0];
		event.target.value = "";
		if (!file) return;
		if (file.size > MAX_SEQUENCE_LENGTH * 2) {
			setNotice({ kind: "error", text: "That file is too large." });
			return;
		}
		setText(await file.text());
		setNotice(null);
	};

	const submit = () => {
		const result = parseSequenceInput(text);
		if (!result.ok) {
			setNotice({ kind: "error", text: result.error });
			return;
		}
		if (result.value.sequence.length < MIN_QUERY_LENGTH) {
			setNotice({
				kind: "error",
				text: `The sequence is too short to search. Use at least ${MIN_QUERY_LENGTH} bases.`,
			});
			return;
		}
		setNotice(null);
		search(result.value.sequence);
	};
	const busy = state.status === "downloading" || state.status === "searching";
	const progress =
		state.status === "downloading"
			? state.loadedBytes > 0
				? `Loading the sequence database (${(state.loadedBytes / 1_048_576).toFixed(0)} MB)…`
				: "Loading the sequence database…"
			: state.status === "searching"
				? "Searching…"
				: null;

	return (
		<Section
			id="main"
			header={
				<PageHeader
					title="Sequence Search"
					subtitle="Submit a plastid DNA sequence to search for the most similar sequence in the database."
				/>
			}
		>
			<div className="grid grid-cols-1 gap-x-[2.5em] large:grid-cols-12 xlarge:gap-x-[4em]">
				<div className="large:col-span-4">
					<section>
						<h3>Pilbara Sequences</h3>
						<p>
							There are currently {samples ? samples.length : "…"} sequences in
							the database. To find out more about where biological samples were
							sourced from, how samples were prepared and assembled, and how
							data were prepared, click below:
						</p>
						<ul className="m-0 mb-[2em] list-none p-0">
							<li className="block w-full p-0 text-center align-middle small:inline-block small:w-auto">
								<ButtonLink
									to={ROUTES.LEARN}
									variant="alt"
									className="w-full small:w-auto"
								>
									Learn More
								</ButtonLink>
							</li>
						</ul>
					</section>
				</div>
				<div className="order-first large:order-none large:col-span-8">
					<section>
						<p>
							<label htmlFor="sequence-input" className="sr-only">
								Sequence
							</label>
							<textarea
								id="sequence-input"
								value={text}
								onChange={(event) => setText(event.target.value)}
								className="min-h-[200px] resize-y"
							/>
						</p>
						<p className="text-center">
							<input
								ref={fileInput}
								type="file"
								accept=".fa,.fas,.fasta,.txt,text/plain"
								onChange={handleFile}
								className="hidden"
								aria-label="Sequence file"
							/>
							<Button onClick={() => fileInput.current?.click()}>
								Upload File
							</Button>
							&nbsp;OR&nbsp;
							<Button onClick={submit} disabled={busy}>
								Submit Sequence
							</Button>
						</p>
						{progress && (
							<p role="status" className="text-center">
								{progress}
							</p>
						)}
						{state.status === "error" && (
							<p role="alert" className="text-center text-[#b3261e]">
								{state.message}
							</p>
						)}
						{notice && (
							<p
								role={notice.kind === "error" ? "alert" : "status"}
								className={
									notice.kind === "error"
										? "text-center text-[#b3261e]"
										: "text-center"
								}
							>
								{notice.text}
							</p>
						)}
						{state.status === "done" && samples && (
							<SearchResults
								outcome={state.outcome}
								bases={state.bases}
								samples={samples}
							/>
						)}
						<h4>Search guidelines</h4>
						<ul>
							{GUIDELINES.map((line) => (
								<li key={line}>{line}</li>
							))}
						</ul>
					</section>
				</div>
			</div>
		</Section>
	);
};
