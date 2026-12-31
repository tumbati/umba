"use client";

import { ArrowUp, CircleAlert, FileText, MessagesSquare, Paperclip, X } from "lucide-react";
import { cloneElement, type KeyboardEvent, type ReactElement, type ReactNode, useEffect, useRef, useState } from "react";
import { Avatar } from "./avatar";
import { Button, IconButton } from "./button";
import { cn } from "./cn";
import { EmptyState } from "./empty-state";
import { type FileLimits, fileProblem } from "./file-upload";
import { fieldFrame, focusRing } from "./styles";

export interface Attachment {
	name: string;
	/** Displayed after the name, such as the file size. */
	detail?: string;
	render?: ReactElement<Record<string, unknown>>;
}

export interface Message {
	id: string;
	from: { name: string; src?: string };
	/** Whether the current user sent the message. */
	mine?: boolean;
	body: ReactNode;
	time?: ReactNode;
	/** Displayed once above the first message of each day, such as "Today". */
	day?: string;
	attachments?: readonly Attachment[];
	status?: "sending" | "sent" | "failed";
}

export interface Draft {
	text: string;
	files: File[];
}

const nearEnd = 80;

export function Conversation({
	label,
	messages,
	onSend,
	onRetry,
	attachments = false,
	accept,
	maxSize,
	placeholder = "Write a message",
	empty = "No messages yet",
	className,
}: FileLimits & {
	/** The accessible name, such as "Messages with Grace Mbewe". */
	label: string;
	messages: readonly Message[];
	/** Enables replies. The draft is kept when a returned promise is rejected. */
	onSend?: (draft: Draft) => unknown;
	/** Adds a resend button to messages that failed. */
	onRetry?: (message: Message) => void;
	attachments?: boolean;
	placeholder?: string;
	empty?: ReactNode;
	className?: string;
}) {
	const log = useRef<HTMLDivElement>(null);
	const follow = useRef(true);
	const latest = messages.at(-1);

	useEffect(() => {
		if (log.current && (follow.current || latest?.mine)) {
			log.current.scrollTop = log.current.scrollHeight;
		}
	}, [messages.length, latest?.id]);

	return (
		<section aria-label={label} className={cn("flex min-h-0 w-full flex-col", className)}>
			<div
				ref={log}
				role="log"
				aria-label={label}
				tabIndex={0}
				onScroll={({ currentTarget: { scrollHeight, scrollTop, clientHeight } }) => {
					follow.current = scrollHeight - scrollTop - clientHeight < nearEnd;
				}}
				className={cn("min-h-0 flex-1 overflow-y-auto overscroll-contain p-4", focusRing, "focus-visible:ring-inset")}
			>
				{messages.length === 0 ? (
					<EmptyState icon={<MessagesSquare aria-hidden="true" />} title={empty} />
				) : (
					messages.map((message, index) => {
						const previous = messages[index - 1];
						const newDay = message.day !== undefined && message.day !== previous?.day;
						const grouped = !newDay && previous?.from.name === message.from.name && previous.mine === message.mine;

						return (
							<div key={message.id} className={cn(index > 0 && !newDay && (grouped ? "mt-1" : "mt-4"))}>
								{newDay ? (
									<p className={cn("pb-4 text-center text-xs font-medium text-muted-foreground", index > 0 && "pt-6")}>{message.day}</p>
								) : null}
								<Bubble message={message} grouped={grouped} onRetry={onRetry} />
							</div>
						);
					})
				)}
			</div>
			{onSend ? (
				<Composer
					onSend={async (draft) => {
						follow.current = true;
						await onSend(draft);
					}}
					{...{ attachments, accept, maxSize, placeholder }}
				/>
			) : null}
		</section>
	);
}

function Bubble({
	message,
	grouped,
	onRetry,
}: {
	message: Message;
	grouped: boolean;
	onRetry?: (message: Message) => void;
}) {
	const { from, mine = false, body, time, attachments = [], status } = message;
	const note = status === "sending" ? "Sending" : status === "failed" ? "Not sent" : time;

	return (
		<article className={cn("flex gap-2.5", mine && "flex-row-reverse")}>
			{mine ? null : (
				<span className="w-8 shrink-0">{grouped ? null : <Avatar name={from.name} src={from.src} />}</span>
			)}
			<div className={cn("grid max-w-[85%] min-w-0 gap-1 sm:max-w-[70%]", mine ? "justify-items-end" : "justify-items-start")}>
				<p className={cn("text-xs font-medium", (grouped || mine) && "sr-only")}>{mine ? "You" : from.name}</p>
				{body ? (
					<div
						className={cn(
							"min-w-0 max-w-full rounded-xl px-3 py-2 text-sm break-words whitespace-pre-wrap",
							mine ? "rounded-tr-sm bg-primary text-primary-foreground" : "rounded-tl-sm bg-muted text-foreground",
							status === "sending" && "opacity-70",
						)}
					>
						{body}
					</div>
				) : null}
				{attachments.map((file) => (
					<AttachedFile key={file.name} {...file} />
				))}
				{note ? (
					<div className={cn("flex items-center gap-1.5 text-xs text-muted-foreground", status === "failed" && "text-destructive")}>
						{status === "failed" ? <CircleAlert aria-hidden="true" className="size-3.5" /> : null}
						{note}
						{status === "failed" && onRetry ? (
							<Button size="sm" variant="ghost" onClick={() => onRetry(message)}>
								Resend
							</Button>
						) : null}
					</div>
				) : null}
			</div>
		</article>
	);
}

function AttachedFile({ name, detail, render = <span /> }: Attachment) {
	return cloneElement(
		render,
		{
			className: cn(
				"flex max-w-full items-center gap-2 rounded-lg bg-card px-3 py-2 text-ui font-medium shadow-raised [a&]:transition-colors [a&]:hover:bg-accent",
				focusRing,
			),
		},
		<FileText aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />,
		<span className="min-w-0 truncate">{name}</span>,
		detail ? <span className="shrink-0 font-normal text-muted-foreground">{detail}</span> : null,
	);
}

function Composer({
	onSend,
	attachments,
	accept,
	maxSize,
	placeholder,
}: FileLimits & { onSend: (draft: Draft) => Promise<unknown>; attachments: boolean; placeholder: string }) {
	const picker = useRef<HTMLInputElement>(null);
	const [text, setText] = useState("");
	const [files, setFiles] = useState<File[]>([]);
	const [problem, setProblem] = useState<string | null>(null);
	const [sending, setSending] = useState(false);
	const ready = !sending && (text.trim() !== "" || files.length > 0);

	function attach(chosen: File[]) {
		setProblem(chosen.map((file) => fileProblem(file, { accept, maxSize })).find((found) => found !== null) ?? null);
		setFiles([...files, ...chosen.filter((file) => fileProblem(file, { accept, maxSize }) === null)]);
	}

	async function send() {
		if (!ready) {
			return;
		}

		setSending(true);
		setProblem(null);

		try {
			await onSend({ text: text.trim(), files });
			setText("");
			setFiles([]);
		} catch {
			setProblem("Unable to send the message. Try again.");
		} finally {
			setSending(false);
		}
	}

	function press(event: KeyboardEvent) {
		const typing = event.shiftKey || event.nativeEvent.isComposing || window.matchMedia?.("(pointer: coarse)").matches;

		if (event.key === "Enter" && !typing) {
			event.preventDefault();
			send();
		}
	}

	return (
		<div className="grid shrink-0 gap-2 border-t p-3">
			{problem ? (
				<p role="alert" className="px-1 text-ui text-destructive">
					{problem}
				</p>
			) : null}
			<div className={cn(fieldFrame, "grid gap-1 p-1.5")}>
				{files.length > 0 ? (
					<ul className="flex flex-wrap gap-1.5 p-1">
						{files.map((file, index) => (
							<li
								key={`${file.name}-${file.lastModified}-${index}`}
								className="flex max-w-full items-center gap-1 rounded-md bg-muted py-0.5 pr-0.5 pl-2 text-ui"
							>
								<span className="min-w-0 truncate">{file.name}</span>
								<IconButton
									size="sm"
									label={`Remove ${file.name}`}
									disabled={sending}
									onClick={() => setFiles(files.filter((_, at) => at !== index))}
								>
									<X aria-hidden="true" />
								</IconButton>
							</li>
						))}
					</ul>
				) : null}
				<textarea
					rows={1}
					aria-label={placeholder}
					placeholder={placeholder}
					readOnly={sending}
					value={text}
					onChange={(event) => setText(event.target.value)}
					onKeyDown={press}
					className="field-sizing-content max-h-40 min-h-8 resize-none bg-transparent px-2 py-1.5 outline-none placeholder:text-muted-foreground"
				/>
				<div className="flex items-center justify-between">
					{attachments ? (
						<>
							<input
								ref={picker}
								type="file"
								multiple
								tabIndex={-1}
								aria-hidden="true"
								className="sr-only"
								accept={accept?.join(",")}
								onChange={(event) => {
									attach(Array.from(event.target.files ?? []));
									event.target.value = "";
								}}
							/>
							<IconButton size="sm" label="Attach files" disabled={sending} onClick={() => picker.current?.click()}>
								<Paperclip aria-hidden="true" />
							</IconButton>
						</>
					) : (
						<span />
					)}
					<IconButton size="sm" variant="primary" label="Send message" disabled={!ready} loading={sending} onClick={send}>
						<ArrowUp aria-hidden="true" />
					</IconButton>
				</div>
			</div>
		</div>
	);
}
