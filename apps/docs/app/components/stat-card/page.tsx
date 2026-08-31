import { StatCard, StatGrid } from "@tumbati/tola-ui";
import { ActivityIcon, TrendingUpIcon, UsersIcon, WalletIcon } from "lucide-react";

import { Demo, DemoSection } from "../demo";

export default function StatCardPage() {
	return (
		<Demo title="Stat Card" description="The counter tile module dashboards open with.">
			<DemoSection label="Grid">
				<StatGrid className="w-full">
					<StatCard label="Active users" value="2,340" icon={UsersIcon} note="+12% this week" tone="primary" />
					<StatCard label="Revenue" value="$48,290" icon={WalletIcon} tone="success" note="+4.3%" />
					<StatCard label="Errors" value="18" icon={ActivityIcon} tone="critical" note="Needs review" />
					<StatCard label="Uptime" value="99.9%" icon={TrendingUpIcon} tone="warning" />
				</StatGrid>
			</DemoSection>
			<DemoSection label="Loading">
				<StatCard label="Active users" icon={UsersIcon} />
			</DemoSection>
		</Demo>
	);
}
