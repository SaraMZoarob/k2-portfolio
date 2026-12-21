import { Resend } from 'resend';
import { z } from 'zod';

const recipient = 'ksquared.production.house@gmail.com';
const maxRequestBytes = 16_384;

const contactSchema = z.object({
  name: z.string().trim().min(1).max(100),
  email: z.string().trim().email().max(254),
  phone: z.string().trim().max(40).optional(),
  subject: z
    .string()
    .trim()
    .min(1)
    .max(150)
    .refine((value) => !/[\r\n]/.test(value)),
  message: z.string().trim().min(1).max(5000),
});

export async function POST(request: Request) {
  if (!request.headers.get('content-type')?.includes('application/json')) {
    return Response.json(
      { error: 'Request must use JSON.' },
      { status: 415 },
    );
  }

  const contentLength = Number(request.headers.get('content-length'));
  if (Number.isFinite(contentLength) && contentLength > maxRequestBytes) {
    return Response.json({ error: 'Request is too large.' }, { status: 413 });
  }

  const rawBody = await request.text();
  if (new TextEncoder().encode(rawBody).byteLength > maxRequestBytes) {
    return Response.json({ error: 'Request is too large.' }, { status: 413 });
  }

  let body: unknown;
  try {
    body = JSON.parse(rawBody);
  } catch {
    return Response.json({ error: 'Request body is not valid JSON.' }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return Response.json(
      { error: 'Please check the form fields and try again.' },
      { status: 400 },
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  if (!apiKey || !from) {
    console.error('Contact email is not configured. Set RESEND_API_KEY and RESEND_FROM_EMAIL.');
    return Response.json(
      { error: 'Email is not configured. Please contact us by email instead.' },
      { status: 500 },
    );
  }

  const resend = new Resend(apiKey);
  try {
    const { data, error } = await resend.emails.send({
      from,
      to: recipient,
      replyTo: parsed.data.email,
      subject: `Website inquiry: ${parsed.data.subject}`,
      text: [
        `Name: ${parsed.data.name}`,
        `Email: ${parsed.data.email}`,
        ...(parsed.data.phone ? [`Phone: ${parsed.data.phone}`] : []),
        '',
        parsed.data.message,
      ].join('\n'),
    });

    if (error) {
      console.error('Resend contact email failed:', error.message);
      return Response.json(
        { error: 'Your message could not be sent. Please try again later.' },
        { status: 502 },
      );
    }

    if (!data?.id) {
      console.error('Resend did not return an email id for the contact message.');
      return Response.json(
        { error: 'Your message could not be sent. Please try again later.' },
        { status: 502 },
      );
    }

    return Response.json({ success: true });
  } catch (error) {
    console.error(
      'Resend contact email request failed:',
      error instanceof Error ? error.message : 'Unknown error',
    );
    return Response.json(
      { error: 'Your message could not be sent. Please try again later.' },
      { status: 502 },
    );
  }
}
