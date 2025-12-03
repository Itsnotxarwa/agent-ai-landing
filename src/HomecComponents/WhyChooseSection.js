import { Clock, Lock, TrendingUp, BrainCircuit } from "lucide-react";

export default function WhyChooseUsSection() {
    const benefits =[
        {
            title: "Disponibilité 24h/24, 7j/7",
            despcription: "Vos clients obtiennent toujours une réponse : notre agent IA ne dort pas, ne prend pas de pause et reste opérationnel 24h/24 pour ne laisser passer aucun lead.",
            icon: Clock,
        },
        {
            title: "Sécurité et Fiabilité",
            despcription: "Vos données sont protégées par nos protocoles de sécurité avancés. Intégrez nos Callbots en toute confiance.",
            icon: Lock,
        },
        {
            title: "Réduction des coûts",
            despcription: "Économisez sur les salaires et charges sociales tout en améliorant l'efficacité de votre accueil téléphonique.",
            icon: TrendingUp
        },
        {
            title: "Intelligence artificielle avancée",
            despcription: "Nos agents IA comprennent le langage naturel et s'adaptent à votre secteur d'activité pour des échanges fluides",
            icon: BrainCircuit,
        }
    ]
    return(
                    <section className="relative py-24">
                        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                            <div className="text-center mb-16">
                                <div className="inline-block bg-linear-to-r from-[#6967FB]/20 to-[#4EE2EC]/20 
                                backdrop-blur-sm px-6 py-2 rounded-full border border-white/10 mb-6">
                                    <span className="text-sm font-medium bg-linear-to-r from-[#6967FB] to-[#4EE2EC] 
                                    bg-clip-text text-transparent">Pourquoi choisir notre Agent AI ?</span>
                                </div>
                                <h2 className="lg:text-5xl md:text-4xl text-3xl font-bold text-white mb-5">Des avantages concrets pour votre entreprise</h2>

                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                                    {benefits.map((item, i) => {
                                        const Icon = item.icon;
                                        return(
                                            <div
                                            key={i} 
                                            className="p-8 text-center relative z-10 rounded-lg shadow-sm 
                                            bg-white/5 backdrop-blur-xl border border-white/10 
                                            transition-all duration-500 hover:shadow-2xl group 
                                            overflow-hidden h-full hover:bg-white/10">
                                                <div className="absolute inset-0 bg-linear-to-br from-[#6967FB]/5 to-[#4EE2EC]/5 
                                                opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                                                <div className="flex items-center justify-center mx-auto group-hover:scale-115 transition-transform 
                                                duration-300 mb-6">
                                                    <div className="bg-linear-to-r from-[#6967FB] to-[#4EE2EC] rounded-2xl p-3.5">
                                                        <Icon size={36} className="text-white" />
                                                    </div>
                                                </div>
                                                    <h3 className="text-xl font-semibold text-white mb-4">{item.title}</h3>
                                                    <p className="text-white/70">{item.despcription}</p>
                                            </div>
                                        );
                                    })}
                                    </div>
                            </div>        
                        </div>
                    </section>
    )
}