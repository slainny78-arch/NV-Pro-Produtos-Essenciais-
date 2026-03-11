export interface Product {
    id: number;
    name: string;
    category: string;
    price: number;
    imagePlaceholder: string;
    isEssential: boolean;
    image?: string;
}

export const mockProducts: Product[] = [
    // Descartáveis
    { id: 201, name: 'Touca Descartável TNT (100 un)', category: 'Descartáveis', price: 12.90, imagePlaceholder: 'TD', isEssential: true, image: '/produtos/touca-plastica-descartatavel.jpg.jpg' },
    { id: 202, name: 'Lençol Descartável Papel (50m)', category: 'Descartáveis', price: 29.90, imagePlaceholder: 'LD', isEssential: true, image: '/produtos/lencol-descartavel-30g-com-elastico.jpg.jpg' },
    { id: 203, name: 'Protetor para Bancada (50 un)', category: 'Descartáveis', price: 18.50, imagePlaceholder: 'PB', isEssential: true, image: '/produtos/protetor-para-bacia-pedicure-50un.jpg.jpeg' },
    { id: 204, name: 'Bandeja Descartável (100 un)', category: 'Descartáveis', price: 39.90, imagePlaceholder: 'BD', isEssential: true, image: '/produtos/caixa-coletora-pequena.jpg.jpg' },

    // Biossegurança
    { id: 205, name: 'Luva Nitrílica Profissional (100 un)', category: 'Biossegurança', price: 49.90, imagePlaceholder: 'LN', isEssential: true, image: '/produtos/marco-boni-luva-latex-preta-p.jpg' },
    { id: 206, name: 'Máscara Descartável Tripla (50 un)', category: 'Biossegurança', price: 19.90, imagePlaceholder: 'MD', isEssential: true, image: '/produtos/mascara-descartavel-com-elastico-tripla-camada.jpg.jpg' },
    { id: 207, name: 'Álcool 70% Líquido (1L)', category: 'Biossegurança', price: 14.90, imagePlaceholder: 'AL', isEssential: true, image: '/produtos/frasco-multiuso-com-valvula-1000ml-santaclara.jpg.jpg' },
    { id: 208, name: 'Envelope para Esterilização (200 un)', category: 'Biossegurança', price: 55.00, imagePlaceholder: 'EE', isEssential: true, image: '/produtos/envelope-esterilizacao-7x20-200unidades.jpg.jpg' },

    // Unhas & Podologia
    { id: 209, name: 'Alicate Profissional Inox', category: 'Unhas & Podologia', price: 89.90, imagePlaceholder: 'AP', isEssential: false, image: '/produtos/alicate-cuticula-mundial-profissional-inox-722.jpg.jpg' },
    { id: 210, name: 'Lixa Descartável (100 un)', category: 'Unhas & Podologia', price: 15.00, imagePlaceholder: 'LX', isEssential: false, image: '/produtos/lixa1.png' },
    { id: 211, name: 'Palito de Laranjeira (100 un)', category: 'Unhas & Podologia', price: 8.50, imagePlaceholder: 'PL', isEssential: false, image: '/produtos/palito-unha-bambu-chanfro-ponta-100un.jpg.jpg' },
    { id: 212, name: 'Broca Diamantada para Motor', category: 'Unhas & Podologia', price: 35.00, imagePlaceholder: 'BR', isEssential: false, image: '/produtos/copo-dappen-de-vidro.webp' },

    // Cabeleireiro
    { id: 213, name: 'Pente Profissional de Carbono', category: 'Cabeleireiro', price: 24.90, imagePlaceholder: 'PC', isEssential: false, image: '/produtos/pente-derlin.jpeg' },
    { id: 214, name: 'Escova Térmica Profissional', category: 'Cabeleireiro', price: 65.00, imagePlaceholder: 'ET', isEssential: false, image: '/produtos/escova-ceramica-amarela-ama15.jpg.jpeg' },
    { id: 215, name: 'Grampo Invisível (100 un)', category: 'Cabeleireiro', price: 12.00, imagePlaceholder: 'GI', isEssential: false, image: '/produtos/grampo-invisivel-cabelo.jpg.jpg' },
    { id: 216, name: 'Borrifador de Água Nevoa', category: 'Cabeleireiro', price: 28.90, imagePlaceholder: 'BA', isEssential: false, image: '/produtos/pulverizador-mini-bolinha-transparente-180ml.jpg.jpg' },

    // Estética
    { id: 217, name: 'Gaze Não Tecido (500 un)', category: 'Estética', price: 22.90, imagePlaceholder: 'GZ', isEssential: false, image: '/produtos/compressa-gaze-hidrofila-13-fios-nobre.jpg.jpg' },
    { id: 218, name: 'Espátula de Plástico (50 un)', category: 'Estética', price: 9.90, imagePlaceholder: 'EP', isEssential: false, image: '/produtos/espatula-para-creme-luxo-grande-acrilica-santaclara.jpg.jpg' },
    { id: 219, name: 'Algodão Profissional Quadrado (500g)', category: 'Estética', price: 25.50, imagePlaceholder: 'AQ', isEssential: false, image: '/produtos/algodao-sussex-quadrado-95g.jpg.jpg' },
    { id: 220, name: 'Máscara Facial Desidratada (50 un)', category: 'Estética', price: 18.00, imagePlaceholder: 'MF', isEssential: false, image: '/produtos/mascara-facial-desidratada-em-tnt.santaclara.jpg.jpg' },

    // Lash & Sobrancelhas
    { id: 221, name: 'Microbrush Aplicador (100 un)', category: 'Lash & Sobrancelhas', price: 14.90, imagePlaceholder: 'MB', isEssential: false, image: '/produtos/aplicador-gloss-descartavel-rosa-para-extensao-de-cilios-100un.jpg.jpg' },
    { id: 222, name: 'Escovinha Descartável (50 un)', category: 'Lash & Sobrancelhas', price: 12.50, imagePlaceholder: 'ED', isEssential: false, image: '/produtos/escovinha-glitter-cores-variadas-50-unidades-para-extensao-de-cilios-178565.webp' },
    { id: 223, name: 'Fita Micropore Rolo', category: 'Lash & Sobrancelhas', price: 9.50, imagePlaceholder: 'FM', isEssential: false, image: '/produtos/fita-transpore-rosa-para-extensao-de-cilios-777621.webp' },
    { id: 224, name: 'Pinça de Precisão Inox', category: 'Lash & Sobrancelhas', price: 42.00, imagePlaceholder: 'PP', isEssential: false, image: '/produtos/pro-6221-p.jpg' },
];
