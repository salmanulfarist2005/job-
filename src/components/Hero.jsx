const Hero = () => {
  return (
    <div className="relative bg-[#0f111a] text-white py-20 px-8 text-center overflow-hidden">
      {/* Background styling to mimic the "speed/lines" effect from design */}
      <div className="absolute inset-0 opacity-30 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-orange-900/40 via-[#0f111a] to-[#0f111a]"></div>
      

      <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center">
        <p className="text-sm font-semibold tracking-wide text-gray-300 mb-4 uppercase">
          Unleash Your Potential: Join a Team of Innovators
        </p>
        <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
          Explore limitless possibilities and create a legacy with a company that makes a difference
        </h1>
        <p className="text-gray-400 max-w-3xl text-sm leading-relaxed mb-8">
          Ready to make a difference? Join our passionate team of creators, innovators, and changemakers. We invest in your personal and professional growth, providing a collaborative and dynamic environment to achieve your goals. Make your mark on the world with us.
        </p>
        <button 
          onClick={() => document.getElementById('openings')?.scrollIntoView({ behavior: 'smooth' })}
          className="bg-brand-primary hover:bg-orange-600 text-white font-medium py-3 px-8 rounded transition-colors"
        >
          See Openings Below
        </button>
      </div>
    </div>
  );
};

export default Hero;
