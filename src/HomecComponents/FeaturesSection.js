import { features } from "./FeaturesData";

export default function FeaturesSection() {

    return(
        <section className="relative py-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <div className="inline-block bg-linear-to-r from-[#6967FB]/20 to-[#4EE2EC]/20 
                        backdrop-blur-sm px-6 py-2 rounded-full border border-white/10 mb-6">
                            <span className="text-sm font-medium bg-linear-to-r from-[#6967FB] to-[#4EE2EC] 
                            bg-clip-text text-transparent">Comment ça fonctionne ?</span>
                        </div>
                            <h2 className="mb-16 font-bold text-3xl text-white sm:text-4xl 
                            md:text-5xl lg:text-6xl leading-tight">Une technologie vocale qui révolutionne votre accueil
                            </h2>
                            <div className="grid grid-cols-1 lg:grid-cols-2 sm:grid-cols-2 gap-8">
                                {features.map((item, i) => { 
                                    const Icon = item.icon;
                                    return(
                                    <div key={i} className="group flex items-start justify-center">
                                        <div className="mt-1 text-white group-hover:scale-105">
                                            <div className="bg-linear-to-r from-[#6967FB] to-[#4EE2EC] rounded-2xl p-2">
                                            <Icon size={34} />
                                            </div>
                                        </div>
                                        <div className="ml-4 text-left">
                                            <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-linear-to-r group-hover:from-[#4ee2ec] group-hover:via-[#6967FB] group-hover:to-[#4ee2ec] transition-colors duration-300">{item.title}</h3>
                                            <p className="text-sm text-gray-50 leading-relaxed">{item.description}</p>
                                        </div>
                                    </div>
                                )})}
                            </div>
                    </div>
                </div>
            </section>
    )
}