import { Link } from "react-router";
import { Section } from "@/shared/components/layout/Section";
import { ROUTES } from "@/shared/constants/routes";

export const NotFoundPage = () => (
	<Section>
		<h2>Page not found</h2>
		<p>
			The page you requested does not exist.{" "}
			<Link to={ROUTES.HOME}>Return to the home page</Link>.
		</p>
	</Section>
);
