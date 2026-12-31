import { Button, Card } from "@tumbati/umba-ui";
import { charts, dataTable, stat, timeline } from "../examples/data";
import { dialog } from "../examples/overlays";

export function Dashboard() {
	return (
		<div className="grid min-w-0 grid-cols-1 gap-4">
			<stat.Group />
			<div className="grid min-w-0 grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
				<Card title="Cars by month" description="January to December 2026" actions={<Button size="sm">Export chart</Button>}>
					<charts.Line />
				</Card>
				<Card title="Latest shipment" footer="TMB-2041" actions={<dialog.Default />}>
					<timeline.Default />
				</Card>
			</div>
			<dataTable.Default />
		</div>
	);
}
