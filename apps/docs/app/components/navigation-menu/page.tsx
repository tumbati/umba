import {
	NavigationMenu,
	NavigationMenuContent,
	NavigationMenuItem,
	NavigationMenuLink,
	NavigationMenuList,
	NavigationMenuTrigger,
} from "@tumbati/tola-ui";

import { Demo, DemoSection } from "../demo";

export default function NavigationMenuPage() {
	return (
		<Demo title="Navigation Menu" description="A menu for site-level navigation, with flyout content.">
			<DemoSection label="Default">
				<NavigationMenu>
					<NavigationMenuList>
						<NavigationMenuItem>
							<NavigationMenuTrigger>Product</NavigationMenuTrigger>
							<NavigationMenuContent>
								<ul className="grid w-56 gap-1 p-2">
									<li>
										<NavigationMenuLink href="#">Components</NavigationMenuLink>
									</li>
									<li>
										<NavigationMenuLink href="#">Templates</NavigationMenuLink>
									</li>
									<li>
										<NavigationMenuLink href="#">Themes</NavigationMenuLink>
									</li>
								</ul>
							</NavigationMenuContent>
						</NavigationMenuItem>
						<NavigationMenuItem>
							<NavigationMenuLink href="#">Docs</NavigationMenuLink>
						</NavigationMenuItem>
						<NavigationMenuItem>
							<NavigationMenuLink href="#">Pricing</NavigationMenuLink>
						</NavigationMenuItem>
					</NavigationMenuList>
				</NavigationMenu>
			</DemoSection>
		</Demo>
	);
}
