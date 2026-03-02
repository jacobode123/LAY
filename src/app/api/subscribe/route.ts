import { NextRequest, NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';

// On Vercel, use /tmp (writable). Locally, use project data/ folder.
const IS_VERCEL = process.env.VERCEL === '1';
const DATA_DIR = IS_VERCEL ? '/tmp' : path.join(process.cwd(), 'data');
const SUBSCRIBERS_FILE = path.join(DATA_DIR, 'subscribers.json');

interface Subscriber {
  email: string;
  subscribedAt: string;
  source: string;
}

async function ensureDataDir() {
  try {
    await fs.access(DATA_DIR);
  } catch {
    await fs.mkdir(DATA_DIR, { recursive: true });
  }
}

async function getSubscribers(): Promise<Subscriber[]> {
  try {
    await ensureDataDir();
    const data = await fs.readFile(SUBSCRIBERS_FILE, 'utf-8');
    return JSON.parse(data);
  } catch {
    return [];
  }
}

async function saveSubscribers(subscribers: Subscriber[]) {
  await ensureDataDir();
  await fs.writeFile(SUBSCRIBERS_FILE, JSON.stringify(subscribers, null, 2), 'utf-8');
}

function isValidEmail(email: string): boolean {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { email } = body;

    if (!email || typeof email !== 'string') {
      return NextResponse.json(
        { error: 'Please provide an email address.' },
        { status: 400 }
      );
    }

    const trimmedEmail = email.trim().toLowerCase();

    if (!isValidEmail(trimmedEmail)) {
      return NextResponse.json(
        { error: 'Please enter a valid email address.' },
        { status: 400 }
      );
    }

    const subscribers = await getSubscribers();

    // Check for duplicate
    const exists = subscribers.some((s) => s.email === trimmedEmail);
    if (exists) {
      return NextResponse.json(
        { message: 'You are already subscribed! We will be in touch soon.', alreadyExists: true },
        { status: 200 }
      );
    }

    // Add new subscriber
    const newSub: Subscriber = {
      email: trimmedEmail,
      subscribedAt: new Date().toISOString(),
      source: 'seo-checker-signup',
    };

    subscribers.push(newSub);
    await saveSubscribers(subscribers);

    // Also log to server console so you can see signups in Vercel logs
    console.log(`[NEW SIGNUP] ${trimmedEmail} at ${newSub.subscribedAt}`);

    return NextResponse.json({
      message: 'Welcome aboard! You have been successfully signed up.',
      success: true,
    });
  } catch (err: any) {
    console.error('Subscribe Error:', err);
    return NextResponse.json(
      { error: 'Something went wrong. Please try again.' },
      { status: 500 }
    );
  }
}

// GET: View subscribers (password-protected)
export async function GET(req: NextRequest) {
  const authHeader = req.headers.get('x-admin-key');

  if (authHeader !== (process.env.ADMIN_KEY || 'spinah-admin-2024')) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const subscribers = await getSubscribers();
  return NextResponse.json({ total: subscribers.length, subscribers });
}
