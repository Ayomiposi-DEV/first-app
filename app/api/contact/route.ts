import nodemailer from "nodemailer";

export const runtime = "nodejs";

type ContactPayload = {
	name?: string;
	email?: string;
	subject?: string;
	message?: string;
	website?: string;
};

export async function POST(request: Request) {
	let payload: ContactPayload;

	try {
		payload = (await request.json()) as ContactPayload;
	} catch {
		return Response.json({ message: "Invalid request." }, { status: 400 });
	}

	const name = payload.name?.trim() ?? "";
	const email = payload.email?.trim() ?? "";
	const subject = payload.subject?.trim() ?? "";
	const message = payload.message?.trim() ?? "";
	const website = payload.website?.trim() ?? "";

	if (website) {
		return Response.json({ message: "Thank you. Your message has been sent." }, { status: 200 });
	}

	if (name.length < 2 || message.length < 10 || !subject) {
		return Response.json({ message: "Please complete all required fields." }, { status: 400 });
	}

	const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
	if (!emailPattern.test(email)) {
		return Response.json({ message: "Please enter a valid email address." }, { status: 400 });
	}

	const gmailUser = process.env.GMAIL_USER;
	const gmailAppPassword = process.env.GMAIL_APP_PASSWORD;
	const contactRecipient = process.env.CONTACT_RECIPIENT || gmailUser;

	if (!gmailUser || !gmailAppPassword || !contactRecipient) {
		return Response.json({ message: "Email delivery is not configured yet. Please try again later." }, { status: 503 });
	}

	try {
		const transporter = nodemailer.createTransport({
			service: "gmail",
			auth: {
				user: gmailUser,
				pass: gmailAppPassword,
			},
		});

		await transporter.sendMail({
			from: `Website Contact <${gmailUser}>`,
			to: contactRecipient,
			replyTo: email,
			subject: `[Website Inquiry] ${subject} — ${name}`,
			text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\nMessage:\n${message}`,
			html: `
				<div style="font-family:Arial,sans-serif;max-width:640px;color:#263344">
					<h2 style="color:#203653">New website inquiry</h2>
					<p><strong>Name:</strong> ${name.replace(/[<>]/g, "")}</p>
					<p><strong>Email:</strong> ${email}</p>
					<p><strong>Subject:</strong> ${subject}</p>
					<hr style="border:0;border-top:1px solid #d9e3e6" />
					<p style="white-space:pre-wrap;line-height:1.7">${message.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\n/g, "<br>")}</p>
				</div>
			`,
		});

		return Response.json({ message: "Thank you. Your message has been sent successfully." }, { status: 200 });
	} catch (error) {
		console.error("Contact email delivery failed:", error);
		return Response.json({ message: "Your message could not be sent right now. Please try again later." }, { status: 500 });
	}
}
