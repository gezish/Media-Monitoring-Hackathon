function Features() {
  const features = [
  {
    icon: "fa-bolt",
    title: "Lightning Fast Performance",
    description: "Our optimized infrastructure ensures your applications run at peak performance with minimal latency."
  },
  {
    icon: "fa-shield-alt",
    title: "Enterprise-Grade Security",
    description: "Bank-level encryption and security protocols keep your data protected at all times."
  },
  {
    icon: "fa-code-branch",
    title: "Seamless Integrations",
    description: "Connect with over 200+ tools and services you already use with our simple API."
  },
  {
    icon: "fa-chart-line",
    title: "Advanced Analytics",
    description: "Gain valuable insights with real-time data visualization and comprehensive reporting."
  },
  {
    icon: "fa-robot",
    title: "AI-Powered Automation",
    description: "Let our intelligent systems handle repetitive tasks while you focus on what matters."
  },
  {
    icon: "fa-globe",
    title: "Global Infrastructure",
    description: "Distributed servers across the globe ensure low latency for users everywhere."
  }];


  return (
    <section id="features" className="py-20 bg-gradient-to-b from-[#121212] to-[#1A1A1A]" data-id="si06mecq7" data-path="components/Features.js">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8" data-id="0cx5eo2yt" data-path="components/Features.js">
        <div className="text-center mb-16" data-id="umbi3sqc9" data-path="components/Features.js">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4" data-id="ef52e2pio" data-path="components/Features.js">
            Cutting-Edge <span className="bg-gradient-to-r from-[#008C44] to-[#E60000] text-transparent bg-clip-text" data-id="7hmz8uzyb" data-path="components/Features.js">Features</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg" data-id="xyhqa1px7" data-path="components/Features.js">
            Everything you need to streamline your workflow, all in one powerful platform.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" data-id="arvra9jba" data-path="components/Features.js">
          {features.map((feature, index) =>
          <div
            key={index}
            className="bg-[#1E1E1E] p-6 rounded-xl border border-gray-800 hover:border-[#008C44] transition-all hover:shadow-lg hover:shadow-[#008C44]/10" data-id="o5iwfd0zr" data-path="components/Features.js">

              <div className="mb-4 bg-gradient-to-br from-[#008C44] to-[#E60000] w-14 h-14 rounded-full flex items-center justify-center" data-id="lppmqxzcq" data-path="components/Features.js">
                <i className={`fas ${feature.icon} text-white text-xl`} data-id="foxiul3ox" data-path="components/Features.js"></i>
              </div>
              <h3 className="text-xl font-semibold text-white mb-3" data-id="pk6faucef" data-path="components/Features.js">{feature.title}</h3>
              <p className="text-gray-400" data-id="luj559zsa" data-path="components/Features.js">{feature.description}</p>
            </div>
          )}
        </div>
        
        {/* Feature spotlight */}
        <div className="mt-20 bg-[#1E1E1E] rounded-2xl overflow-hidden border border-gray-800" data-id="1ns4m2qyu" data-path="components/Features.js">
          <div className="flex flex-col lg:flex-row" data-id="owt6bi7zb" data-path="components/Features.js">
            <div className="lg:w-1/2 p-8 lg:p-12 flex flex-col justify-center" data-id="v831dutsb" data-path="components/Features.js">
              <div className="text-[#008C44] text-sm font-semibold mb-3" data-id="erg9ueoc7" data-path="components/Features.js">FEATURE SPOTLIGHT</div>
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-6" data-id="3snivuivd" data-path="components/Features.js">
                AI-Driven Development Assistant
              </h3>
              <p className="text-gray-400 mb-8" data-id="mwjr1200m" data-path="components/Features.js">
                Our revolutionary AI assistant analyzes your codebase in real-time, suggesting optimizations, identifying bugs before they occur, and even writing code snippets based on your comments. Experience up to 300% boost in development speed.
              </p>
              <ul className="space-y-3 mb-8" data-id="hih6jg1wy" data-path="components/Features.js">
                {["Intelligent code completion", "Automated bug detection", "Architecture suggestions", "Performance optimization"].map((item, i) =>
                <li key={i} className="flex items-start" data-id="21d57agta" data-path="components/Features.js">
                    <i className="fas fa-check-circle text-[#008C44] mt-1 mr-3" data-id="jer5zf7g3" data-path="components/Features.js"></i>
                    <span className="text-gray-300" data-id="nh10ffg0i" data-path="components/Features.js">{item}</span>
                  </li>
                )}
              </ul>
              <a href="#" className="inline-block gradient-btn py-3 px-8 rounded-full text-white font-medium w-fit" data-id="88ljd3c1v" data-path="components/Features.js">
                Learn More <i className="fas fa-arrow-right ml-2" data-id="t8eqegrs1" data-path="components/Features.js"></i>
              </a>
            </div>
            <div className="lg:w-1/2 bg-[#121212] relative" data-id="571rz8v5c" data-path="components/Features.js">
              <div className="w-full h-full flex items-center justify-center bg-[#252525] p-12" data-id="palrbq4pv" data-path="components/Features.js">
                <div className="text-center" data-id="pc8q2t24h" data-path="components/Features.js">
                  <i className="fas fa-robot text-8xl text-[#008C44] mb-6" data-id="lphz9gzv5" data-path="components/Features.js"></i>
                  <div className="text-white text-xl" data-id="952m3nyu6" data-path="components/Features.js">AI-Powered Assistance</div>
                </div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-r from-[#008C44]/40 to-[#E60000]/40 mix-blend-overlay" data-id="tv0azcv7z" data-path="components/Features.js"></div>
            </div>
          </div>
        </div>
      </div>
    </section>);

}