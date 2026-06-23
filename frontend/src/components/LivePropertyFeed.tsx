import Link from 'next/link';

async function getProperties() {
  try {
    const res = await fetch('http://localhost:8000/api/properties?limit=6', {
      cache: 'no-store' 
    });
    if (!res.ok) throw new Error('Failed to fetch properties');
    return await res.json();
  } catch (error) {
    console.error("Backend fetch error:", error);
    return { results: [] }; 
  }
}

export default async function LivePropertyFeed() {
  const data = await getProperties();
  const properties = data.results || [];

  return (
    <section className="max-w-7xl mx-auto px-4 py-16 w-full">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h2 className="text-3xl font-bold text-primary mb-2">Latest Exclusive Listings</h2>
          <p className="text-outline">Fresh on the market from our premium network.</p>
        </div>
      </div>
      
      {properties.length === 0 ? (
        <div className="text-center p-12 bg-surface-container rounded-2xl border border-outline-variant/30">
          <p className="text-lg">No properties found. Be the first to upload one from the Agent Dashboard!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {properties.map((prop: any) => (
            <div key={prop.id} className="bg-white rounded-2xl shadow-sm border border-outline-variant/30 overflow-hidden flex flex-col group hover:shadow-md transition-shadow">
              
              <div className="relative h-64 overflow-hidden bg-surface-container">
                {prop.image_urls && prop.image_urls.length > 0 ? (
                  <img 
                    src={prop.image_urls[0]} 
                    alt={prop.address}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <div className="flex items-center justify-center h-full text-outline">No Image</div>
                )}
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-primary">
                  {prop.listing_type === 'buy' ? 'For Sale' : 'For Rent'}
                </div>
              </div>

              <div className="p-6 flex-grow flex flex-col">
                <div className="text-2xl font-bold text-primary mb-1">
                  ${prop.price.toLocaleString()}
                </div>
                <h3 className="text-lg font-semibold truncate">{prop.address}</h3>
                <p className="text-outline text-sm mb-4">{prop.city}, {prop.state} {prop.zip_code}</p>
                
                <div className="flex justify-between items-center text-sm font-medium border-t border-outline-variant/20 pt-4 mb-4">
                  <span>{prop.beds} Beds</span>
                  <span>{prop.baths} Baths</span>
                  <span>{prop.sqft.toLocaleString()} SqFt</span>
                </div>

                <div className="mt-auto flex items-center justify-between bg-surface-container/50 p-3 rounded-xl border border-outline-variant/30">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold overflow-hidden">
                      {prop.agent?.avatar_url ? (
                        <img src={prop.agent.avatar_url} alt="Agent" className="w-full h-full object-cover" />
                      ) : (
                        prop.agent?.full_name?.charAt(0) || 'A'
                      )}
                    </div>
                    <div className="text-sm font-medium truncate max-w-[120px]">
                      {prop.agent?.full_name || 'Agent'}
                    </div>
                  </div>
                  <button className="text-primary hover:bg-primary/10 p-2 rounded-full transition-colors">
                    ♡
                  </button>
                </div>
              </div>
              
            </div>
          ))}
        </div>
      )}
    </section>
  );
}