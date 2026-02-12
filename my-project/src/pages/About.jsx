import React from 'react'


export default function About(){
return (
<div className="min-h-[calc(100vh-64px)] p-6 bg-slate-50 flex items-start">
<div className="max-w-4xl mx-auto bg-white p-6 rounded shadow">
<h2 className="text-2xl font-bold mb-4">About this project</h2>
<p className="mb-4">This project is a simple frontend for a breast cancer classifier built with a convolutional neural network. The frontend lets you upload images and sends them to a backend API for prediction.</p>
<h3 className="font-semibold mt-4">Dataset</h3>
<p>Commonly used datasets: BreakHis, BreaKHis_400x or other histopathology datasets. Make sure your backend preprocesses images exactly the way the model expects.</p>
<h3 className="font-semibold mt-4">How it works</h3>
<ol className="list-decimal list-inside">
<li>Upload an image on the Predict page.</li>
<li>Frontend sends image using multipart/form-data to the backend <code>/predict</code> endpoint.</li>
<li>Backend returns prediction and confidence which is displayed to user.</li>
</ol>
</div>
</div>
)
}