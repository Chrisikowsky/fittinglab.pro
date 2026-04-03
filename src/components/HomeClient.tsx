"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
    ArrowRight,
    Activity,
    Zap,
    Shield,
    ShoppingCart,
    TrendingUp,
    Users,
    Cpu,
    CheckCircle2,
    UserCheck,
    Target
} from "lucide-react";
import { cn } from "@/lib/utils";

// Dummy Data (Static parts can remain here)
const stats = [
    { label: "Umsatzsteigerung", value: "+40%", icon: TrendingUp },
    { label: "Partner-Akustiker", value: "200+", icon: Users },
    { label: "Prozesse digitalisiert", value: "100%", icon: Cpu },
];

const features = [
    {
        icon: Zap,
        title: "100 % Echt. Kein Bullshit.",
        desc: "Wir liefern keine graue Theorie. Alle Strategien stammen direkt aus unserer Ideenschmiede und wurden in erfolgreichen, inhabergeführten Akustik-Betrieben hart erprobt.",
    },
    {
        icon: UserCheck,
        title: "Persönlich & Maßgeschneidert",
        desc: "Was bewährt ist, muss trotzdem zu dir passen. Wir lassen dich nicht mit Vorlagen allein, sondern passen in der 1:1 Betreuung alles exakt auf dein Fachgeschäft an.",
    },
    {
        icon: TrendingUp,
        title: "Faire Konditionen",
        desc: "Weil wir unsere Konzepte selbst für die Praxis entwickelt haben und wissen, was funktioniert, können wir diesen Effizienzvorteil zu absoluten Bestpreisen an dich weitergeben.",
    },
    {
        icon: Target,
        title: "Ausgewählte Partner",
        desc: "Klasse statt Masse. Wir arbeiten ganz bewusst nicht mit jedem zusammen, sondern suchen uns unsere Partner gezielt aus. Es muss einfach fachlich und menschlich passen. 😉",
    },
];

// Animation Variants
const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.2 },
    },
};

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

interface Product {
    id: string;
    handle: string;
    title: string;
    description: string;
    thumbnail: string | null;
    price: string;
    defaultVariantId?: string;
}

interface HomeClientProps {
    products: Product[];
}

import { ProductCard } from "./ProductCard";

export default function HomeClient({ products }: HomeClientProps) {
    return (
        <main className="min-h-screen relative overflow-hidden bg-[var(--background)]">
            {/* Hero Background Video */}
            <div className="absolute inset-0 w-full h-screen z-0 pointer-events-none overflow-hidden">
                <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="absolute inset-0 w-full h-full object-cover opacity-90"
                >
                    <source src="/hero/bluewave_hero_low.mp4" type="video/mp4" />
                </video>
                <div className="absolute inset-0 bg-gradient-to-t from-[#3a6297]/60 via-[#3a6297]/10 to-transparent z-10" />
            </div>

            {/* Hero Section */}
            <section className="relative min-h-screen flex items-center justify-center pt-20 px-6 container mx-auto">
                <motion.div
                    initial="hidden"
                    animate="visible"
                    variants={containerVariants}
                    className="max-w-6xl mx-auto flex flex-col items-center text-center w-full px-4"
                >
                    {/* Hero Content */}
                    <div className="space-y-8 z-10 flex flex-col items-center w-full">
                        <motion.h1 variants={itemVariants} className="text-5xl lg:text-8xl font-bold tracking-tight leading-[1.1] text-slate-900">
                            Smarte Tools <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#3a6297] to-[#329ebf]">
                                für Hörakustiker
                            </span>
                        </motion.h1>

                        <motion.p variants={itemVariants} className="text-xl text-slate-800 max-w-6xl font-medium leading-relaxed drop-shadow-sm">
                            Exklusive Lösungen für inhabergeführte Akustiker, die mehr erreichen wollen. <br className="hidden md:inline" />Steigern Sie Produktivität und Kundenzufriedenheit.
                        </motion.p>

                        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4">
                            <button className="px-8 py-4 bg-[#329ebf] hover:bg-[#3a6297] text-white font-bold rounded-lg transition-all hover:scale-105 shadow-lg shadow-[#329ebf]/20">
                                Lösungen entdecken
                            </button>
                            <button className="px-8 py-4 glass-panel hover:bg-white text-slate-700 font-medium rounded-lg transition-all flex items-center gap-2 group border-slate-200">
                                Demo buchen
                                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </button>
                        </motion.div>
                    </div>
                </motion.div>
            </section>

            {/* About Section */}
            <section id="about" className="py-24 bg-gradient-to-b from-[#0f233a] to-slate-950 relative overflow-hidden z-20">
                <div className="container mx-auto px-6">
                    <div className="flex flex-col lg:flex-row items-center gap-16">
                        {/* Text Content */}
                        <div className="flex-1 bg-gradient-to-br from-[#3a6297] to-[#329ebf] p-8 md:p-12 rounded-[2rem] shadow-2xl relative overflow-hidden text-white w-full">
                            {/* Subtle background glow/overlay inside the box */}
                            <div className="absolute inset-0 bg-white/5 pointer-events-none mix-blend-overlay" />

                            <div className="relative z-10 space-y-8">
                                <motion.h2
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    className="text-2xl md:text-3xl font-bold leading-snug"
                                >
                                    Willkommen bei fittinglab – <br className="hidden md:block" />
                                    <span className="text-white/90">
                                        Der Ideenschmiede für Hörakustiker, die mehr wollen.
                                    </span>
                                </motion.h2>

                                <motion.p
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.1 }}
                                    className="text-lg text-white/90 leading-relaxed font-medium"
                                >
                                    Du bist inhabergeführter Hörakustiker, liebst dein Handwerk und möchtest dich spürbar vom Wettbewerb abheben? Dann bist du hier richtig. fittinglab ist keine Standard-Agentur, sondern eine echte Ideenschmiede für deinen Erfolg. Wir liefern dir innovative Marketingkonzepte, die durch die Decke gehen, optimieren deine internen Abläufe und integrieren Hard- und Software-Lösungen, die deine Kunden vom ersten Moment an beeindrucken.
                                </motion.p>

                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.2 }}
                                    className="pt-8 border-t border-white/20"
                                >
                                    <h3 className="text-xl font-bold mb-4">Aus der Praxis, für die Praxis.</h3>
                                    <div className="space-y-4 text-white/80 leading-relaxed">
                                        <p>
                                            Ich lebe die Hörakustik seit 2007. Meine Erfahrung basiert nicht auf grauer Theorie, sondern auf echten Kundenbegegnungen, meiner Leidenschaft für Messtechnik und Otoplastik sowie echten Vertriebserfolgen.
                                        </p>
                                        <p>
                                            Ich weiß genau, wovon ich spreche – auch unternehmerisch: 2020 habe ich selbst einen inhabergeführten Akustikbetrieb mitgegründet, der heute mit 12 Mitarbeitern an 3 Standorten erfolgreich wächst.
                                        </p>
                                        <p>
                                            Ich glaube fest daran: Eine präzise Hörgeräteanpassung verändert die Lebensqualität von Menschen enorm. fittinglab hält dir den Rücken frei und gibt dir die Werkzeuge an die Hand, damit du genau das tun kannst – fokussiert, modern und wirtschaftlich extrem erfolgreich.
                                        </p>
                                    </div>
                                </motion.div>

                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.3 }}
                                    className="pt-4"
                                >
                                    <p className="text-xl font-bold text-white tracking-wide">
                                        Lass uns gemeinsam deine Vision aufs nächste Level heben!
                                    </p>
                                </motion.div>
                            </div>
                        </div>

                        {/* Image Content */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="w-full lg:w-5/12 xl:w-4/12 relative"
                        >
                            <div className="relative aspect-[2/3] w-full rounded-2xl overflow-hidden shadow-2xl group">
                                <Image
                                    src="/hero/Christoph_Schulte_Hoerakustik.jpg"
                                    alt="Christoph Schulte Hörakustik"
                                    fill
                                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                                />
                                {/* Overlay gradient for premium feel & text readability */}
                                <div className="absolute inset-0 bg-gradient-to-t from-[#0f233a] via-[#0f233a]/20 to-transparent pointer-events-none mix-blend-multiply opacity-90" />
                                
                                {/* Signature Section on Image */}
                                <div className="absolute bottom-0 left-0 w-full p-8 md:p-10 flex flex-col gap-1 z-10 pointer-events-none">
                                    <div className="relative w-56 h-20 ml-[-5px] opacity-100 mb-1">
                                        <Image
                                            src="/Unterschrift_ChristophSchulte.svg"
                                            alt="Unterschrift Christoph Schulte"
                                            fill
                                            className="object-contain object-left brightness-0 invert"
                                        />
                                    </div>
                                    <p className="text-white font-bold text-xl leading-snug drop-shadow-lg">Christoph Schulte</p>
                                    <p className="text-white/80 text-sm md:text-base font-medium leading-relaxed drop-shadow-md">
                                        Hörakustikermeister, Betriebswirt (HwO)<br />
                                        Trainer Hörakustik & Audiologie
                                    </p>
                                </div>
                            </div>

                            {/* Decorative background elements */}
                            <div className="absolute -bottom-8 -left-8 w-64 h-64 bg-[#329ebf]/20 rounded-full blur-3xl -z-10" />
                            <div className="absolute -top-12 -right-12 w-64 h-64 bg-[#3a6297]/10 rounded-full blur-3xl -z-10" />
                        </motion.div>
                    </div>
                </div>
            </section>


            {/* Trust/Stats Bar */}
            <section className="border-y border-slate-200 bg-white/50 backdrop-blur-sm relative z-10">
                <div className="container mx-auto px-6 py-12">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="grid grid-cols-1 md:grid-cols-3 gap-8 divide-y md:divide-y-0 md:divide-x divide-slate-200"
                    >
                        {stats.map((stat, index) => (
                            <div key={index} className="flex flex-col items-center justify-center text-center p-4">
                                <stat.icon className="w-8 h-8 text-[#329ebf] mb-2 opacity-90" />
                                <span className="text-4xl font-bold text-slate-800">{stat.value}</span>
                                <span className="text-sm text-slate-500 uppercase tracking-wider mt-1 font-semibold">{stat.label}</span>
                            </div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* Feature Section */}
            <section className="py-24 bg-[#f8fafc] border-y border-slate-200 relative">
                <div className="container mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-4 tracking-tight">
                            Warum <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#3a6297] to-[#329ebf]">fittinglab</span>?
                        </h2>
                        <p className="text-slate-600 text-lg max-w-2xl mx-auto">
                            Praxiserprobte Konzepte statt leerer Agentur-Versprechen.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
                        {features.map((feature, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1, duration: 0.5 }}
                                className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-all cursor-default flex flex-col h-full border border-slate-100/50"
                            >
                                <div className="mb-6">
                                    <feature.icon className="w-8 h-8 text-[#329ebf]" strokeWidth={1.5} />
                                </div>
                                <h3 className="text-xl font-bold text-slate-800 mb-3">{feature.title}</h3>
                                <p className="text-slate-600 text-sm md:text-base leading-relaxed flex-1">
                                    {feature.desc}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Categories Bento Section */}
            <section className="py-24 bg-[#f8fafc] relative z-20">
                <div className="container mx-auto px-6">
                    <div className="mb-16">
                        <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-4 tracking-tight">
                            Unsere <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#3a6297] to-[#329ebf]">Lösungen</span>
                        </h2>
                        <p className="text-slate-600 text-lg max-w-2xl leading-relaxed">
                            Entdecke unser exklusives Portfolio an Marketingkonzepten, Tools und Services, maßgeschneidert für deinen akustischen Erfolg.
                        </p>
                    </div>

                    {/* Bento Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 auto-rows-[350px] md:auto-rows-[400px]">
                        
                        {/* 1. Performance Marketing (Large 2/3 width) */}
                        <motion.div 
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                            className="md:col-span-8 group relative rounded-3xl overflow-hidden bg-slate-900 shadow-xl cursor-default border border-slate-200"
                        >
                            {/* Background Video */}
                            <div className="absolute inset-0 z-0 overflow-hidden bg-[#0f233a]">
                                <video 
                                    autoPlay 
                                    loop 
                                    muted 
                                    playsInline
                                    className="w-full h-full object-cover opacity-50 group-hover:opacity-70 group-hover:scale-105 transition-all duration-700"
                                >
                                    <source src="/video/performance_marketing_rocket.mp4" type="video/mp4" />
                                </video>
                            </div>
                            {/* Subtle overlay effect on hover */}
                            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-[#3a6297]/30 transition-opacity duration-500 z-10 mix-blend-overlay pointer-events-none" />
                            
                            <div className="absolute bottom-0 left-0 p-8 md:p-12 z-20 w-full flex flex-col justify-end h-full bg-gradient-to-t from-black/80 via-black/20 to-transparent">
                                <div>
                                    <div className="w-12 h-1 bg-[#329ebf] rounded-full mb-4 transform group-hover:scale-x-150 origin-left transition-transform duration-500" />
                                    <h3 className="text-3xl md:text-4xl font-bold text-white mb-4 group-hover:-translate-y-2 transition-transform duration-500">Performance Marketing</h3>
                                    <p className="text-white/80 max-w-lg text-base md:text-lg opacity-80 md:opacity-0 md:group-hover:opacity-100 group-hover:-translate-y-2 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0">
                                        [Beschreibungstext für Performance Marketing folgt hier...]
                                    </p>
                                </div>
                            </div>
                        </motion.div>

                        {/* 2. Soundgrid Pro (Small 1/3 width, accent color) */}
                        <motion.div 
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.1 }}
                            className="md:col-span-4 group relative rounded-3xl overflow-hidden shadow-xl cursor-default bg-slate-900 border border-slate-200/50"
                        >
                            {/* Background Video */}
                            <div className="absolute inset-0 z-0 overflow-hidden">
                                <video 
                                    autoPlay 
                                    loop 
                                    muted 
                                    playsInline
                                    className="w-full h-full object-cover opacity-60 group-hover:opacity-80 group-hover:scale-105 transition-all duration-700"
                                >
                                    <source src="/video/soundgrid_effekt.mp4" type="video/mp4" />
                                </video>
                            </div>
                            
                            <div className="absolute bottom-0 left-0 p-8 z-20 w-full h-full flex flex-col justify-end bg-gradient-to-t from-black/80 via-black/10 to-transparent">
                                <h3 className="text-2xl font-bold text-white mb-3 group-hover:-translate-y-1 transition-transform duration-500">Soundgrid Pro</h3>
                                <p className="text-white/90 text-sm font-medium opacity-100 md:opacity-0 md:group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-500 transform translate-y-2 group-hover:translate-y-0">
                                    [Beschreibungstext für Soundgrid Pro folgt hier...]
                                </p>
                            </div>
                        </motion.div>

                        {/* 3. Hören im Abo (Medium width, video background) */}
                        <motion.div 
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                            className="md:col-span-5 group relative rounded-3xl overflow-hidden bg-slate-900 shadow-xl border border-slate-200/50 cursor-default"
                        >
                            {/* Background Video */}
                            <div className="absolute inset-0 z-0 overflow-hidden">
                                <video 
                                    autoPlay 
                                    loop 
                                    muted 
                                    playsInline
                                    className="w-full h-full object-cover opacity-60 group-hover:opacity-80 group-hover:scale-105 transition-all duration-700"
                                >
                                    <source src="/video/bestager_sport.mp4" type="video/mp4" />
                                </video>
                            </div>

                            <div className="absolute bottom-0 left-0 p-8 md:p-10 z-20 w-full h-full flex flex-col justify-end bg-gradient-to-t from-black/80 via-black/10 to-transparent">
                                <div>
                                    <h3 className="text-2xl md:text-3xl font-bold text-white mb-3 group-hover:-translate-y-1 transition-transform duration-500">Hören im <span className="text-[#329ebf]">Abo</span></h3>
                                    <p className="text-white/90 text-sm md:text-base leading-relaxed opacity-100 md:opacity-0 md:group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-500 transform translate-y-2 group-hover:translate-y-0">
                                        [Beschreibungstext für das Abo-Modell folgt hier...]
                                    </p>
                                </div>
                            </div>
                        </motion.div>

                        {/* 4. Tools (Medium 2/3 width, dark card with glow) */}
                        <motion.div 
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.3 }}
                            className="md:col-span-7 group relative rounded-3xl overflow-hidden shadow-xl cursor-default bg-slate-950 border border-slate-800"
                        >
                            <div className="absolute inset-0 bg-slate-900 z-0" />
                            {/* Decorative element */}
                            <div className="absolute -right-20 -top-20 w-80 h-80 bg-[#329ebf]/15 rounded-full blur-3xl group-hover:bg-[#329ebf]/25 transition-colors duration-700" />
                            <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-[#3a6297]/20 rounded-full blur-3xl group-hover:bg-[#3a6297]/30 transition-colors duration-700" />
                            
                            <div className="absolute bottom-0 left-0 p-8 md:p-10 z-20 w-full h-full flex flex-col justify-end bg-gradient-to-t from-black/80 to-transparent">
                                <div>
                                    <h3 className="text-3xl md:text-4xl font-bold text-white mb-3 group-hover:-translate-y-2 transition-transform duration-500">Tools</h3>
                                    <p className="text-white/70 max-w-md text-base opacity-80 md:opacity-0 md:group-hover:opacity-100 group-hover:-translate-y-2 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0">
                                        [Beschreibungstext für die Tools & Hardware folgt hier...]
                                    </p>
                                </div>
                            </div>
                        </motion.div>

                    </div>
                </div>
            </section>

            {/* Shop Section */}
            <section className="py-24 relative overflow-hidden">
                {/* Subtle background for shop */}
                <div className="absolute inset-0 bg-slate-50/50 -z-10" />

                <div className="container mx-auto px-6">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
                        <div>
                            <h2 className="text-4xl font-bold mb-2 text-slate-900">Hardware & Software <br />für Profis</h2>
                            <p className="text-slate-600">Upgrade your practice with premium tools.</p>
                        </div>
                        <button className="text-[#329ebf] hover:text-[#3a6297] font-medium flex items-center gap-2 transition-colors">
                            Alle Produkte ansehen <ArrowRight className="w-4 h-4" />
                        </button>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {products.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Footer - Dark Navy for Contrast */}
            <footer className="py-12 bg-slate-900 text-center text-slate-400 text-sm">
                <div className="container mx-auto px-6">
                    <div className="mb-8 flex justify-center opacity-50 grayscale hover:grayscale-0 transition-all">
                        <Image src="/logo_fittinglab.svg" alt="Logo" width={120} height={40} className="brightness-0 invert" />
                    </div>
                    <p className="mb-4 text-[#329ebf]">Excellence in Hearing Technology.</p>
                    <p>© {new Date().getFullYear()} FittingLab Tech GmbH. All rights reserved.</p>
                </div>
            </footer>
        </main >
    );
}
