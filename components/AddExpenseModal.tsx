'use client'
import { useState } from 'react'


export default function AddExpenseModal({ open, onClose, categoryId, refresh }: any) {
const [amount, setAmount] = useState('')


if (!open) return null


async function addExpense() {
await fetch('/api/expense', {
method: 'POST',
body: JSON.stringify({ category_id: categoryId, amount: Number(amount) })
})
setAmount('')
onClose()
refresh()
}


return (
<div className="fixed inset-0 bg-black/50 flex items-center justify-center">
<div className="bg-white p-4 rounded space-y-2">
<input
type="number"
placeholder="Amount"
value={amount}
onChange={(e) => setAmount(e.target.value)}
className="border p-2 w-full"
/>
<button onClick={addExpense} className="w-full bg-black text-white p-2">
Add
</button>
</div>
</div>
)
}