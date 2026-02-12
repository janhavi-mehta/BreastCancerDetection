import React from 'react'
import { Link } from 'react-router-dom'


export default function Home() {
return (
<div className="min-h-[calc(100vh-64px)] flex items-center justify-center bg-slate-50">
<div className="max-w-4xl mx-auto p-8 bg-white rounded-lg shadow">
<h1 className="text-3xl font-bold mb-4">Breast Cancer Classification</h1>
<p className="mb-6">Upload histopathology images and the model will classify whether the sample is benign or malignant. This frontend sends images to your backend API and displays results.</p>
<div className="flex gap-4">
<Link to="/predict" className="px-4 py-2 bg-blue-600 text-white rounded">Start Prediction</Link>
<Link to="/charts" className="px-4 py-2 border rounded">View Charts</Link>
</div>
</div>
</div>
)
}