import { useState, useEffect, useMemo } from "react";
import { Clock } from "lucide-react";

export default function RightPanel() {
     const messages = useMemo(() => [
            { text: "Bonjour, je souhaiterais obtenir des informations sur vos services.", sender: "client", time: "00:12" },
            { text: "Bonjour, je souhaiterais obtenir des informations sur vos services.", sender: "client", time: "00:12" },
            { text: "Bonjour et merci de votre appel ! Je suis l'assistant virtuel de l'entreprise. Comment puis-je vous aider aujourd'hui ?", sender: "bot", time: "00:18" },
            { text: "J'aimerais prendre rendez-vous avec un conseiller.", sender: "client", time: "00:25" },
            { text: "Bien sûr ! Je peux vous proposer plusieurs créneaux disponibles. Préférez-vous en début ou fin de semaine ?", sender: "bot", time: "00:32" },
        ], []);
    
        const [visibleMessages, setVisibleMessages] = useState([]);
    
          useEffect(() => {
        let index = 0;
    
        const interval = setInterval(() => {
          if (index < messages.length) {
            setVisibleMessages(prev => [...prev, messages[index]]);
            index++;
          } else {
            setTimeout(() => {
              setVisibleMessages([]); 
              index = 0; 
            }, 1500); 
          }
        }, 1500);
    
        return () => clearInterval(interval);
      }, [messages]);
    return(
         <div className="relative hidden lg:block">
                            <div className=" relative bg-[#1A1B2E]/80 backdrop-blur-xl border 
                         border-white/10 rounded-3xl shadow-2xl overflow-hidden p-8 h-[600px] flex flex-col">
                                <div className="w-full flex items-center justify-between">
                                    <div className="relative flex items-center gap-3">
                                        <div className="relative w-4 h-4 bg-[#4EE2EC] rounded-full animate-pulse">
                                            <div className="absolute inset-0 bg-[#4EE2EC] rounded-full blur-sm opacity-50"></div>
                                        </div>
                                        <span className="font-semibold text-white">Appel entrant</span>
                                    </div>
                                    <div className="flex gap-2 items-center text-white/60">
                                        <span className="text-sm">Client potentiel</span>
                                        <div className="flex items-center bg-white/10 px-3 py-1 rounded-full">
                                            <Clock size={12} />
                                            <span className="text-xs">12/11/2025 16:53:37</span>
                                        </div>
                                    </div>
                                </div>
                              {/* Messages */}
        <div className="flex-1 flex flex-col space-y-4 overflow-hidden mt-12">
          {visibleMessages.map((msg, i) => msg && (
            <div key={i} className={`flex ${msg.sender === "bot" ? "justify-end" : "justify-start"} animate-fadeIn`}>
              <div className={`${msg.sender === "bot" ? "bg-[#4EE2EC]/10" : "bg-white/10"} border border-gray-50/10 text-xs text-white px-4 py-2 rounded-xl max-w-[70%]`}>
                {msg.text}
                <p className="text-xs text-white/50 mt-1 text-right">{msg.time}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="mt-4 text-white/70 text-sm flex items-center gap-2 justify-center">
        <div className="bg-linear-to-r from-[#6967FB]/20 to-[#4EE2EC]/20 backdrop-blur-sm 
        px-6 py-3 rounded-full border border-white/10 flex items-center space-x-1">
            <span className="w-2 h-2 bg-[#4EE2EC] rounded-full animate-bounce"></span>
            <span className="w-2 h-2 bg-[#4EE2EC] rounded-full animate-bounce"></span>
            <span className="w-2 h-2 bg-[#4EE2EC] rounded-full animate-bounce"></span>
            <span>L'agent IA traite l'appel...</span> 
        </div>
        </div>
    </div>
</div>

    )
}