import React, { useState } from 'react'
import { predictImage } from '../api'


export default function Predict(){
const [file, setFile] = useState(null)
const [preview, setPreview] = useState(null)
const [loading, setLoading] = useState(false)
const [result, setResult] = useState(null)
const [error, setError] = useState('')


function handleFile(e){
const f = e.target.files[0]
if (!f) return
setFile(f)
setPreview(URL.createObjectURL(f))
setResult(null)
setError('')
}


async function handlePredict(){
if (!file) return setError('Choose an image first')
setLoading(true)
setError('')
const fd = new FormData()
fd.append('image', file)
try{
const data = await predictImage(fd)
// Expecting { prediction: 'Benign'|'Malignant', confidence: 0.95 }
setResult(data)
}catch(err){
setError(err.message || 'Prediction failed')
}finally{
setLoading(false)
}
}


return (
<div className="min-h-[calc(100vh-64px)] p-6 bg-slate-50 flex items-start justify-center">
<div className="w-full max-w-4xl bg-white rounded shadow p-6">
<h2 className="text-2xl font-bold mb-4">Predict</h2>
<div className="flex gap-6 flex-col md:flex-row">
<div className="flex-1">
<label className="block mb-2">Upload Image</label>
<input type="file" accept="image/*" onChange={handleFile} className="mb-4" />
{preview && (
<img src={preview} alt="preview" className="w-full max-w-sm rounded border" />
)}
<div className="mt-4 flex gap-2">
<button onClick={handlePredict} className="px-4 py-2 bg-blue-600 text-white rounded" disabled={loading}>{loading ? 'Predicting...' : 'Predict'}</button>
<button onClick={()=>{setFile(null); setPreview(null); setResult(null)}} className="px-4 py-2 border rounded">Reset</button>
</div>
{error && <div className="mt-3 text-red-600">{error}</div>}
</div>


<div className="flex-1">
<h3 className="font-semibold mb-2">Result</h3>
{!result && <div className="text-sm text-slate-600">No result yet — upload an image and click Predict.</div>}
{result && (
<div className="p-4 border rounded">
<div className="mb-2">Prediction: <strong className={result.prediction === 'Benign' ? 'text-green-600' : 'text-red-600'}>{result.prediction}</strong></div>
<div>Confidence: {(result.confidence*100).toFixed(2)}%</div>
<div className="mt-3 text-sm text-slate-500">Model output (raw): <pre className="bg-slate-100 p-2 rounded">{JSON.stringify(result, null, 2)}</pre></div>
</div>
)}
</div>
</div>
</div>
</div>
)
}