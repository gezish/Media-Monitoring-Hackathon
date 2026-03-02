function Pricing() {
  const plans = [
  {
    name: "Starter",
    price: 29,
    billing: "monthly",
    description: "Perfect for individuals and small projects",
    features: [
    "Up to 5 team members",
    "10 projects",
    "50GB storage",
    "Basic analytics",
    "24/7 support"],

    cta: "Start Free Trial",
    highlight: false
  },
  {
    name: "Professional",
    price: 79,
    billing: "monthly",
    description: "Ideal for growing teams and businesses",
    features: [
    "Up to 20 team members",
    "Unlimited projects",
    "250GB storage",
    "Advanced analytics",
    "Priority support",
    "Custom integrations",
    "Team collaboration tools"],

    cta: "Start Free Trial",
    highlight: true
  },
  {
    name: "Enterprise",
    price: 199,
    billing: "monthly",
    description: "For large organizations with complex needs",
    features: [
    "Unlimited team members",
    "Unlimited projects",
    "1TB storage",
    "Advanced analytics & reporting",
    "Dedicated support",
    "Custom integrations",
    "Team collaboration tools",
    "Advanced security features",
    "Custom contract"],

    cta: "Contact Sales",
    highlight: false
  }];


  return (
    <section id="pricing" className="py-20 bg-[#1A1A1A]" data-id="849sr9vws" data-path="components/Pricing.js">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8" data-id="vtn919sur" data-path="components/Pricing.js">
        <div className="text-center mb-16" data-id="zbkl49drr" data-path="components/Pricing.js">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4" data-id="9r9iboqwe" data-path="components/Pricing.js">
            Simple, Transparent <span className="bg-gradient-to-r from-[#008C44] to-[#E60000] text-transparent bg-clip-text" data-id="zfxdidsbf" data-path="components/Pricing.js">Pricing</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg" data-id="x29bhzi6d" data-path="components/Pricing.js">
            Choose the perfect plan for your needs. All plans include a 14-day free trial.
          </p>
        </div>
        
        <div className="flex justify-center mb-8" data-id="6azc8cyn8" data-path="components/Pricing.js">
          <div className="bg-[#252525] p-1 rounded-full inline-flex" data-id="yz63tacay" data-path="components/Pricing.js">
            <button className="px-6 py-2 rounded-full bg-gradient-to-r from-[#008C44] to-[#E60000] text-white" data-id="nocjlk9dz" data-path="components/Pricing.js">
              Monthly
            </button>
            <button className="px-6 py-2 rounded-full text-white" data-id="p6haem5gl" data-path="components/Pricing.js">
              Annual
            </button>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8" data-id="8wshc5o57" data-path="components/Pricing.js">
          {plans.map((plan, index) =>
          <div
            key={index}
            className={`rounded-2xl overflow-hidden ${
            plan.highlight ?
            'relative border-2 border-[#008C44] bg-[#1E1E1E]' :
            'border border-gray-800 bg-[#1E1E1E]'}`
            } data-id="ck4l95bvw" data-path="components/Pricing.js">

              {plan.highlight &&
            <div className="absolute top-0 right-0" data-id="zsvn3yp31" data-path="components/Pricing.js">
                  <div className="bg-[#008C44] text-white text-sm font-bold px-4 py-1 rounded-bl-lg" data-id="jtj7mjgyd" data-path="components/Pricing.js">
                    MOST POPULAR
                  </div>
                </div>
            }
              
              <div className="p-8" data-id="o1a2ruc2i" data-path="components/Pricing.js">
                <h3 className="text-2xl font-bold text-white mb-2" data-id="0uxiu63gd" data-path="components/Pricing.js">{plan.name}</h3>
                <div className="flex items-baseline mb-5" data-id="odgf7c8o3" data-path="components/Pricing.js">
                  <span className="text-4xl font-bold text-white" data-id="uzd7uukyt" data-path="components/Pricing.js">${plan.price}</span>
                  <span className="text-gray-400 ml-2" data-id="0noziy0bk" data-path="components/Pricing.js">/{plan.billing}</span>
                </div>
                <p className="text-gray-400 mb-6" data-id="tmhvc3nbl" data-path="components/Pricing.js">{plan.description}</p>
                
                <ul className="space-y-3 mb-8" data-id="pex11d82m" data-path="components/Pricing.js">
                  {plan.features.map((feature, i) =>
                <li key={i} className="flex items-start" data-id="309up48pu" data-path="components/Pricing.js">
                      <i className="fas fa-check text-[#008C44] mt-1 mr-3" data-id="kd069u4s9" data-path="components/Pricing.js"></i>
                      <span className="text-gray-300" data-id="ojn8vtdu8" data-path="components/Pricing.js">{feature}</span>
                    </li>
                )}
                </ul>
                
                <button
                className={`w-full py-3 px-6 rounded-full text-white font-medium transition-all ${
                plan.highlight ?
                'bg-gradient-to-r from-[#008C44] to-[#E60000] hover:shadow-lg hover:shadow-[#008C44]/20' :
                'bg-[#252525] hover:bg-[#333333] border border-gray-700'}`
                } data-id="733vb2bew" data-path="components/Pricing.js">

                  {plan.cta}
                </button>
              </div>
            </div>
          )}
        </div>
        
        <div className="mt-16 bg-[#252525] rounded-xl p-8 lg:p-12 text-center" data-id="icetyt3sl" data-path="components/Pricing.js">
          <h3 className="text-2xl font-bold text-white mb-4" data-id="oboffd6cr" data-path="components/Pricing.js">Need a custom solution?</h3>
          <p className="text-gray-400 mb-6 max-w-2xl mx-auto" data-id="gcsq4t4j1" data-path="components/Pricing.js">
            Contact our sales team for a personalized quote tailored to your organization's specific needs.
          </p>
          <a href="#" className="inline-block gradient-btn py-3 px-8 rounded-full text-white font-medium" data-id="hbaqmcfzm" data-path="components/Pricing.js">
            Contact Sales <i className="fas fa-arrow-right ml-2" data-id="q4xt51kbs" data-path="components/Pricing.js"></i>
          </a>
        </div>
      </div>
    </section>);

}