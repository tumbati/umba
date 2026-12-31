import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import {
	Banner,
	Board,
	type BoardItem,
	Conversation,
	DateTimePicker,
	DocumentViewer,
	Field,
	Gallery,
	InlineEdit,
	type Message,
	moveItem,
	Notifications,
	readTime,
	SaveBar,
	Scheduler,
	TimePicker,
} from "../src";

const user = userEvent.setup();

describe("Gallery", () => {
	const images = ["Front", "Side", "Seats"].map((alt) => ({ src: `/${alt}.jpg`, alt }));

	it("moves with the buttons, the thumbnails and the arrow keys, and stops at the ends", async () => {
		render(<Gallery label="Photos" images={images} />);
		expect(screen.getByRole("button", { name: "Previous photo" })).toHaveProperty("disabled", true);

		await user.click(screen.getByRole("button", { name: "Next photo" }));
		expect(screen.getByRole("status").textContent).toBe("Photo 2 of 3");

		await user.click(screen.getByRole("button", { name: "Show photo 1, Front" }));
		await user.keyboard("{ArrowRight}{ArrowRight}{ArrowRight}");
		expect(screen.getByRole("status").textContent).toBe("Photo 3 of 3");
	});

	it("opens full screen on the current photo and keeps its place when closed", async () => {
		render(<Gallery label="Photos" images={images} />);
		await user.click(screen.getByRole("button", { name: "View photo 1 in full screen" }));

		const viewer = await screen.findByRole("dialog", { name: "Photos" });
		await user.click(within(viewer).getByRole("button", { name: "Next photo" }));
		await user.click(within(viewer).getByRole("button", { name: "Close" }));

		await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
		expect(screen.getByRole("status").textContent).toBe("Photo 2 of 3");
		await waitFor(() =>
			expect(document.activeElement).toBe(screen.getByRole("button", { name: "View photo 2 in full screen" })),
		);
	});

	it("follows a swipe, and does not take it for a press", () => {
		render(<Gallery label="Photos" images={images} />);
		const photo = screen.getByRole("button", { name: "View photo 1 in full screen" });

		fireEvent.pointerDown(photo, { clientX: 300, button: 0, isPrimary: true });
		fireEvent.pointerMove(photo, { clientX: 200 });
		fireEvent.pointerUp(photo, { clientX: 200 });
		fireEvent.click(photo);

		expect(screen.getByRole("status").textContent).toBe("Photo 2 of 3");
		expect(screen.queryByRole("dialog")).toBeNull();
	});

	it("says so when there are no photos", () => {
		render(<Gallery label="Photos" images={[]} />);
		expect(screen.getByText("No photos available")).toBeTruthy();
	});
});

describe("Banner", () => {
	it("goes away and reports it", async () => {
		const dismiss = vi.fn();
		render(
			<Banner dismissible onDismiss={dismiss}>
				The port is closed.
			</Banner>,
		);

		await user.click(screen.getByRole("button", { name: "Dismiss" }));
		expect(screen.queryByText("The port is closed.")).toBeNull();
		expect(dismiss).toHaveBeenCalledOnce();
	});
});

describe("SaveBar", () => {
	it("appears with changes and submits the form around it", async () => {
		const submit = vi.fn((event: React.FormEvent) => event.preventDefault());
		const form = (open: boolean) => (
			<form onSubmit={submit}>
				<SaveBar open={open} onDiscard={() => {}} />
			</form>
		);
		const { rerender } = render(form(false));
		expect(screen.queryByRole("button")).toBeNull();

		rerender(form(true));
		await user.click(screen.getByRole("button", { name: "Save changes" }));
		expect(submit).toHaveBeenCalledOnce();
	});

	it("asks before the page is left only while there are changes", () => {
		const leave = () => {
			const event = new Event("beforeunload", { cancelable: true });
			window.dispatchEvent(event);
			return event.defaultPrevented;
		};
		const { rerender } = render(<SaveBar open onDiscard={() => {}} />);
		expect(leave()).toBe(true);

		rerender(<SaveBar open={false} onDiscard={() => {}} />);
		expect(leave()).toBe(false);
	});
});

describe("readTime", () => {
	it.each([
		["14:30", "14:30"],
		["1430", "14:30"],
		["930", "09:30"],
		["9", "09:00"],
		["2.30 pm", "14:30"],
		["12am", "00:00"],
		["12 pm", "12:00"],
		["24:00", undefined],
		["9:75", undefined],
		["13pm", undefined],
		["soon", undefined],
	])("reads %s as %s", (typed, time) => {
		expect(readTime(typed)).toBe(time);
	});
});

describe("TimePicker", () => {
	it("accepts typed text and posts 24-hour time", async () => {
		render(
			<form aria-label="Pickup">
				<Field label="Time">
					<TimePicker name="time" clock="12" />
				</Field>
			</form>,
		);

		expect(screen.getByRole("button", { name: "Open the list of times" })).toBeTruthy();
		const input = screen.getByRole("combobox", { name: "Time" });
		await user.type(input, "2pm");
		await user.tab();

		expect(input).toHaveProperty("value", "2:00 pm");
		expect(new FormData(screen.getByRole("form") as HTMLFormElement).get("time")).toBe("14:00");
	});

	it("offers only the times between its limits", async () => {
		const change = vi.fn();
		render(<TimePicker aria-label="Time" min="08:00" max="09:30" step={30} onValueChange={change} />);

		await user.click(screen.getByRole("button", { name: "Open the list of times" }));
		const options = await screen.findAllByRole("option");
		expect(options.map((option) => option.textContent)).toEqual(["08:00", "08:30", "09:00", "09:30"]);

		await user.click(options[2]!);
		expect(change).toHaveBeenLastCalledWith("09:00");
	});
});

describe("DateTimePicker", () => {
	it("stays empty until both parts are filled in", async () => {
		const change = vi.fn();
		render(<DateTimePicker aria-label="Collection" name="at" onValueChange={change} />);

		await user.type(screen.getByRole("textbox", { name: "Collection, date" }), "2027-01-18");
		expect(change).toHaveBeenLastCalledWith("");

		await user.type(screen.getByRole("combobox", { name: "Collection, time" }), "0930");
		expect(change).toHaveBeenLastCalledWith("2027-01-18T09:30");
	});

	it("gives the label of its field to the date and names the time", () => {
		render(
			<Field label="Collection">
				<DateTimePicker defaultValue="2027-01-18T09:30" />
			</Field>,
		);

		expect(screen.getByRole("textbox", { name: "Collection" })).toHaveProperty("value", "18 Jan 2027");
		expect(screen.getByRole("combobox", { name: "Time" })).toHaveProperty("value", "09:30");
	});
});

describe("InlineEdit", () => {
	it("saves with Enter and returns focus to the value", async () => {
		function Name() {
			const [name, setName] = useState("Axio");
			return <InlineEdit label="name" value={name} onSave={setName} />;
		}

		render(<Name />);
		await user.click(screen.getByRole("button", { name: /Axio/ }));
		await user.keyboard("Hilux{Enter}");

		const value = await screen.findByRole("button", { name: /Hilux/ });
		await waitFor(() => expect(document.activeElement).toBe(value));
	});

	it("keeps what was typed when saving fails, and drops it on Escape", async () => {
		render(<InlineEdit label="name" value="Axio" onSave={() => Promise.reject(new Error())} />);
		await user.click(screen.getByRole("button"));
		await user.keyboard("Hilux{Enter}");

		expect((await screen.findByRole("alert")).textContent).toBe("Unable to save the name. Try again.");
		expect(screen.getByRole("textbox")).toHaveProperty("value", "Hilux");

		await user.type(screen.getByRole("textbox"), "{Escape}");
		expect(screen.getByRole("button", { name: /Axio/ })).toBeTruthy();
	});

	it("refuses a value that is not valid", async () => {
		const save = vi.fn();
		render(<InlineEdit label="name" value="Axio" onSave={save} validate={(next) => (next ? null : "Enter a name.")} />);
		await user.click(screen.getByRole("button"));
		await user.clear(screen.getByRole("textbox"));
		await user.keyboard("{Enter}");

		expect(screen.getByRole("alert").textContent).toBe("Enter a name.");
		expect(save).not.toHaveBeenCalled();
	});
});

describe("Notifications", () => {
	it("counts what is unread, and closes once one is chosen", async () => {
		const select = vi.fn();
		const items = [
			{ id: "1", title: "Axio cleared", unread: true },
			{ id: "2", title: "Duty paid" },
		];
		render(<Notifications items={items} onSelect={select} />);

		await user.click(screen.getByRole("button", { name: "Notifications, 1 unread" }));
		await user.click(await screen.findByRole("button", { name: /Axio cleared/ }));

		expect(select).toHaveBeenCalledWith(items[0]);
		await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
	});
});

describe("Conversation", () => {
	const messages: Message[] = [
		{ id: "1", from: { name: "Grace" }, body: "Has it left?", day: "Today" },
		{ id: "2", from: { name: "Amara" }, mine: true, body: "Yes", day: "Today", status: "failed" },
	];

	it("sends with Enter, starts a line with Shift and Enter, and clears the box", async () => {
		const send = vi.fn();
		render(<Conversation label="Messages" messages={messages} onSend={send} />);
		const box = screen.getByRole("textbox");

		await user.type(box, "One{Shift>}{Enter}{/Shift}Two{Enter}");
		expect(send).toHaveBeenCalledWith({ text: "One\nTwo", files: [] });
		await waitFor(() => expect(box).toHaveProperty("value", ""));
	});

	it("keeps the text when sending fails", async () => {
		render(<Conversation label="Messages" messages={[]} onSend={() => Promise.reject(new Error())} />);
		await user.type(screen.getByRole("textbox"), "Hello{Enter}");

		expect((await screen.findByRole("alert")).textContent).toBe("Unable to send the message. Try again.");
		expect(screen.getByRole("textbox")).toHaveProperty("value", "Hello");
	});

	it("offers to send a failed message again and shows each day once", async () => {
		const retry = vi.fn();
		render(<Conversation label="Messages" messages={messages} onRetry={retry} />);

		await user.click(screen.getByRole("button", { name: "Resend" }));
		expect(retry).toHaveBeenCalledWith(messages[1]);
		expect(screen.getAllByText("Today")).toHaveLength(1);
	});
});

describe("Scheduler", () => {
	const events = [
		{ id: "1", title: "Morning Lily", start: "2027-01-18T09:00" },
		{ id: "2", title: "Inspection", start: "2027-01-30", end: "2027-02-02" },
	];

	it("shows the month, then moves on and changes to the week", async () => {
		const move = vi.fn();
		render(<Scheduler label="Arrivals" events={events} defaultDate="2027-01-18" onDateChange={move} />);
		expect(screen.getByRole("heading", { name: "January 2027" })).toBeTruthy();

		await user.click(screen.getByRole("radio", { name: "Week" }));
		expect(screen.getByRole("heading", { name: "18 to 24 Jan 2027" })).toBeTruthy();

		await user.click(screen.getByRole("button", { name: "Next week" }));
		expect(move).toHaveBeenCalledWith("2027-01-25");
		expect(screen.getByRole("heading", { name: "25 to 31 Jan 2027" })).toBeTruthy();
	});

	it("shows an event on every day it covers", () => {
		render(<Scheduler label="Arrivals" view="week" events={events} date="2027-02-01" />);
		const days = screen.getAllByRole("listitem").filter((day) => within(day).queryAllByText("Inspection").length > 0);
		expect(days).toHaveLength(2);
	});
});

describe("Board", () => {
	const columns = [
		{ id: "sea", label: "At sea" },
		{ id: "port", label: "At port" },
	];
	const cars: BoardItem[] = [
		{ id: "a", column: "sea", name: "Axio" },
		{ id: "b", column: "sea", name: "Demio" },
		{ id: "c", column: "port", name: "Fit" },
	];

	it.each([
		[{ id: "a", column: "port", index: 0 }, "b a:port c"],
		[{ id: "a", column: "port", index: 1 }, "b c a:port"],
		[{ id: "a", column: "sea", index: 1 }, "b c a:sea"],
		[{ id: "b", column: "sea", index: 0 }, "b:sea a c"],
	])("puts a moved item in its place", (move, order) => {
		const written = moveItem(cars, move).map(({ id, column }) => (id === move.id ? `${id}:${column}` : id));
		expect(written.join(" ")).toBe(order);
	});

	it("moves a card from its menu, says so and keeps focus on it", async () => {
		function Cars() {
			const [items, setItems] = useState(cars);
			return <Board label="Cars" columns={columns} items={items} onItemsChange={setItems} renderItem={({ name }) => name} />;
		}

		render(<Cars />);
		await user.click(screen.getByRole("button", { name: "Actions for Axio" }));
		await user.click(await screen.findByRole("menuitem", { name: "At port" }));

		expect(screen.getByRole("status").textContent).toBe("Axio moved to At port, 1 of 2.");
		await waitFor(() => expect(document.activeElement).toBe(screen.getByRole("button", { name: "Actions for Axio" })));
	});

	it("drops a dragged card, and its menu still opens from the keyboard", async () => {
		const change = vi.fn();
		render(<Board label="Cars" columns={columns} items={cars} onItemsChange={change} renderItem={({ name }) => name} />);
		const card = screen.getByText("Axio");

		fireEvent.pointerDown(card, { clientX: 0, clientY: 0, button: 0, pointerType: "mouse" });
		fireEvent.pointerMove(card, { clientX: 0, clientY: 30 });
		fireEvent.pointerUp(card);
		expect(change).toHaveBeenCalledOnce();

		await new Promise((resolve) => setTimeout(resolve));
		screen.getByRole("button", { name: "Actions for Axio" }).focus();
		await user.keyboard("{Enter}");
		expect(await screen.findByRole("menuitem", { name: "At port" })).toBeTruthy();
	});

	it("offers no moves when it cannot be changed", () => {
		render(<Board label="Cars" columns={columns} items={cars} renderItem={({ name }) => name} />);
		expect(screen.queryByRole("button")).toBeNull();
	});
});

describe("DocumentViewer", () => {
	it("shows a picture with zoom, and offers a download when the preview fails", async () => {
		render(<DocumentViewer src="/lading.png" name="lading.png" />);
		await user.click(screen.getByRole("button", { name: "Zoom in" }));
		expect(screen.getByRole("status").textContent).toBe("150%");

		fireEvent.error(screen.getByRole("img"));
		expect(screen.getByText("Preview unavailable")).toBeTruthy();
		expect(screen.getAllByText("Download").at(-1)?.closest("a")?.getAttribute("download")).toBe("lading.png");
	});

	it("reads the kind of file from its name", () => {
		const { container } = render(<DocumentViewer src="/files/71" name="Invoice.PDF" />);
		expect(container.querySelector("iframe")?.getAttribute("src")).toBe("/files/71");
	});
});
