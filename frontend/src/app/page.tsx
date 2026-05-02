export default function Home() {
  return (
    <div className="relative flex items-center justify-center min-h-screen overflow-hidden bg-[#0a0a0a] text-white">
      {/* Unique Background: Animated Mesh Gradient */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-900/20 blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-purple-900/20 blur-[120px] animate-pulse delay-700" />
      </div>

      {/* Main Card: Glassmorphism Design */}
      <div className="relative z-10 w-full max-w-md p-8 mx-4 border border-white/10 rounded-3xl bg-white/5 backdrop-blur-xl shadow-2xl">
        
        {/* Unique Feature: Live Status Pulse */}
        <div className="flex justify-center mb-6">
          <div className="relative flex items-center gap-2 px-3 py-1 text-xs font-medium tracking-wider uppercase border rounded-full bg-green-500/10 border-green-500/20 text-green-400">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            System Live: Processing Events
          </div>
        </div>

        <div className="text-center">
          <h1 className="text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-500">
            MeterFlow
          </h1>
          
          <p className="mt-4 text-gray-400 leading-relaxed">
            The infrastructure for <span className="text-white font-medium">usage-based</span> billing. Scale your API revenue with real-time metering.
          </p>

          <div className="mt-8 space-y-3">
            <a
              href="/dashboard"
              className="group relative flex items-center justify-center w-full px-6 py-3 font-semibold text-black transition-all bg-white rounded-xl hover:bg-gray-200 active:scale-95"
            >
              Go to Dashboard
              <svg className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </a>
            
            <button className="w-full px-6 py-3 text-sm font-medium transition-colors border border-white/10 rounded-xl hover:bg-white/5">
              View API Docs
            </button>
          </div>
        </div>

        {/* Subtle Bottom Metric Detail */}
        <div className="pt-8 mt-8 border-t border-white/5">
          <div className="flex justify-between text-[10px] uppercase tracking-widest text-gray-500">
            <span>Latency: 12ms</span>
            <span>Uptime: 99.99%</span>
          </div>
        </div>
      </div>
    </div>
  );
}