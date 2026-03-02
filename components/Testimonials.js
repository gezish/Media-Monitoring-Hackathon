function Testimonials() {
  const testimonials = [
  {
    quote: "TechSaaS has completely transformed our development workflow. We're shipping features twice as fast with half the bugs.",
    author: "Sarah Johnson",
    position: "CTO at Acme Inc.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=1374"
  },
  {
    quote: "The AI assistant is like having an extra team member. It's caught critical issues before deployment at least a dozen times.",
    author: "Michael Chen",
    position: "Lead Developer at Startup XYZ",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=1374"
  },
  {
    quote: "We evaluated 5 different platforms before choosing TechSaaS. The ROI has been impressive - 40% reduction in development time.",
    author: "Jessica Kumar",
    position: "Product Manager at Enterprise Corp",
    avatar: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&q=80&w=1374"
  }];


  return (
    <section id="testimonials" className="py-20 bg-gradient-to-b from-[#1A1A1A] to-[#121212]" data-id="k055ihfx2" data-path="components/Testimonials.js">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8" data-id="hx70r8wp0" data-path="components/Testimonials.js">
        <div className="text-center mb-16" data-id="9dac5uq38" data-path="components/Testimonials.js">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4" data-id="eyntg16uh" data-path="components/Testimonials.js">
            Trusted by <span className="bg-gradient-to-r from-[#6200EA] to-[#00E5FF] text-transparent bg-clip-text" data-id="ttv93n1wv" data-path="components/Testimonials.js">Thousands</span> of Developers
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg" data-id="mh5x068z7" data-path="components/Testimonials.js">
            Don't just take our word for it. Here's what our customers have to say.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8" data-id="pt0e5pqgf" data-path="components/Testimonials.js">
          {testimonials.map((testimonial, index) =>
          <div
            key={index}
            className="bg-[#1E1E1E] p-6 rounded-xl border border-gray-800 hover:border-[#00E5FF] transition-all" data-id="ls19ziduk" data-path="components/Testimonials.js">

              <div className="mb-6" data-id="a4sybns66" data-path="components/Testimonials.js">
                <i className="fas fa-quote-left text-[#00E5FF] text-3xl opacity-40" data-id="4otgr947t" data-path="components/Testimonials.js"></i>
              </div>
              <p className="text-gray-300 mb-6 italic" data-id="4z25ztror" data-path="components/Testimonials.js">"{testimonial.quote}"</p>
              <div className="flex items-center" data-id="4a6bs9rf2" data-path="components/Testimonials.js">
                <img
                src={testimonial.avatar}
                alt={testimonial.author}
                className="w-12 h-12 rounded-full mr-4 object-cover" data-id="t1v6d1rzc" data-path="components/Testimonials.js" />

                <div data-id="lu130s0gs" data-path="components/Testimonials.js">
                  <h4 className="text-white font-medium" data-id="82qqvecgg" data-path="components/Testimonials.js">{testimonial.author}</h4>
                  <p className="text-gray-400 text-sm" data-id="r9qei76nj" data-path="components/Testimonials.js">{testimonial.position}</p>
                </div>
              </div>
            </div>
          )}
        </div>
        
        {/* Stats section */}
        <div className="mt-20 bg-[#1E1E1E] rounded-2xl overflow-hidden border border-gray-800" data-id="enpja3w7t" data-path="components/Testimonials.js">
          <div className="grid grid-cols-1 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-gray-800" data-id="pd38wv7nb" data-path="components/Testimonials.js">
            {[
            { value: "10,000+", label: "Active Users" },
            { value: "99.9%", label: "Uptime" },
            { value: "30%", label: "Development Speed Increase" },
            { value: "24/7", label: "Customer Support" }].
            map((stat, i) =>
            <div key={i} className="p-8 text-center" data-id="egxfegp99" data-path="components/Testimonials.js">
                <div className="text-3xl font-bold text-white mb-2" data-id="1cp0jsn6v" data-path="components/Testimonials.js">{stat.value}</div>
                <div className="text-gray-400" data-id="s7tmdz2w6" data-path="components/Testimonials.js">{stat.label}</div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>);

}