'use client'


import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'


export default function Home() {
const [budget, setBudget] = useState(0)
const [spent, setSpent] = useState(0)
const [input, setInput] = useState('')


async function loadData() {
const { data: category } = await supabase
.from('categories')
.select('*')
.single()


const monthStart = new Date()
monthStart.setDate(1)


const { data: expenses } = await supabase
.from('expenses')
.select('amount')
.gte('date', monthStart.toISOString().split('T')[0])


const totalSpent = expenses?.reduce((sum, e) => sum + e.amount, 0) || 0


setBudget(category.monthly_limit)
setSpent(totalSpent)
}


async function handleEnter(e: React.KeyboardEvent<HTMLInputElement>) {
if (e.key === 'Enter' && input) {
await fetch('/api/expense', {
method: 'POST',
headers: {
    'Content-Type': 'application/json',
  },
body: JSON.stringify({ amount: Number(input) }),
})
setInput('')
loadData()
}
}


useEffect(() => {
loadData()
}, [])


return (
<main className="min-h-screen flex items-center justify-center">
<div className="border rounded-xl p-6 w-[350px] space-y-4">
<h1 className="text-xl font-semibold">Food</h1>


<p className="text-2xl font-bold text-green-500">
₹{budget - spent}
</p>


<input
type="number"
placeholder="Enter amount spent"
value={input}
onChange={(e) => setInput(e.target.value)}
onKeyDown={handleEnter}
className="w-full border px-3 py-2 rounded"
/>
</div>
</main>
)
}