import { MoveRight, Check } from "lucide-react";
import RightPanel from "../RightPanel";

export default function HeroSection() {
    return (
        <section className="relative pt-24 pb-32">
                        <div className="max-w-7xl mx-auto px-8 sm:px-6 lg:px-16">
                            <div className="lg:grid lg:grid-cols-2 flex flex-col">
                                <div className="">
                                    <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-8 text-white">
                                        <span className="text-nowrap">Standard AI :</span> 
                                        <br />
                                        <span className="bg-linear-to-r from-[#4EE2EC] via-[#6967FB] to-[#4EE2EC] 
                                        bg-clip-text text-transparent animate-pulse mt-4">
                                            aucun appel ne vous échappe
                                        </span> 
                                    </h1>
                                    <p className="text-xl lg:text-2xl md:text-xl text-white max-w-xl">Gagnez du temps, réduisez les coûts et améliorez chaque conversation grâce à une IA conçue pour performer.</p>
                                <div className="mt-16">
                                <button className="flex gap-3 text-sm font-medium h-9 text-white whitespace-nowrap rounded-lg 
                                bg-linear-to-r from-[#6967FB] to-[#4EE2EC] px-4 py-2 hover:from-[#5856FA] 
                                hover:to-[#3DD1DB] transform transition-transform duration-300 hover:scale-105">
                                    prendre un rendez-vous
                                    <MoveRight />
                                </button>
                                </div>
                                <div className="flex mt-8 gap-6 flex-wrap">
                                    <div className="flex gap-3 text-white text-sm">
                                        <Check size={18} className="flex items-center justify-center p-1 rounded-full bg-linear-to-r from-[#6967FB] to-[#4EE2EC]"/>
                                        Disponible 24/7
                                    </div>
                                    <div className="flex gap-3 text-white text-sm">
                                        <Check size={18} className="flex items-center justify-center p-1 rounded-full bg-linear-to-r from-[#6967FB] to-[#4EE2EC]"/>
                                        Installation rapide
                                    </div>
                                    <div className="flex gap-3 text-white text-sm">
                                        <Check size={18} className="flex items-center justify-center p-1 rounded-full bg-linear-to-r from-[#6967FB] to-[#4EE2EC]"/>
                                        Sans engagement
                                    </div>
                                </div>
                                </div>
                                <RightPanel />
                            </div>
                        </div>
        </section>
    )
}