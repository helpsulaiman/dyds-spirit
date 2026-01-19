import { NextResponse } from "next/server";

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { name, email, message } = body;

        // Here you would typically send an email (e.g., via Resend, SendGrid) or save to DB
        console.log("Contact Form Submission:", { name, email, message });

        return NextResponse.json({ success: true, message: "Message received" });
    } catch (error) {
        console.error("Contact API Error:", error);
        return NextResponse.json(
            { success: false, message: "Internal Server Error" },
            { status: 500 }
        );
    }
}
