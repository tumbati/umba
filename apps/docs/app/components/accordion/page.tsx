import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@tumbati/tola-ui";

import { Demo, DemoSection } from "../demo";

const faqs = [
	{ q: "Is it accessible?", a: "Yes. It adheres to the WAI-ARIA design pattern." },
	{ q: "Is it styled?", a: "Yes, with Tola's default tokens — restyle it freely." },
	{ q: "Is it animated?", a: "Yes, height and opacity animate naturally by default." },
];

export default function AccordionPage() {
	return (
		<Demo title="Accordion" description="Collapsible panels, animating height and opacity naturally.">
			<DemoSection label="Default" className="rounded-lg border border-border bg-card px-4">
				<Accordion className="w-full">
					{faqs.map((faq) => (
						<AccordionItem key={faq.q} value={faq.q}>
							<AccordionTrigger>{faq.q}</AccordionTrigger>
							<AccordionContent>{faq.a}</AccordionContent>
						</AccordionItem>
					))}
				</Accordion>
			</DemoSection>
		</Demo>
	);
}
