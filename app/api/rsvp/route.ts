import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const googleScriptUrl = process.env.GOOGLE_SCRIPT_URL;

    if (!googleScriptUrl) {
      return NextResponse.json({ error: 'Google Script URL is not configured' }, { status: 500 });
    }

    const response = await fetch(googleScriptUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    });

    const result = await response.json();

    // Nếu Google Script trả về "duplicate", ta gửi về cho Frontend với status 400
    if (result.status === 'duplicate') {
      return NextResponse.json({ status: 'duplicate', message: result.message }, { status: 400 });
    }

    if (result.status === 'success') {
      return NextResponse.json({ status: 'success' });
    } else {
      return NextResponse.json({ status: 'error', message: result.message }, { status: 400 });
    }
  } catch (error) {
    console.error('Error connecting to Google Script:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
