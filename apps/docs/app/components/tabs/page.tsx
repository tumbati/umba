import { Tabs, TabsContent, TabsList, TabsTrigger } from "@tumbati/tola-ui";

import { Demo, DemoSection } from "../demo";

export default function TabsPage() {
	return (
		<Demo title="Tabs" description="Switch between views. The active indicator slides via a shared layoutId.">
			<DemoSection label="Default (pill indicator)">
				<Tabs defaultValue="account" className="w-full max-w-sm">
					<TabsList>
						<TabsTrigger value="account">Account</TabsTrigger>
						<TabsTrigger value="password">Password</TabsTrigger>
						<TabsTrigger value="team">Team</TabsTrigger>
					</TabsList>
					<TabsContent value="account" className="text-muted-foreground text-sm">
						Update your account details.
					</TabsContent>
					<TabsContent value="password" className="text-muted-foreground text-sm">
						Change your password.
					</TabsContent>
					<TabsContent value="team" className="text-muted-foreground text-sm">
						Manage team members.
					</TabsContent>
				</Tabs>
			</DemoSection>
			<DemoSection label="Line variant (underline indicator)">
				<Tabs defaultValue="overview" className="w-full max-w-sm">
					<TabsList variant="line">
						<TabsTrigger value="overview">Overview</TabsTrigger>
						<TabsTrigger value="analytics">Analytics</TabsTrigger>
						<TabsTrigger value="reports">Reports</TabsTrigger>
					</TabsList>
					<TabsContent value="overview" className="text-muted-foreground text-sm">
						A summary of recent activity.
					</TabsContent>
					<TabsContent value="analytics" className="text-muted-foreground text-sm">
						Traffic and usage over time.
					</TabsContent>
					<TabsContent value="reports" className="text-muted-foreground text-sm">
						Generated reports for this period.
					</TabsContent>
				</Tabs>
			</DemoSection>
		</Demo>
	);
}
