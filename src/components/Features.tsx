export default function Features() {
    const cards = [
        {
            title: "Entrega rápida",
            description: "Reposição ágil para profissionais que não podem parar o atendimento.",
            icon: (
                <svg className="w-10 h-10 text-accent mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                </svg>
            ),
            bg: "bg-[#F5F1ED]",
            text: "text-[#111111]"
        },
        {
            title: "Produtos essenciais",
            description: "Itens indispensáveis para a rotina profissional da beleza.",
            icon: (
                <svg className="w-10 h-10 text-accent mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                </svg>
            ),
            bg: "bg-[#111111]",
            text: "text-[#F5F1ED]"
        },
        {
            title: "Exclusivo para profissionais",
            description: "Curadoria pensada para quem vive da beleza todos os dias.",
            icon: (
                <svg className="w-10 h-10 text-accent mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
            ),
            bg: "bg-[#F5F1ED]",
            text: "text-[#111111]"
        }
    ];

    return (
        <section className="grid md:grid-cols-3 min-h-[400px]">
            {cards.map((card, idx) => (
                <div key={idx} className={`${card.bg} ${card.text} flex flex-col items-center justify-center text-center p-12 transition-colors`}>
                    {card.icon}
                    <h3 className="text-2xl font-bold font-heading mb-1 uppercase tracking-wider">{card.title}</h3>
                    <p className="opacity-80 leading-relaxed max-w-xs mx-auto mt-4">{card.description}</p>
                </div>
            ))}
        </section>
    );
}
