import prisma from "../../../lib/prisma";

// GET → Retrieve all messages
export async function GET() {
  const messages = await prisma.message.findMany({
    orderBy: { createdAt: "desc" },
  });
  return new Response(JSON.stringify(messages), { status: 200 });
}

// POST → Add a new message
export async function POST(request) {
  try {
    const body = await request.json();
    console.log("Received data:", body); // Log the incoming data for debugging

    const created = await prisma.message.create({
      data: {
        name: body.name,
        email: body.email,
        phone: body.phone || null,
        company: body.company || null,
        subject: body.subject || null,
        message: body.message,
        contactReason: body.contactReason || null,
      },
    });

    console.log("Message saved:", created); // Log the saved message for debugging
    return new Response(JSON.stringify(created), { status: 201 });
  } catch (error) {
    console.error("Error saving message:", error); // Log the error for debugging
    return new Response(JSON.stringify({ error: "Failed to save message" }), { status: 500 });
  }
}
