import { useState, useEffect } from 'react'
import NavbarDemo from '@/components/ui/resizable-navbar-demo'

function App() {
  const [isVisible, setIsVisible] = useState(false)
  const [currentText, setCurrentText] = useState(0)
  
  const texts = [
    "SYNTHETIC COGNITION",
    "NEURAL ARCHITECTURE", 
    "QUANTUM PROCESSING"
  ]

  useEffect(() => {
    setIsVisible(true)
    const interval = setInterval(() => {
      setCurrentText((prev) => (prev + 1) % texts.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="min-h-screen bg-[#050505] text-white overflow-hidden relative">
      {/* Navbar */}
      <NavbarDemo />
      {/* Premium Background Effects */}
      <div className="absolute inset-0">
        {/* Animated Gradient Orbs */}
        <div className="absolute top-20 left-20 w-96 h-96 bg-gradient-to-r from-purple-600/20 to-blue-600/20 rounded-full blur-3xl animate-float-slow"></div>
        <div className="absolute top-40 right-20 w-80 h-80 bg-gradient-to-r from-orange-600/20 to-red-600/20 rounded-full blur-3xl animate-float-reverse"></div>
        <div className="absolute bottom-20 left-1/3 w-72 h-72 bg-gradient-to-r from-cyan-600/20 to-teal-600/20 rounded-full blur-3xl animate-float-diagonal"></div>
        
        {/* Geometric Shapes */}
        <div className="absolute top-1/4 right-1/4 w-32 h-32 border border-white/5 rotate-45 animate-spin-very-slow"></div>
        <div className="absolute bottom-1/4 left-1/4 w-24 h-24 border border-[#FF3B00]/20 animate-pulse-geometric"></div>
        
        {/* Connecting Lines */}
        <svg className="absolute inset-0 w-full h-full opacity-10" style={{pointerEvents: 'none'}}>
          <defs>
            <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FF3B00" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#0099FF" stopOpacity="0.1" />
            </linearGradient>
          </defs>
          <line x1="10%" y1="20%" x2="90%" y2="80%" stroke="url(#lineGradient)" strokeWidth="1" className="animate-dash" />
          <line x1="20%" y1="80%" x2="80%" y2="20%" stroke="url(#lineGradient)" strokeWidth="1" className="animate-dash-reverse" />
        </svg>
      </div>
      
      {/* Noise Overlay */}
      <div className="absolute inset-0 opacity-[0.02] bg-noise"></div>

      {/* Navigation - Removed since we now have the animated navbar */}

      {/* Enhanced Animated Background Rings */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
        {/* Outer Ring System */}
        <div className="w-[1000px] h-[1000px] border border-blue-500/10 rounded-full animate-spin-ultra-slow"></div>
        <div className="absolute top-20 left-20 w-[800px] h-[800px] border border-blue-500/20 rounded-full animate-spin-slow"></div>
        <div className="absolute top-32 left-32 w-[600px] h-[600px] border border-cyan-400/30 rounded-full animate-spin-reverse"></div>
        <div className="absolute top-48 left-48 w-[400px] h-[400px] border-2 border-[#FF3B00]/40 rounded-full animate-pulse-ring"></div>
        
        {/* Orbital Nodes */}
        <div className="absolute top-16 left-16 w-[800px] h-[800px] animate-spin-slow">
          <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-white rounded-full shadow-[0_0_20px_white] animate-pulse"></div>
          <div className="absolute top-1/2 -right-2 -translate-y-1/2 w-3 h-3 bg-[#FF3B00] rounded-full shadow-[0_0_15px_#FF3B00]"></div>
          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-3 h-3 bg-cyan-400 rounded-full shadow-[0_0_15px_cyan]"></div>
          <div className="absolute top-1/2 -left-2 -translate-y-1/2 w-2 h-2 bg-purple-400 rounded-full shadow-[0_0_10px_purple]"></div>
        </div>
        
        {/* Central Processing Node Enhanced */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-48 h-48 border-2 border-[#FF3B00] rounded-full flex items-center justify-center shadow-[0_0_80px_rgba(255,59,0,0.4)] bg-black/60 backdrop-blur-sm">
          <div className="w-40 h-40 bg-[#FF3B00]/10 rounded-full animate-pulse"></div>
          <div className="absolute w-32 h-32 border border-[#FF3B00]/30 rounded-full animate-spin-reverse"></div>
          <div className="absolute text-white font-mono text-xs tracking-widest">PROCESSING</div>
          <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-[#FF3B00] rounded-full animate-ping"></div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative h-screen flex flex-col justify-center items-center px-6">
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-[#050505] pointer-events-none"></div>
        
        <div className={`relative z-20 text-center max-w-5xl transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <div className="inline-flex items-center gap-3 border border-white/10 bg-white/5 px-4 py-1.5 rounded-full mb-8 backdrop-blur-sm">
            <span className="font-mono text-[10px] text-[#FF3B00] tracking-widest uppercase">v4.0.2 Stable Release</span>
          </div>
          
          <h1 className="font-bold text-6xl md:text-9xl tracking-tighter mb-6 leading-[0.9] mix-blend-screen">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-400 to-gray-600">
              {texts[currentText]}
            </span>
          </h1>
          
          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-10 font-light">
            The enterprise infrastructure layer for autonomous agents. <br />
            Zero latency. Zero hallucinations. Pure deterministic compute.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="bg-[#FF3B00] text-black px-8 py-4 font-bold text-sm uppercase tracking-widest hover:bg-white transition-all w-full sm:w-auto">
              Start Instance
            </button>
            <button className="px-8 py-4 border border-white/20 text-white font-bold text-sm uppercase tracking-widest hover:bg-white/10 transition-all w-full sm:w-auto">
              Read Whitepaper
            </button>
          </div>
        </div>
      </section>

      {/* Marquee */}
      <div className="border-y border-white/5 bg-[#080808] py-8 overflow-hidden">
        <div className="flex whitespace-nowrap animate-marquee">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="flex gap-20 px-10 items-center">
              <span className="font-bold text-2xl text-white/30 hover:text-white transition-colors">ORBITAL</span>
              <span className="font-bold text-2xl text-white/30 hover:text-white transition-colors">SYNTHETICS</span>
              <span className="font-bold text-2xl text-white/30 hover:text-white transition-colors">HYPERION</span>
              <span className="font-bold text-2xl text-white/30 hover:text-white transition-colors">VERTEX</span>
              <span className="font-bold text-2xl text-white/30 hover:text-white transition-colors">QUANTUM</span>
              <span className="font-bold text-2xl text-white/30 hover:text-white transition-colors">NVIDIA</span>
            </div>
          ))}
        </div>
      </div>

      {/* Features Grid */}
      <section className="py-32 px-6 relative">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 border-b border-white/10 pb-8">
            <div>
              <span className="text-[#FF3B00] font-mono text-xs tracking-widest block mb-2">/// CORE MODULES</span>
              <h2 className="font-bold text-white text-4xl md:text-5xl">Neural Engine</h2>
            </div>
            <div className="text-right">
              <div className="flex items-center justify-end gap-2 mb-1">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                <span className="font-mono text-xs text-white">GRID: ACTIVE</span>
              </div>
              <p className="text-gray-500 font-mono text-xs uppercase tracking-widest">
                Nodes Online: 8,492
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {/* Vector Synthesis */}
            <div className="md:col-span-2 md:row-span-2 glass-panel rounded-xl overflow-hidden relative group h-96 hover:shadow-[0_0_50px_rgba(255,59,0,0.2)] transition-all duration-500">
              <div className="scan-line"></div>
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
              <div className="absolute top-6 right-6 border border-white/20 bg-black/50 px-3 py-1 rounded text-[10px] font-mono text-[#FF3B00] animate-pulse">PROCESSING_BATCH_04</div>
              <div className="absolute bottom-0 left-0 p-8 z-10 w-full">
                <div className="w-12 h-12 bg-[#FF3B00] flex items-center justify-center mb-4 text-black font-bold rounded-lg shadow-[0_0_20px_rgba(255,59,0,0.5)] animate-glow">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
                    <polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline>
                    <line x1="12" y1="22.08" x2="12" y2="12"></line>
                  </svg>
                </div>
                <h3 className="font-bold text-2xl text-white mb-2">Vector Synthesis</h3>
                <p className="text-gray-300 text-sm max-w-sm">Embedding generation at 400k tokens/sec on dedicated H100 clusters.</p>
              </div>
            </div>

            {/* Uptime */}
            <div className="glass-panel rounded-xl p-6 flex flex-col justify-between h-48 hover:bg-white/5 transition-all duration-300 group">
              <div className="flex justify-between items-start">
                <span className="font-mono text-[10px] text-gray-500 uppercase">Uptime</span>
                <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse group-hover:animate-ping"></div>
              </div>
              <div className="text-center py-2">
                <div className="text-4xl font-bold text-white counter-animate">99.99</div>
                <div className="text-[10px] text-gray-500 mt-1">SLA Guarantee</div>
              </div>
            </div>

            {/* Encryption */}
            <div className="glass-panel rounded-xl p-6 flex flex-col justify-between overflow-hidden h-48 hover:border-[#FF3B00]/30 transition-all duration-300">
              <div className="flex items-center gap-2 text-white mb-2">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="animate-pulse">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                  <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                </svg>
                <span className="font-bold text-sm">Enclave</span>
              </div>
              <div className="relative h-12 overflow-hidden font-mono text-[9px] text-gray-600 leading-relaxed">
                <div className="animate-scroll flex flex-col">
                  <span>0x7f8d9a2b3c4d5e6f</span>
                  <span>0x1a2b3c4d5e6f7a8b</span>
                  <span>0x9c8d7e6f5a4b3c2d</span>
                  <span>0x1f2e3d4c5b6a7988</span>
                </div>
              </div>
              <div className="text-[10px] text-[#FF3B00] mt-2 flex items-center gap-1">
                <span className="w-1 h-1 bg-[#FF3B00] rounded-full animate-ping"></span> SOC2 TYPE II
              </div>
            </div>

            {/* Throughput */}
            <div className="glass-panel rounded-xl p-6 flex flex-col justify-between h-48 hover:shadow-[0_0_30px_rgba(255,59,0,0.1)] transition-all duration-300">
              <div className="flex justify-between items-center mb-2">
                <span className="font-mono text-[10px] text-gray-500 uppercase">Throughput</span>
                <svg width="14" height="14" className="text-white animate-pulse" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
                </svg>
              </div>
              <div className="flex-grow flex items-center">
                <div className="w-full bg-white/10 h-16 rounded flex items-end px-1 gap-1">
                  <div className="w-1/5 bg-[#FF3B00]/20 h-[40%] rounded-sm animate-bar-1"></div>
                  <div className="w-1/5 bg-[#FF3B00]/40 h-[60%] rounded-sm animate-bar-2"></div>
                  <div className="w-1/5 bg-[#FF3B00]/60 h-[30%] rounded-sm animate-bar-3"></div>
                  <div className="w-1/5 bg-[#FF3B00]/80 h-[80%] rounded-sm animate-bar-4"></div>
                  <div className="w-1/5 bg-[#FF3B00] h-[50%] rounded-sm animate-bar-5"></div>
                </div>
              </div>
              <div className="text-right text-[10px] text-white font-mono mt-2">4.2M REQ/S</div>
            </div>

            {/* Threat Shield */}
            <div className="glass-panel rounded-xl p-6 relative overflow-hidden group h-48 hover:bg-red-900/5 transition-all duration-300">
              <div className="absolute inset-0 bg-red-900/10 z-0"></div>
              <div className="relative z-10 flex flex-col h-full justify-between">
                <div className="flex justify-between items-start">
                  <span className="font-bold text-sm text-white">Threat Shield</span>
                  <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse group-hover:animate-ping"></div>
                </div>
                <div className="font-mono text-[10px] text-red-300/70">
                  <div className="animate-typing">&gt; SCANNING...</div>
                  <div className="animate-typing" style={{animationDelay: '1s'}}>&gt; NO THREATS</div>
                  <div className="animate-typing" style={{animationDelay: '2s'}}>&gt; PACKET_LOSS: 0%</div>
                </div>
              </div>
            </div>

            {/* New Cards */}
            {/* AI Processing */}
            <div className="glass-panel rounded-xl p-6 flex flex-col justify-between h-48 hover:border-cyan-400/30 transition-all duration-300">
              <div className="flex justify-between items-start">
                <span className="font-mono text-[10px] text-gray-500 uppercase">AI Processing</span>
                <div className="w-6 h-6 border border-cyan-400 rounded-full flex items-center justify-center animate-spin-slow">
                  <div className="w-2 h-2 bg-cyan-400 rounded-full"></div>
                </div>
              </div>
              <div className="text-center py-2">
                <div className="text-3xl font-bold text-cyan-400 mb-1">2.4K</div>
                <div className="text-[10px] text-gray-500">Models Active</div>
              </div>
            </div>

            {/* Network Status */}
            <div className="glass-panel rounded-xl p-6 flex flex-col justify-between h-48 hover:border-green-400/30 transition-all duration-300">
              <div className="flex items-center gap-2 text-white mb-2">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-green-400">
                  <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path>
                  <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path>
                </svg>
                <span className="font-bold text-sm">Network</span>
              </div>
              <div className="flex-grow flex items-center justify-center">
                <div className="relative">
                  <div className="w-16 h-16 border-4 border-green-400/20 rounded-full"></div>
                  <div className="absolute inset-0 w-16 h-16 border-4 border-green-400 rounded-full border-t-transparent animate-spin"></div>
                  <div className="absolute inset-0 flex items-center justify-center text-green-400 font-mono text-xs">98%</div>
                </div>
              </div>
            </div>

            {/* Memory Usage */}
            <div className="glass-panel rounded-xl p-6 flex flex-col justify-between h-48 hover:border-purple-400/30 transition-all duration-300">
              <div className="flex justify-between items-start">
                <span className="font-mono text-[10px] text-gray-500 uppercase">Memory Usage</span>
                <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse"></div>
              </div>
              <div className="flex-grow flex items-center">
                <div className="w-full space-y-2">
                  <div className="flex justify-between text-[8px] text-gray-500 font-mono">
                    <span>RAM</span>
                    <span>74%</span>
                  </div>
                  <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-purple-400 to-pink-400 w-[74%] rounded-full animate-pulse-slow"></div>
                  </div>
                  <div className="flex justify-between text-[8px] text-gray-500 font-mono">
                    <span>GPU</span>
                    <span>89%</span>
                  </div>
                  <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-cyan-400 to-blue-400 w-[89%] rounded-full animate-pulse-slow" style={{animationDelay: '0.5s'}}></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Response Time */}
            <div className="glass-panel rounded-xl p-6 flex flex-col justify-between h-48 hover:border-yellow-400/30 transition-all duration-300">
              <div className="flex justify-between items-start">
                <span className="font-mono text-[10px] text-gray-500 uppercase">Response Time</span>
                <svg width="14" height="14" className="text-yellow-400 animate-pulse" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"></circle>
                  <polyline points="12,6 12,12 16,14"></polyline>
                </svg>
              </div>
              <div className="flex-grow flex items-center justify-center">
                <div className="relative w-20 h-20">
                  <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                    <path
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      fill="none"
                      stroke="rgba(255,255,255,0.1)"
                      strokeWidth="2"
                    />
                    <path
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      fill="none"
                      stroke="#eab308"
                      strokeWidth="2"
                      strokeDasharray="85, 100"
                      className="animate-dash-circle"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-yellow-400 font-mono text-xs">12ms</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Data Flow */}
            <div className="md:col-span-2 glass-panel rounded-xl p-6 flex flex-col justify-between h-48 hover:border-blue-400/30 transition-all duration-300">
              <div className="flex justify-between items-start mb-4">
                <span className="font-mono text-[10px] text-gray-500 uppercase">Data Flow</span>
                <div className="flex gap-2">
                  <div className="w-2 h-2 bg-blue-400 rounded-full animate-ping"></div>
                  <div className="w-2 h-2 bg-cyan-400 rounded-full animate-ping" style={{animationDelay: '0.5s'}}></div>
                </div>
              </div>
              <div className="flex-grow flex items-center">
                <div className="w-full h-20 relative">
                  <svg className="w-full h-full" viewBox="0 0 400 80">
                    <defs>
                      <linearGradient id="flowGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.8" />
                        <stop offset="50%" stopColor="#06b6d4" stopOpacity="0.6" />
                        <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.4" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M0,40 Q100,20 200,40 T400,40"
                      fill="none"
                      stroke="url(#flowGradient)"
                      strokeWidth="3"
                      className="animate-flow"
                    />
                    <path
                      d="M0,50 Q100,60 200,50 T400,50"
                      fill="none"
                      stroke="url(#flowGradient)"
                      strokeWidth="2"
                      opacity="0.6"
                      className="animate-flow"
                      style={{animationDelay: '1s'}}
                    />
                  </svg>
                  <div className="absolute bottom-0 left-0 text-[8px] text-gray-500 font-mono">INPUT</div>
                  <div className="absolute bottom-0 right-0 text-[8px] text-gray-500 font-mono">OUTPUT</div>
                </div>
              </div>
            </div>

            {/* CPU Load */}
            <div className="glass-panel rounded-xl p-6 flex flex-col justify-between h-48 hover:border-red-400/30 transition-all duration-300">
              <div className="flex justify-between items-start">
                <span className="font-mono text-[10px] text-gray-500 uppercase">CPU Load</span>
                <div className="w-2 h-2 bg-red-400 rounded-full animate-pulse"></div>
              </div>
              <div className="flex-grow flex items-center justify-center">
                <div className="grid grid-cols-4 gap-1 w-16 h-16">
                  {[...Array(16)].map((_, i) => (
                    <div
                      key={i}
                      className="bg-red-400/20 rounded-sm animate-cpu-load"
                      style={{
                        animationDelay: `${i * 0.1}s`,
                        animationDuration: `${1 + Math.random()}s`
                      }}
                    ></div>
                  ))}
                </div>
              </div>
              <div className="text-center text-red-400 font-mono text-xs">67%</div>
            </div>

            {/* Bandwidth */}
            <div className="glass-panel rounded-xl p-6 flex flex-col justify-between h-48 hover:border-indigo-400/30 transition-all duration-300">
              <div className="flex justify-between items-start">
                <span className="font-mono text-[10px] text-gray-500 uppercase">Bandwidth</span>
                <svg width="14" height="14" className="text-indigo-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M3 3l7.07 16.97 2.51-7.39 7.39-2.51L3 3z"></path>
                  <path d="M13 13l6 6"></path>
                </svg>
              </div>
              <div className="flex-grow flex items-center">
                <div className="w-full space-y-3">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-ping"></div>
                    <span className="text-[10px] text-gray-400 font-mono">UPLOAD</span>
                    <span className="text-[10px] text-green-400 font-mono ml-auto">1.2 GB/s</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-blue-400 rounded-full animate-ping" style={{animationDelay: '0.5s'}}></div>
                    <span className="text-[10px] text-gray-400 font-mono">DOWNLOAD</span>
                    <span className="text-[10px] text-blue-400 font-mono ml-auto">3.8 GB/s</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#020202] pt-32 pb-10 px-6 border-t border-white/10 relative overflow-hidden">
        {/* Large Background Text */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none select-none pointer-events-none opacity-5">
          <span className="text-[20vw] font-bold text-white whitespace-nowrap -ml-10 animate-float-slow">NEXUS</span>
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-12 mb-16">
            {/* Left Section */}
            <div>
              <div className="flex items-center space-x-2 mb-6">
                <div className="w-10 h-10 bg-[#FF3B00] rounded-lg flex items-center justify-center animate-glow">
                  <span className="text-black font-bold text-xl">N</span>
                </div>
                <span className="font-bold text-2xl text-white tracking-tighter">
                  NEXUS<span className="text-[#FF3B00]">//</span>OS
                </span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-6">Ready to scale?</h3>
              <div className="flex gap-4">
                <input 
                  type="email" 
                  placeholder="email@company.com" 
                  className="bg-white/5 border border-white/10 px-4 py-3 rounded text-sm w-64 focus:outline-none focus:border-[#FF3B00] text-white placeholder-gray-500 transition-all"
                />
                <button className="bg-[#FF3B00] text-black px-6 py-3 rounded font-bold text-sm hover:bg-white transition-colors animate-glow">
                  JOIN
                </button>
              </div>
            </div>
            
            {/* Right Section - Links */}
            <div className="flex gap-12 text-sm text-gray-500 font-mono tracking-wider uppercase">
              <div className="flex flex-col gap-3">
                <span className="text-white font-bold">Platform</span>
                <a href="#" className="hover:text-[#FF3B00] transition-colors">API</a>
                <a href="#" className="hover:text-[#FF3B00] transition-colors">Docs</a>
                <a href="#" className="hover:text-[#FF3B00] transition-colors">Status</a>
              </div>
              <div className="flex flex-col gap-3">
                <span className="text-white font-bold">Company</span>
                <a href="#" className="hover:text-[#FF3B00] transition-colors">About</a>
                <a href="#" className="hover:text-[#FF3B00] transition-colors">Careers</a>
                <a href="#" className="hover:text-[#FF3B00] transition-colors">Contact</a>
              </div>
              <div className="flex flex-col gap-3">
                <span className="text-white font-bold">Legal</span>
                <a href="#" className="hover:text-[#FF3B00] transition-colors">Privacy</a>
                <a href="#" className="hover:text-[#FF3B00] transition-colors">Terms</a>
                <a href="#" className="hover:text-[#FF3B00] transition-colors">Security</a>
              </div>
            </div>
          </div>
          
          {/* Bottom Section */}
          <div className="border-t border-white/5 pt-6 flex flex-col md:flex-row justify-between items-center text-[10px] text-gray-600 font-mono uppercase">
            <div className="flex items-center gap-4">
              <span>© 2025 NEXUS LABS INC.</span>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
                <span className="text-green-500">SYSTEM OPERATIONAL</span>
              </div>
            </div>
            <div className="mt-2 md:mt-0 flex items-center gap-6">
              <span>TOKYO / SAN FRANCISCO / BERLIN</span>
              <div className="font-mono text-[#FF3B00] animate-pulse">v4.0.2</div>
            </div>
          </div>
        </div>

        {/* Animated Grid Lines */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:40px_40px] animate-float-diagonal opacity-30"></div>
        
        {/* Floating Orbs */}
        <div className="absolute top-20 right-20 w-32 h-32 bg-[#FF3B00]/10 rounded-full blur-2xl animate-float-slow"></div>
        <div className="absolute bottom-20 left-20 w-24 h-24 bg-cyan-400/10 rounded-full blur-2xl animate-float-reverse"></div>
      </footer>

      {/* Animated Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full opacity-10 animate-ping"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${3 + Math.random() * 3}s`
            }}
          ></div>
        ))}
      </div>
    </div>
  )
}

export default App