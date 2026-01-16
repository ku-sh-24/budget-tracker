import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function POST(req: Request) {
  const { amount } = await req.json()

  const today = new Date().toISOString().split('T')[0]

  const { error } = await supabase.from('expenses').insert({
    amount,
    date: today,
  })

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json({ success: true })
}
