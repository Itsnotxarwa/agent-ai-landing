import { PhoneCall, TimerOff, BadgeCheck, CalendarCheck, GitBranch, BookOpenCheck } from "lucide-react";

export const features = [
        {
            title: "Vos clients trouvent toujours quelqu’un",
            description: "À n’importe quelle heure, nuit, week-end ou jours fériés — vos clients sont accueillis par une voix disponible, professionnelle et cohérente.",
            icon: PhoneCall,
        },
        {
            title: "Pas d’attente, pas d’irritation",
            description: "Chaque appel reçoit une réponse instantanée. Et la meilleure partie : personne ne réalise qu’il parle à une IA.",
            icon: TimerOff,
        },
        {
            title: "Des réponses fiables, sans discours inutile",
            description: "L’IA maîtrise parfaitement vos services et sait transférer l’appel dès qu’un expert est requis. Résultat : plus de confiance, moins de confusion.",
            icon: BadgeCheck,
        },
        {
            title: "Vos rendez-vous se gèrent automatiquement",
            description: "Elle vérifie votre agenda en direct, réserve un créneau et envoie la confirmation. Vous gagnez du temps, sans effort.",
            icon: CalendarCheck,
        },
        {
            title: "Un tri intelligent des appels",
            description: "Chaque demande est analysée et dirigée vers le bon service : les prospects vers les commerciaux, les questions techniques vers le support.",
            icon: GitBranch,
        },
        {
            title: "Une IA qui parle votre métier",
            description: "Que vous soyez dentiste, plombier ou avocat, elle adopte votre vocabulaire, vos tarifs et vos habitudes. Elle devient la voix précise de votre savoir-faire.",
            icon: BookOpenCheck,
        }
    ]