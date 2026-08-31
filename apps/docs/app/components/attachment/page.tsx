import {
	Attachment,
	AttachmentAction,
	AttachmentActions,
	AttachmentContent,
	AttachmentDescription,
	AttachmentGroup,
	AttachmentMedia,
	AttachmentTitle,
} from "@tumbati/tola-ui";
import { FileTextIcon, XIcon } from "lucide-react";

import { Demo, DemoSection } from "../demo";

export default function AttachmentPage() {
	return (
		<Demo title="Attachment" description="A file chip, for uploads and message attachments.">
			<DemoSection label="States">
				<AttachmentGroup>
					<Attachment>
						<AttachmentMedia>
							<FileTextIcon />
						</AttachmentMedia>
						<AttachmentContent>
							<AttachmentTitle>Quarterly-report.pdf</AttachmentTitle>
							<AttachmentDescription>1.2 MB</AttachmentDescription>
						</AttachmentContent>
						<AttachmentActions>
							<AttachmentAction>
								<XIcon />
							</AttachmentAction>
						</AttachmentActions>
					</Attachment>
					<Attachment state="uploading">
						<AttachmentMedia>
							<FileTextIcon />
						</AttachmentMedia>
						<AttachmentContent>
							<AttachmentTitle>Uploading…</AttachmentTitle>
							<AttachmentDescription>640 KB of 1.2 MB</AttachmentDescription>
						</AttachmentContent>
					</Attachment>
					<Attachment state="error">
						<AttachmentMedia>
							<FileTextIcon />
						</AttachmentMedia>
						<AttachmentContent>
							<AttachmentTitle>Failed upload</AttachmentTitle>
							<AttachmentDescription>Network error</AttachmentDescription>
						</AttachmentContent>
					</Attachment>
				</AttachmentGroup>
			</DemoSection>
		</Demo>
	);
}
