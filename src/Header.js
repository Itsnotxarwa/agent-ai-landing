export default function Header() {
    return(
    <header className="sticky top-0 z-50 border-b border-white/10 backdrop-blur-xl bg-[#1A1B2E]/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center py-4 font-bold text-white">
                {/* Place your LOGO here */}
                <div></div>
                    <div className="hidden md:flex items-center space-x-4">
                        <button className="text-sm font-medium h-10 text-white border border-white/20 
                        hover:bg-white/10 backdrop-blur-sm rounded-lg whitespace-nowrap px-4 py-2 cursor-pointer">
                            Se connecter
                        </button>
                        <button className="text-sm font-medium h-9 text-white whitespace-nowrap rounded-lg 
                        bg-linear-to-r from-[#6967FB] to-[#4EE2EC] px-4 py-2 hover:from-[#5856FA] 
                        hover:to-[#3DD1DB] transform transition-transform duration-300 hover:scale-105">
                            Nous contacter
                        </button>
                    </div>
        
                    <div className="md:hidden">
                        <button className="text-sm font-medium h-9 text-white whitespace-nowrap rounded-lg 
                        bg-linear-to-r from-[#6967FB] to-[#4EE2EC] px-4 py-2 hover:from-[#5856FA] 
                        hover:to-[#3DD1DB] transform transition-transform duration-300 hover:scale-105">
                            Nous contacter
                        </button>
                    </div>
            </div>
        </div>
    </header>
    );
}