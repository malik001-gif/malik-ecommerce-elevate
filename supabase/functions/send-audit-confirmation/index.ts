import { corsHeaders } from 'npm:@supabase/supabase-js@2/cors'

const GATEWAY_URL = 'https://connector-gateway.lovable.dev/resend'
const FROM_ADDRESS = 'Malik Ecom <hello@malikecom.site>'

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const LOVABLE_API_KEY = Deno.env.get('LOVABLE_API_KEY')
    const RESEND_API_KEY = Deno.env.get('RESEND_API_KEY')
    if (!LOVABLE_API_KEY || !RESEND_API_KEY) {
      throw new Error('Email service is not configured')
    }

    let body: { email?: string }
    try {
      body = await req.json()
    } catch {
      return new Response(JSON.stringify({ error: 'Invalid request' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      })
    }

    const email = (body.email ?? '').trim().toLowerCase()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || email.length > 255) {
      return new Response(JSON.stringify({ error: 'A valid email is required' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      })
    }

    const html = `
      <div style="background:#0A0F1E;padding:32px 16px;font-family:Arial,Helvetica,sans-serif;">
        <div style="max-width:520px;margin:0 auto;background:#111827;border:1px solid rgba(255,255,255,0.08);border-radius:16px;overflow:hidden;">
          <div style="height:6px;background:linear-gradient(90deg,#00D4AA,#6366F1);"></div>
          <div style="padding:32px 28px;">
            <p style="color:#00D4AA;font-size:13px;font-weight:700;letter-spacing:2px;text-transform:uppercase;margin:0 0 12px;">Malik Ecom</p>
            <h1 style="color:#F9FAFB;font-size:22px;margin:0 0 16px;">Thanks for dropping your email! 🎉</h1>
            <p style="color:#9CA3AF;font-size:15px;line-height:1.7;margin:0 0 16px;">
              I received your free store audit request. If you need help with your store, chat me on WhatsApp — or simply drop your store link and I'll take a look.
            </p>
            <a href="https://wa.me/2348149483544?text=Hi%20Malik!%20I%20just%20requested%20a%20free%20store%20audit%20on%20your%20website."
               style="display:inline-block;background:#00D4AA;color:#0A0F1E;font-weight:700;font-size:15px;text-decoration:none;padding:14px 28px;border-radius:999px;margin:8px 0 20px;">
              Chat with me on WhatsApp
            </a>
            <p style="color:#9CA3AF;font-size:14px;line-height:1.7;margin:0 0 4px;">
              Looking forward to hearing from you!
            </p>
            <p style="color:#F9FAFB;font-size:14px;font-weight:600;margin:0;">— Malik, Shopify Expert</p>
          </div>
          <div style="padding:16px 28px;border-top:1px solid rgba(255,255,255,0.08);">
            <p style="color:#6B7280;font-size:12px;margin:0;">You received this email because you requested a free Shopify store audit at malikecom.site.</p>
          </div>
        </div>
      </div>
    `

    const response = await fetch(`${GATEWAY_URL}/emails`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        'X-Connection-Api-Key': RESEND_API_KEY,
      },
      body: JSON.stringify({
        from: FROM_ADDRESS,
        to: [email],
        subject: 'Thanks for dropping your email — Malik Ecom',
        html,
      }),
    })

    if (!response.ok) {
      const errorBody = await response.text()
      console.error(`Resend send failed [${response.status}]: ${errorBody}`)
      return new Response(
        JSON.stringify({ error: 'Email send failed', status: response.status, details: errorBody }),
        { status: response.status, headers: { ...corsHeaders, 'Content-Type': 'application/json' } },
      )
    }

    const data = await response.json()
    return new Response(JSON.stringify({ sent: true, id: data.id }), {
      status: 200,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    })
  } catch (err) {
    console.error('send-audit-confirmation failed:', err)
    return new Response(JSON.stringify({ error: String(err) }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    })
  }
})
