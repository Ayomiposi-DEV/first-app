"use client";

import { FormEvent, useState } from "react";
import { CheckCircle2, LoaderCircle, Send } from "lucide-react";

export default function ContactForm() {
	const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
	const [message, setMessage] = useState("");

	async function handleSubmit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();

		const form = event.currentTarget;
		const formData = new FormData(form);
		const payload = {
			name: String(formData.get("name") ?? "").trim(),
			email: String(formData.get("email") ?? "").trim(),
			subject: String(formData.get("subject") ?? "").trim(),
			message: String(formData.get("message") ?? "").trim(),
			website: String(formData.get("website") ?? "").trim(),
		};

		setStatus("sending");
		setMessage("");

		try {
			const response = await fetch("/api/contact", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify(payload),
			});
			const data = (await response.json()) as { message?: string };

			if (!response.ok) {
				throw new Error(data.message || "Your message could not be sent.");
			}

			setStatus("success");
			setMessage(data.message || "Thank you. Your message has been sent.");
			form.reset();
		} catch (error) {
			setStatus("error");
			setMessage(error instanceof Error ? error.message : "Your message could not be sent.");
		}
	}

	const fieldClass =
		"mt-2 w-full rounded-xl border border-[#203653]/15 bg-[#f8faf9] px-4 py-3.5 text-sm text-[#263344] outline-none transition placeholder:text-[#596777]/60 focus:border-[#277c7a] focus:ring-4 focus:ring-[#277c7a]/10";

	return (
		<form onSubmit={handleSubmit} className="grid gap-5">
			<div className="grid gap-5 sm:grid-cols-2">
				<div>
					<label htmlFor="name" className="text-xs font-bold tracking-[0.08em] text-[#203653] uppercase">
						Your name *
					</label>
					<input
						id="name"
						name="name"
						type="text"
						required
						minLength={2}
						placeholder="e.g. Dr. Jane Smith"
						className={fieldClass}
					/>
				</div>
				<div>
					<label htmlFor="email" className="text-xs font-bold tracking-[0.08em] text-[#203653] uppercase">
						Email address *
					</label>
					<input
						id="email"
						name="email"
						type="email"
						required
						placeholder="e.g. jane@institution.edu"
						className={fieldClass}
					/>
				</div>
			</div>

			<div>
				<label htmlFor="subject" className="text-xs font-bold tracking-[0.08em] text-[#203653] uppercase">
					Subject / topic *
				</label>
				<select id="subject" name="subject" required defaultValue="" className={fieldClass}>
					<option value="" disabled>
						Select an inquiry category...
					</option>
					<option value="Keynote / Speaking Request">Keynote / Speaking Request</option>
					<option value="Academic Collaboration / Research">Academic Collaboration / Research</option>
					<option value="Doula Consultation / Birthwork">Doula Consultation / Birthwork</option>
					<option value="Media / Interview Request">Media / Interview Request</option>
					<option value="Other Inquiries">Other Inquiries</option>
				</select>
			</div>

			<div>
				<label htmlFor="message" className="text-xs font-bold tracking-[0.08em] text-[#203653] uppercase">
					Message *
				</label>
				<textarea
					id="message"
					name="message"
					required
					minLength={10}
					rows={6}
					placeholder="Please detail your request, prospective dates, or collaboration goals..."
					className={`${fieldClass} resize-y`}
				/>
			</div>

			<div className="hidden" aria-hidden="true">
				<label htmlFor="website">Website</label>
				<input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
			</div>

			<button
				type="submit"
				disabled={status === "sending"}
				className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#d2a64a] px-6 py-3 text-sm font-bold text-[#14263d] transition hover:-translate-y-0.5 hover:bg-[#f0c96f] disabled:cursor-wait disabled:opacity-70">
				{status === "sending" ? (
					<LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" />
				) : status === "success" ? (
					<CheckCircle2 className="h-4 w-4" aria-hidden="true" />
				) : (
					<Send className="h-4 w-4" aria-hidden="true" />
				)}
				{status === "sending" ? "Sending..." : status === "success" ? "Message sent" : "Send message"}
			</button>

			{message && (
				<p
					role="status"
					className={`rounded-xl px-4 py-3 text-sm ${status === "success" ? "bg-[#277c7a]/10 text-[#1e625f]" : "bg-[#a94f5c]/10 text-[#873d48]"}`}>
					{message}
				</p>
			)}
		</form>
	);
}
