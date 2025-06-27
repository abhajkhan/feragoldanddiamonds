export default function ComingSoon() {
    return (
      <div className="relative min-h-screen w-full overflow-hidden">
        {/* Background with overlay */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('/collections-bg.jpg')",
          }}
        >
          {/* Gradient overlay for better text readability */}
          <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/50 to-black/70"></div>
          {/* Additional blur overlay for fade effect */}
          <div className="absolute inset-0 "></div>
        </div>
  
        {/* Content */}
        <div className="relative z-10 flex min-h-screen items-center justify-center px-4 py-8">
          <div className="w-full max-w-2xl mx-auto">
            {/* Main card */}
            <div className="group relative">
              {/* Glassmorphism effect */}
              <div className="absolute -inset-1 bg-gradient-to-r from-white/20 to-white/10 rounded-3xl blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
              
              <div className="relative bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 md:p-12 text-center shadow-2xl">
                {/* Decorative elements */}
                {/* <div className="absolute top-4 left-4 w-8 h-8 border-l-2 border-t-2 border-white/30 rounded-tl-lg"></div>
                <div className="absolute top-4 right-4 w-8 h-8 border-r-2 border-t-2 border-white/30 rounded-tr-lg"></div>
                <div className="absolute bottom-4 left-4 w-8 h-8 border-l-2 border-b-2 border-white/30 rounded-bl-lg"></div>
                <div className="absolute bottom-4 right-4 w-8 h-8 border-r-2 border-b-2 border-white/30 rounded-br-lg"></div> */}
  
                {/* Main heading */}
                <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black text-white mb-6 tracking-tight">
                  <span className="bg-gradient-to-r from-white via-white to-white/80 bg-clip-text text-transparent drop-shadow-2xl">
                    Coming Soon
                  </span>
                </h1>
  
                {/* Subtitle */}
                <div className="space-y-4 mb-8">
                  <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-white/90 font-light leading-relaxed max-w-lg mx-auto">
                  Something beautiful is on its way. Our curated collections of jewelry will be unveiled soon—stay tuned for a touch of elegance.
                  </p>
                  <div className="w-16 h-px bg-gradient-to-r from-transparent via-white/60 to-transparent mx-auto"></div>
                  {/* <p className="text-sm sm:text-base md:text-lg text-white/70 font-light">
                    Stay tuned for the reveal
                  </p> */}
                </div>
  
                {/* Loading animation */}
                <div className="flex justify-center space-x-2 mb-2">
                  <div className="w-2 h-2 bg-white/60 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-white/60 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                  <div className="w-2 h-2 bg-white/60 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                </div>
  
              </div>
            </div>
          </div>
        </div>
  
        {/* Floating particles effect */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-white/20 rounded-full animate-ping" style={{ animationDelay: '0s', animationDuration: '4s' }}></div>
          <div className="absolute top-3/4 right-1/4 w-1 h-1 bg-white/30 rounded-full animate-ping" style={{ animationDelay: '2s', animationDuration: '6s' }}></div>
          <div className="absolute top-1/2 left-3/4 w-1.5 h-1.5 bg-white/15 rounded-full animate-ping" style={{ animationDelay: '4s', animationDuration: '5s' }}></div>
        </div>
      </div>
    );
  }