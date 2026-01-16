'use client'


export default function CategoryCard({ category, spent, remaining, onAdd }: any) {
return (
<div className="border rounded-xl p-4 space-y-2">
<h2 className="text-lg font-semibold">{category.name}</h2>
<p>Limit: ₹{category.daily_limit}</p>
<p>Spent: ₹{spent}</p>
<p className="font-bold">Remaining: ₹{remaining}</p>
<button
onClick={onAdd}
className="mt-2 px-3 py-1 bg-black text-white rounded"
>
+ Add Expense
</button>
</div>
)
}