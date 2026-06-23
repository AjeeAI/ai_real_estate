import Image from 'next/image';

export default function PropertyDetailPage() {
  return (
    <div className="bg-background text-on-background antialiased pt-24 pb-32 md:pb-0 font-inter">
      {/* Main Content Canvas */}
      <main className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop space-y-16 mt-8">
        
        {/* Hero Gallery (Converted to pure Tailwind Grid) */}
        <section className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-[300px_300px] gap-4 rounded-2xl overflow-hidden">
          <div className="md:col-span-2 md:row-span-2 h-[250px] md:h-full bg-surface-container relative group cursor-pointer">
            <img 
              alt="Main property view" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
              src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2000&auto=format&fit=crop"
            />
          </div>
          <div className="md:col-span-1 md:row-span-1 h-[250px] md:h-full bg-surface-container relative group cursor-pointer overflow-hidden">
            <img 
              alt="Interior living room" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
              src="https://images.unsplash.com/photo-1600607687931-cebf0746e48e?q=80&w=800&auto=format&fit=crop"
            />
          </div>
          <div className="md:col-span-1 md:row-span-1 h-[250px] md:h-full bg-surface-container relative group cursor-pointer overflow-hidden">
            <img 
              alt="Kitchen" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
              src="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=800&auto=format&fit=crop"
            />
          </div>
          <div className="hidden md:block md:col-span-2 md:row-span-1 h-[250px] md:h-full bg-surface-container relative group cursor-pointer overflow-hidden">
            <img 
              alt="Master Bedroom" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
              src="https://images.unsplash.com/photo-1600566752355-35792bedcfea?q=80&w=1000&auto=format&fit=crop"
            />
            <div className="absolute bottom-4 right-4 glass-panel px-4 py-2 rounded-full text-sm font-medium flex items-center gap-2 text-on-surface">
              <span className="material-symbols-outlined text-sm">photo_library</span>
              View All 24 Photos
            </div>
          </div>
        </section>

        {/* Property Header */}
        <section className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 pb-8 border-b border-outline-variant/30">
          <div>
            <div className="flex gap-2 mb-4">
              <span className="bg-surface-bright text-on-surface-variant text-xs font-medium px-3 py-1 rounded-full border border-surface-variant">Featured</span>
              <span className="bg-primary-container/10 text-primary text-xs font-medium px-3 py-1 rounded-full">AI Verified</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-on-surface mb-2 tracking-tight">The Glass Pavilion</h1>
            <p className="text-lg text-on-surface-variant flex items-center gap-2">
              <span className="material-symbols-outlined text-outline">location_on</span>
              1440 Skyline Drive, Beverly Hills, CA 90210
            </p>
          </div>
          <div className="text-left md:text-right w-full md:w-auto">
            <div className="text-4xl md:text-5xl font-bold text-on-surface">$12,500,000</div>
            <p className="text-base text-on-surface-variant mt-1">Est. $54,200/mo</p>
            <div className="flex items-center gap-4 mt-6">
              <button className="flex-1 md:flex-none bg-primary text-white text-sm font-semibold px-8 py-4 rounded-full hover:opacity-90 transition-opacity shadow-[0px_12px_32px_rgba(0,0,0,0.08)]">
                Schedule Tour
              </button>
              <button className="p-4 rounded-full border border-outline-variant text-on-surface hover:bg-surface-variant/50 transition-colors flex items-center justify-center">
                <span className="material-symbols-outlined">favorite_border</span>
              </button>
              <button className="p-4 rounded-full border border-outline-variant text-on-surface hover:bg-surface-variant/50 transition-colors flex items-center justify-center">
                <span className="material-symbols-outlined">share</span>
              </button>
            </div>
          </div>
        </section>

        {/* Quick Specs Chips */}
        <section className="flex flex-wrap gap-4 py-4">
          {[
            { icon: 'bed', val: '5', label: 'Bedrooms' },
            { icon: 'bathtub', val: '6.5', label: 'Bathrooms' },
            { icon: 'square_foot', val: '8,200', label: 'Sq Ft' },
            { icon: 'landscape', val: '1.2', label: 'Acres' },
            { icon: 'directions_car', val: '4', label: 'Garage' }
          ].map(spec => (
            <div key={spec.label} className="flex items-center gap-3 bg-surface-bright px-6 py-4 rounded-xl border border-surface-variant/50">
              <span className="material-symbols-outlined text-primary text-2xl">{spec.icon}</span>
              <div>
                <div className="text-xl font-semibold text-on-surface">{spec.val}</div>
                <div className="text-xs font-medium text-on-surface-variant uppercase tracking-wider">{spec.label}</div>
              </div>
            </div>
          ))}
        </section>

        {/* Main Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 pt-8">
          
          {/* Left Column: Details */}
          <div className="lg:col-span-2 space-y-16">
            
            {/* Description */}
            <section>
              <h2 className="text-2xl font-semibold text-on-surface mb-6 tracking-tight">About this Property</h2>
              <div className="text-lg text-on-surface-variant space-y-4 leading-relaxed">
                <p>Perched high above the city, The Glass Pavilion is a masterclass in contemporary architectural design. This stunning estate seamlessly blurs the lines between indoor and outdoor living, featuring sweeping panoramic views from almost every room.</p>
                <p>Constructed with the finest materials, including imported Italian marble, custom rift-sawn oak cabinetry, and integrated smart home technology. The open-concept living space centers around a dramatic double-sided fireplace, flowing effortlessly into a state-of-the-art chef's kitchen.</p>
              </div>
              <button className="mt-4 text-primary text-sm font-semibold flex items-center gap-1 hover:underline">
                Read full description <span className="material-symbols-outlined text-sm">expand_more</span>
              </button>
            </section>

            {/* AI Insights Section */}
            <section>
              <div className="flex items-center gap-3 mb-8">
                <span className="material-symbols-outlined text-primary">auto_awesome</span>
                <h2 className="text-2xl font-semibold text-on-surface tracking-tight">AI Property Insights</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Neighborhood Vibe */}
                <div className="bg-surface-bright p-8 rounded-2xl border border-surface-variant/50 hover:shadow-[0px_4px_20px_rgba(0,0,0,0.04)] transition-shadow">
                  <div className="flex justify-between items-start mb-6">
                    <div className="bg-primary/10 p-3 rounded-xl text-primary flex items-center justify-center">
                      <span className="material-symbols-outlined">nature_people</span>
                    </div>
                    <span className="bg-surface text-on-surface-variant text-xs font-medium px-3 py-1 rounded-full border border-outline-variant/30">Quiet & Private</span>
                  </div>
                  <h3 className="text-xl font-semibold text-on-surface mb-3">Neighborhood Vibe</h3>
                  <p className="text-base text-on-surface-variant leading-relaxed">Highly exclusive enclave known for strict privacy and minimal traffic. The immediate area is favored by entertainment executives and tech founders seeking quiet refuge.</p>
                </div>

                {/* Investment Potential */}
                <div className="bg-surface-bright p-8 rounded-2xl border border-surface-variant/50 hover:shadow-[0px_4px_20px_rgba(0,0,0,0.04)] transition-shadow">
                  <div className="flex justify-between items-start mb-6">
                    <div className="bg-primary/10 p-3 rounded-xl text-primary flex items-center justify-center">
                      <span className="material-symbols-outlined">trending_up</span>
                    </div>
                    <span className="bg-[#e8f5e9] text-[#2e7d32] text-xs font-medium px-3 py-1 rounded-full border border-[#c8e6c9]">Strong Yield</span>
                  </div>
                  <h3 className="text-xl font-semibold text-on-surface mb-3">Investment Outlook</h3>
                  <p className="text-base text-on-surface-variant leading-relaxed">Property values in this specific zip code have appreciated 14% YoY. The unique architectural pedigree of this home adds a premium that typically shields against market downturns.</p>
                </div>

                {/* Walkability & Access */}
                <div className="bg-surface-bright p-8 rounded-2xl border border-surface-variant/50 md:col-span-2 flex flex-col md:flex-row gap-8 items-center">
                  <div className="flex-1">
                    <div className="bg-primary/10 p-3 rounded-xl text-primary w-fit mb-6 flex items-center justify-center">
                      <span className="material-symbols-outlined">directions_walk</span>
                    </div>
                    <h3 className="text-xl font-semibold text-on-surface mb-3">Access & Mobility</h3>
                    <p className="text-base text-on-surface-variant mb-4">While inherently car-dependent (WalkScore: 12), you are exceptionally positioned for rapid transit to key hubs.</p>
                    <ul className="space-y-3 text-base text-on-surface">
                      <li className="flex justify-between border-b border-surface-variant/50 pb-2">
                        <span className="text-on-surface-variant">Rodeo Drive</span>
                        <span className="font-medium">8 min drive</span>
                      </li>
                      <li className="flex justify-between border-b border-surface-variant/50 pb-2">
                        <span className="text-on-surface-variant">Soho House West Hollywood</span>
                        <span className="font-medium">12 min drive</span>
                      </li>
                      <li className="flex justify-between pb-2">
                        <span className="text-on-surface-variant">LAX Airport</span>
                        <span className="font-medium">28 min drive</span>
                      </li>
                    </ul>
                  </div>
                  <div className="w-full md:w-1/3 aspect-square bg-surface-container rounded-xl overflow-hidden relative border border-surface-variant">
                    <div className="absolute inset-0 bg-primary/10"></div>
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-primary text-white p-2 rounded-full shadow-lg flex items-center justify-center">
                      <span className="material-symbols-outlined text-sm">location_on</span>
                    </div>
                  </div>
                </div>

              </div>
            </section>
            
            <div className="h-32"></div> {/* Spacer for scrolling past bottom bar */}
          </div>
        </div>
      </main>

      {/* Floating AI Agent SideNavBar (Desktop & Tablet) */}
      <aside className="hidden lg:flex flex-col h-[600px] z-50 shadow-[0px_12px_32px_rgba(0,0,0,0.08)] bg-surface/80 backdrop-blur-2xl fixed bottom-8 right-8 w-[400px] rounded-xl overflow-hidden border border-white/20">
        
        {/* AI Header */}
        <div className="p-6 bg-surface-bright border-b border-surface-variant/50 flex justify-between items-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl -mr-16 -mt-16"></div>
          <div className="flex items-center gap-4 relative z-10">
            <div className="relative">
              <div className="w-12 h-12 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center shadow-inner">
                <span className="material-symbols-outlined text-2xl">smart_toy</span>
              </div>
              {/* Note: Ensure .ai-pulse keyframes remain in your globals.css! */}
              <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-surface rounded-full ai-pulse"></div>
            </div>
            <div>
              <h3 className="text-xl font-bold text-primary leading-tight">AI Agent</h3>
              <p className="text-xs font-medium text-on-surface-variant">Elite Concierge</p>
            </div>
          </div>
          <button className="text-on-surface-variant hover:text-on-surface">
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        {/* Chat Area */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 flex flex-col bg-surface-container-lowest/50">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center flex-shrink-0 mt-1">
              <span className="material-symbols-outlined text-sm">auto_awesome</span>
            </div>
            <div className="bg-surface-bright border border-surface-variant/50 p-4 rounded-2xl rounded-tl-sm text-on-surface text-base shadow-sm">
              Hello! I'm your dedicated concierge for 1440 Skyline Dr. I noticed you're looking at the investment insights. Would you like me to pull the 5-year appreciation history for this specific street?
            </div>
          </div>

          {/* Quick Action Chips */}
          <div className="flex flex-wrap gap-2 pl-11">
            {[
              { icon: 'show_chart', label: 'Show appreciation history' },
              { icon: 'calendar_month', label: 'Book a private tour' },
              { icon: 'school', label: 'Ask about local schools' }
            ].map((action, i) => (
              <button key={i} className="bg-surface hover:bg-surface-variant transition-colors border border-outline-variant/30 text-on-surface text-xs font-medium px-4 py-2 rounded-full flex items-center gap-2">
                <span className="material-symbols-outlined text-[16px]">{action.icon}</span>
                {action.label}
              </button>
            ))}
          </div>
        </div>

        {/* Input Area & Tabs */}
        <div className="p-4 bg-surface-bright border-t border-surface-variant/50">
          <div className="relative flex items-center">
            <input 
              type="text"
              placeholder="Ask me anything about this property..."
              className="w-full bg-surface-container-low border-none rounded-full py-4 pl-6 pr-12 text-base text-on-surface placeholder:text-on-surface-variant focus:ring-2 focus:ring-primary focus:bg-surface-container-lowest transition-all outline-none" 
            />
            <button className="absolute right-2 w-10 h-10 flex items-center justify-center bg-primary text-white rounded-full hover:opacity-90 transition-opacity">
              <span className="material-symbols-outlined text-sm">arrow_upward</span>
            </button>
          </div>

          {/* SideNav Tabs embedded at bottom */}
          <div className="flex justify-between items-center mt-4 px-2 border-t border-surface-variant/30 pt-3">
            {[
              { icon: 'smart_toy', label: 'Chat', active: true },
              { icon: 'auto_awesome', label: 'Insights', active: false },
              { icon: 'domain', label: 'Listings', active: false },
              { icon: 'settings', label: 'Settings', active: false }
            ].map(tab => (
              <button key={tab.label} className={`flex flex-col items-center gap-1 rounded-lg p-2 flex-1 transition-colors ${tab.active ? 'bg-primary-container text-white' : 'text-on-surface-variant hover:bg-surface-variant/50'}`}>
                <span className="material-symbols-outlined">{tab.icon}</span>
                <span className="text-xs font-medium">{tab.label}</span>
              </button>
            ))}
          </div>
        </div>
      </aside>

      {/* Mobile Action Bar */}
      <div className="lg:hidden fixed bottom-0 left-0 w-full bg-surface/90 backdrop-blur-xl border-t border-surface-variant/50 p-4 flex gap-4 z-50 pb-safe">
        <button className="flex-1 bg-primary text-white text-sm font-semibold py-4 rounded-full shadow-lg flex items-center justify-center gap-2">
          <span className="material-symbols-outlined">calendar_month</span> Tour
        </button>
        <button className="flex-1 bg-surface-bright text-on-surface border border-outline-variant text-sm font-semibold py-4 rounded-full shadow-sm flex items-center justify-center gap-2">
          <span className="material-symbols-outlined text-primary ai-pulse">smart_toy</span> Ask AI
        </button>
      </div>
      
    </div>
  );
}