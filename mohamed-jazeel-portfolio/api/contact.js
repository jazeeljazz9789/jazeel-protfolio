module.exports = async function handler(req, res) {
  // Enable CORS
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,POST');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Accept');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, message: 'Method Not Allowed' });
  }

  try {
    const body = req.body || {};
    const { name, email, message, _honey } = body;

    // Honeypot spam protection
    if (_honey) {
      return res.status(200).json({ success: true, message: 'Spam filtered' });
    }

    if (!name || !email || !message) {
      return res.status(400).json({ success: false, message: 'Please provide name, email, and message.' });
    }

    const TARGET_EMAIL = 'jazeeljazz9789@gmail.com';

    // Optional: Resend API support if the user adds RESEND_API_KEY in Vercel Environment Variables
    if (process.env.RESEND_API_KEY) {
      try {
        const resendResponse = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${process.env.RESEND_API_KEY}`
          },
          body: JSON.stringify({
            from: process.env.RESEND_FROM || 'Portfolio Contact <onboarding@resend.dev>',
            to: TARGET_EMAIL,
            reply_to: email,
            subject: `Portfolio Message from ${name}`,
            text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
            html: `
              <div style="font-family:sans-serif;line-height:1.6;color:#111;max-width:600px;margin:auto;padding:20px;border:1px solid #eee;border-radius:8px">
                <h2 style="color:#d32f2f;margin-top:0">New Portfolio Message</h2>
                <p><strong>From:</strong> ${name} (<a href="mailto:${email}">${email}</a>)</p>
                <hr style="border:none;border-top:1px solid #eee;margin:15px 0">
                <p style="white-space:pre-wrap;background:#f9f9f9;padding:15px;border-radius:6px">${message}</p>
              </div>
            `
          })
        });
        const resendData = await resendResponse.json();
        if (resendResponse.ok) {
          return res.status(200).json({ success: true, via: 'resend' });
        }
      } catch (e) {
        console.warn('Resend failed, falling back to Web3Forms/FormSubmit:', e);
      }
    }

    // Optional: Web3Forms support if WEB3FORMS_KEY is set in Vercel Environment Variables
    const web3key = process.env.WEB3FORMS_KEY || body.access_key;
    if (web3key) {
      try {
        const w3Response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify({
            access_key: web3key,
            name,
            email,
            message,
            subject: `Portfolio Message from ${name}`
          })
        });
        const w3Data = await w3Response.json();
        if (w3Data && (w3Data.success === true || w3Data.success === 'true')) {
          return res.status(200).json({ success: true, via: 'web3forms' });
        }
      } catch (e) {
        console.warn('Web3Forms failed:', e);
      }
    }

    // Default: Forward via FormSubmit server-to-server with timeout
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 6000);
    const fsResponse = await fetch(`https://formsubmit.co/ajax/${TARGET_EMAIL}`, {
      method: 'POST',
      signal: controller.signal,
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({
        name,
        email,
        message,
        _subject: `New portfolio message from ${name}`,
        _replyto: email,
        _template: 'table',
        _captcha: 'false'
      })
    }).finally(() => clearTimeout(timer));

    const fsData = await fsResponse.json().catch(() => ({}));

    if (fsData && (fsData.success === true || fsData.success === 'true')) {
      return res.status(200).json({ success: true });
    }

    const msg = (fsData.message || '').toLowerCase();
    if (msg.includes('activate') || msg.includes('confirm') || msg.includes('activation')) {
      return res.status(200).json({ success: false, activation: true, message: fsData.message });
    }

    return res.status(200).json({ success: false, message: fsData.message || 'Submission failed' });
  } catch (err) {
    console.error('Contact error:', err);
    return res.status(500).json({ success: false, message: err.message || 'Internal Server Error' });
  }
};
