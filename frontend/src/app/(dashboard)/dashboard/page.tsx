'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';

export default function AgentDashboard() {
  const router = useRouter();
  const supabase = createClient();
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  
  // Basic form state (you can expand this later)
  const [formData, setFormData] = useState({
    listing_type: 'buy',
    price: '',
    address: '',
    city: '',
    state: '',
    zip_code: '',
    beds: '',
    baths: '',
    sqft: '',
    description: '',
    ai_tags: 'Pool, Modern, Smart Home', // Comma separated for now
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setSelectedFiles(Array.from(e.target.files));
    }
  };

  // 1. Cloudinary Upload Engine
  const uploadToCloudinary = async (): Promise<string[]> => {
    const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
    const uploadPreset = process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET;
    const uploadedUrls: string[] = [];

    for (const file of selectedFiles) {
      const data = new FormData();
      data.append('file', file);
      data.append('upload_preset', uploadPreset!);

      const response = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/image/upload`, {
        method: 'POST',
        body: data,
      });
      
      const result = await response.json();
      uploadedUrls.push(result.secure_url);
    }
    return uploadedUrls;
  };

  // 2. Master Submit Handler
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Step A: Get the logged-in Agent's ID from Supabase
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) throw new Error("You must be logged in.");

      // Step B: Upload images to Cloudinary
      const imageUrls = await uploadToCloudinary();

      // Step C: Compile the payload exactly as FastAPI expects it
      const payload = {
        agent_id: session.user.id,
        listing_type: formData.listing_type,
        price: parseFloat(formData.price),
        address: formData.address,
        city: formData.city,
        state: formData.state,
        zip_code: formData.zip_code,
        beds: parseFloat(formData.beds),
        baths: parseFloat(formData.baths),
        sqft: parseFloat(formData.sqft),
        description: formData.description,
        image_urls: imageUrls,
        ai_tags: formData.ai_tags.split(',').map(tag => tag.trim()),
        lat: 34.0736, // Hardcoded for Beverly Hills for now!
        lng: -118.4004,
      };

      // Step D: Send it to our Python Brain!
      const response = await fetch('http://localhost:8000/api/properties', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        alert("Property successfully published!");
        router.push('/'); 
      } else {
        const errorData = await response.json();
        alert(`Backend Error: ${errorData.detail}`);
      }

    } catch (error) {
      console.error(error);
      alert("An error occurred during upload.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto pt-24 pb-12 px-4">
      <h1 className="text-3xl font-bold text-primary mb-8">Agent Dashboard: New Listing</h1>
      
      <form onSubmit={handleSubmit} className="space-y-6 bg-white p-8 rounded-2xl shadow-sm border border-outline-variant/30">
        
        {/* Basic Info */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Listing Type</label>
            <select 
              className="w-full p-2 border rounded-lg bg-transparent"
              value={formData.listing_type}
              onChange={e => setFormData({...formData, listing_type: e.target.value})}
            >
              <option value="buy">For Sale</option>
              <option value="rent">For Rent</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Price ($)</label>
            <input type="number" required className="w-full p-2 border rounded-lg" onChange={e => setFormData({...formData, price: e.target.value})} />
          </div>
        </div>

        {/* Location */}
        <div className="grid grid-cols-4 gap-4">
          <div className="col-span-4"><label className="block text-sm mb-1">Street Address</label><input type="text" required className="w-full p-2 border rounded-lg" onChange={e => setFormData({...formData, address: e.target.value})} /></div>
          <div className="col-span-2"><label className="block text-sm mb-1">City</label><input type="text" required className="w-full p-2 border rounded-lg" onChange={e => setFormData({...formData, city: e.target.value})} /></div>
          <div><label className="block text-sm mb-1">State</label><input type="text" required className="w-full p-2 border rounded-lg" onChange={e => setFormData({...formData, state: e.target.value})} /></div>
          <div><label className="block text-sm mb-1">Zip</label><input type="text" required className="w-full p-2 border rounded-lg" onChange={e => setFormData({...formData, zip_code: e.target.value})} /></div>
        </div>

        {/* Details */}
        <div className="grid grid-cols-3 gap-4">
          <div><label className="block text-sm mb-1">Beds</label><input type="number" required className="w-full p-2 border rounded-lg" onChange={e => setFormData({...formData, beds: e.target.value})} /></div>
          <div><label className="block text-sm mb-1">Baths</label><input type="number" required className="w-full p-2 border rounded-lg" onChange={e => setFormData({...formData, baths: e.target.value})} /></div>
          <div><label className="block text-sm mb-1">SqFt</label><input type="number" required className="w-full p-2 border rounded-lg" onChange={e => setFormData({...formData, sqft: e.target.value})} /></div>
        </div>

        {/* AI Description & Tags */}
        <div>
          <label className="block text-sm mb-1">Property Description</label>
          <textarea required rows={4} className="w-full p-2 border rounded-lg" onChange={e => setFormData({...formData, description: e.target.value})}></textarea>
        </div>
        <div>
          <label className="block text-sm mb-1">AI Search Tags (comma separated)</label>
          <input type="text" className="w-full p-2 border rounded-lg" defaultValue={formData.ai_tags} onChange={e => setFormData({...formData, ai_tags: e.target.value})} />
        </div>

        {/* Photos */}
        <div>
          <label className="block text-sm font-medium mb-1">High-Res Photos</label>
          <input type="file" multiple accept="image/*" onChange={handleFileChange} className="w-full p-2 border rounded-lg" required />
        </div>

        <button 
          type="submit" 
          disabled={isSubmitting}
          className="w-full bg-primary text-white py-3 rounded-lg font-semibold hover:opacity-90 disabled:opacity-50"
        >
          {isSubmitting ? 'Uploading to Cloudinary & Generating AI Vectors...' : 'Publish Listing'}
        </button>
      </form>
    </div>
  );
}