import { Button, ImportWizard, PageHeader, toast } from "@tumbati/umba-ui";
import { Link } from "react-router";
import { carFields } from "../examples/capture";
import { Frame } from "./frame";

export default function Import() {
	return (
		<Frame>
			<PageHeader
				breadcrumbs={[{ label: "Cars", render: <Link to="/examples/cars" /> }, { label: "Import" }]}
				title="Import cars"
				description="Add several cars from a CSV file."
				actions={<Button render={<a href="/samples/cars.csv" download />}>Download sample file</Button>}
			/>
			<ImportWizard
				fields={carFields}
				templateName="cars-template.csv"
				onImport={async (records) => {
					await new Promise((resolve) => setTimeout(resolve, 700));
					toast.success(`${records.length} cars imported`);
				}}
				doneAction={
					<Button variant="primary" render={<Link to="/examples/cars" />}>
						View cars
					</Button>
				}
			/>
		</Frame>
	);
}
