import { LearnContent } from "@/features/learn/components/LearnContent";
import { PageHeader, Section } from "@/shared/components/layout/Section";

export const LearnPage = () => (
	<Section
		id="main"
		header={
			<PageHeader
				title="Plastids of the Pilbara"
				subtitle="Information about the database"
			/>
		}
	>
		<LearnContent />
	</Section>
);
