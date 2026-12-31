import { useEffect, useRef } from "react";
import { Button } from "@/shared/components/Button";
import type { Sample } from "@/shared/types/sample.types";
import { SAMPLE_FIELDS } from "../utils/samples";

interface SampleDialogProps {
	sample: Sample | null;
	onClose: () => void;
}

/** Modal listing everything recorded about one sample. */
export const SampleDialog = ({ sample, onClose }: SampleDialogProps) => {
	const ref = useRef<HTMLDialogElement>(null);

	useEffect(() => {
		const dialog = ref.current;
		if (!dialog) return;
		if (sample && !dialog.open) dialog.showModal();
		if (!sample && dialog.open) dialog.close();
	}, [sample]);

	return (
		<dialog
			ref={ref}
			onClose={onClose}
			onClick={(event) => {
				// A click on the backdrop lands on the dialog element itself.
				if (event.target === ref.current) onClose();
			}}
			aria-labelledby="sample-dialog-title"
			className="m-auto w-[min(34em,92vw)] rounded-md border border-line p-[1.5em] text-ink backdrop:bg-black/40"
		>
			{sample && (
				<>
					<h3 id="sample-dialog-title">Sample {sample.id}</h3>
					<dl className="m-0 mb-[1.5em] grid grid-cols-[max-content_1fr] gap-x-[1.5em] gap-y-[0.25em]">
						{SAMPLE_FIELDS.map(({ key, label }) => (
							<div key={key} className="contents">
								<dt className="font-medium text-heading">{label}</dt>
								<dd className="m-0 break-words">{sample[key] || "\u2014"}</dd>
							</div>
						))}
					</dl>
					<div className="text-right">
						<Button onClick={onClose}>Close</Button>
					</div>
				</>
			)}
		</dialog>
	);
};
