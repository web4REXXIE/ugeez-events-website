import { createClient } from '@/lib/supabase/server'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()

    const supabase = await createClient()

    const { error } = await supabase.from('bookings').insert({
      client_name: body.fullName,
      phone: body.phone,
      email: body.email,
      event_type: body.eventType,
      service_type: body.serviceType,
      event_date: body.eventDate,
      location: body.location,
      guests: body.guests ? parseInt(body.guests) : null,
      budget: body.budget,
      notes: body.notes,
      status: 'Pending',
    })

    if (error) {
      console.error('Supabase error:', error)
      return NextResponse.json(
        { error: 'Failed to create booking' },
        { status: 500 }
      )
    }

    return NextResponse.json({ success: true }, { status: 200 })
  } catch (error) {
    console.error('Booking API error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
