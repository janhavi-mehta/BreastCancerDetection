import React from 'react'
import { LineChart, Line, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'


const sampleLineData = [
{ name: 'Epoch 1', acc: 0.72, loss: 0.9 },
{ name: 'Epoch 2', acc: 0.78, loss: 0.7 },
{ name: 'Epoch 3', acc: 0.82, loss: 0.6 },
{ name: 'Epoch 4', acc: 0.86, loss: 0.45 },
{ name: 'Epoch 5', acc: 0.89, loss: 0.3 },
]


const pieData = [
{ name: 'Benign', value: 240 },
{ name: 'Malignant', value: 120 },
]


export default function Charts(){
return (
<div className="min-h-[calc(100vh-64px)] p-6 bg-slate-50">
<div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
<div className="bg-white p-4 rounded shadow">
<h3 className="font-semibold mb-3">Training Accuracy / Loss</h3>
<div style={{ width: '100%', height: 300 }}>
<ResponsiveContainer>
<LineChart data={sampleLineData}>
<XAxis dataKey="name" />
<YAxis />
<Tooltip />
<Legend />
<Line type="monotone" dataKey="acc" name="Accuracy" stroke="#8884d8" />
<Line type="monotone" dataKey="loss" name="Loss" stroke="#82ca9d" />
</LineChart>
</ResponsiveContainer>
</div>
</div>


<div className="bg-white p-4 rounded shadow">
<h3 className="font-semibold mb-3">Dataset Distribution</h3>
<div style={{ width: '100%', height: 300 }}>
<ResponsiveContainer>
<PieChart>
<Pie data={pieData} dataKey="value" nameKey="name" outerRadius={80} fill="#8884d8" label>
{pieData.map((entry, index) => (
<Cell key={`cell-${index}`} />
))}
</Pie>
<Tooltip />
<Legend />
</PieChart>
</ResponsiveContainer>
</div>
</div>
</div>
</div>
)
}