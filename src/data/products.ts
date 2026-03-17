export interface Variation {
    id: number;
    label: string;
    price: number;
    stock?: number;
    available?: boolean;
}

export interface Product {
    id: number;
    name: string;
    category: string;
    price: number;
    imagePlaceholder: string;
    isEssential: boolean;
    image?: string;
    variations?: Variation[];
}

export const mockProducts: Product[] = [
    // Descartáveis
    { id: 201, name: 'Touca Descartável TNT (100 un)', category: 'Descartáveis', price: 12.90, imagePlaceholder: 'TD', isEssential: true, image: '/produtos/touca-plastica-descartavel.jpg' },
    { id: 202, name: 'Lençol Descartável Papel (50m)', category: 'Descartáveis', price: 29.90, imagePlaceholder: 'LD', isEssential: true, image: '/produtos/lencol-descartavel-30g-com-elastico.jpg' },
    { id: 203, name: 'Protetor para Bancada (50 un)', category: 'Descartáveis', price: 18.50, imagePlaceholder: 'PB', isEssential: true, image: '/produtos/protetor-para-bacia-pedicure-50un.jpeg' },
    { id: 204, name: 'Bandeja Descartável (100 un)', category: 'Descartáveis', price: 39.90, imagePlaceholder: 'BD', isEssential: true, image: '/produtos/caixa-coletora-pequena.jpg' },

    // Biossegurança
    { 
        id: 205, 
        name: 'Luva Nitrílica Profissional (100 un)', 
        category: 'Biossegurança', 
        price: 49.90, 
        imagePlaceholder: 'LN', 
        isEssential: true, 
        image: '/produtos/marco-boni-luva-latex-preta-p.jpg',
        variations: [
            { id: 2051, label: 'PP', price: 49.90, available: true },
            { id: 2052, label: 'P', price: 49.90, available: true },
            { id: 2053, label: 'M', price: 49.90, available: true },
            { id: 2054, label: 'G', price: 49.90, available: true }
        ]
    },
    { 
        id: 2055, 
        name: 'Luva Látex com Pó (100 un)', 
        category: 'Biossegurança', 
        price: 39.90, 
        imagePlaceholder: 'LL', 
        isEssential: false, 
        image: '/produtos/luva-latex-com-po-m-100un.jpg',
        variations: [
            { id: 2056, label: 'PP', price: 39.90, available: true },
            { id: 2057, label: 'P', price: 39.90, available: true },
            { id: 2058, label: 'M', price: 39.90, available: true },
            { id: 2059, label: 'G', price: 39.90, available: true }
        ]
    },
    { 
        id: 2060, 
        name: 'Luva de Vinil Sem Pó (100 un)', 
        category: 'Biossegurança', 
        price: 45.00, 
        imagePlaceholder: 'LV', 
        isEssential: false, 
        image: '/produtos/luva-vinil-sem-po-m-100un.jpg',
        variations: [
            { id: 2061, label: 'P', price: 45.00, available: true },
            { id: 2062, label: 'M', price: 45.00, available: true },
            { id: 2063, label: 'G', price: 45.00, available: true }
        ]
    },
    { id: 206, name: 'Máscara Descartável Tripla (50 un)', category: 'Biossegurança', price: 19.90, imagePlaceholder: 'MD', isEssential: true, image: '/produtos/mascara-descartavel-elastico-tripla-camada.jpg' },
    { id: 207, name: 'Álcool 70% Líquido (1L)', category: 'Biossegurança', price: 14.90, imagePlaceholder: 'AL', isEssential: true, image: '/produtos/santa-clara-frasco-multiuso-valvula-1000ml.jpg' },
    { id: 247, name: 'Detergente Enzimático Ciclo Zyme', category: 'Biossegurança', price: 45.00, imagePlaceholder: 'DE', isEssential: false, image: '/produtos/detergente-enzimatico-ciclo-zyme-ciclofarma.jpg' },
    { id: 248, name: 'Envelope Grau Cirúrgico (200 un)', category: 'Biossegurança', price: 58.00, imagePlaceholder: 'EG', isEssential: false, image: '/produtos/envelope-grau-cirurgico-7x20-200un.jpg' },
    { id: 208, name: 'Envelope para Esterilização (200 un)', category: 'Biossegurança', price: 55.00, imagePlaceholder: 'EE', isEssential: true, image: '/produtos/envelope-esterilizacao-7x20-200un.jpg' },

    // Unhas & Podologia
    { id: 209, name: 'Alicate Profissional Inox', category: 'Unhas & Podologia', price: 89.90, imagePlaceholder: 'AP', isEssential: false, image: '/produtos/alicate-mundial-722.jpg' },
    { id: 210, name: 'Lixa Descartável (100 un)', category: 'Unhas & Podologia', price: 15.00, imagePlaceholder: 'LX', isEssential: false, image: '/produtos/mini-lixa-unha-parda-144un.jpg' },
    { id: 211, name: 'Palito de Laranjeira (100 un)', category: 'Unhas & Podologia', price: 8.50, imagePlaceholder: 'PL', isEssential: false, image: '/produtos/palito-unha-bambu-chanfro-ponta-100un.jpg' },
    { id: 212, name: 'Broca Diamantada para Motor', category: 'Unhas & Podologia', price: 35.00, imagePlaceholder: 'BR', isEssential: false, image: '' },
    { id: 225, name: 'Esmalte Colorama Black (8ml)', category: 'Unhas & Podologia', price: 8.90, imagePlaceholder: 'ES', isEssential: false, image: '/produtos/colorama-esmalte-black-8ml.jpg' },
    { id: 226, name: 'Esmalte Colorama Boneca (8ml)', category: 'Unhas & Podologia', price: 8.90, imagePlaceholder: 'ES', isEssential: false, image: '/produtos/colorama-esmalte-boneca-8ml.jpg' },
    { id: 227, name: 'Esmalte Risqué Beijo (8ml)', category: 'Unhas & Podologia', price: 7.50, imagePlaceholder: 'ES', isEssential: false, image: '/produtos/risque-esmalte-beijo-8ml.webp' },
    { id: 228, name: 'Esmalte Risqué Bali (8ml)', category: 'Unhas & Podologia', price: 7.50, imagePlaceholder: 'ES', isEssential: false, image: '/produtos/risque-esmalte-bali-8ml.webp' },
    { id: 229, name: 'Gel Classic Blanc Vòlia (14g)', category: 'Unhas & Podologia', price: 65.00, imagePlaceholder: 'GL', isEssential: false, image: '/produtos/volia-sache-gel-classic-blanc-14g.jpg' },
    { id: 230, name: 'Gel Classic Nude Vòlia (14g)', category: 'Unhas & Podologia', price: 65.00, imagePlaceholder: 'GL', isEssential: false, image: '/produtos/volia-sache-gel-classic-nude-14g.jpg' },
    { id: 231, name: 'Esmalte Colorama 40 Graus (8ml)', category: 'Unhas & Podologia', price: 8.90, imagePlaceholder: 'ES', isEssential: false, image: '/produtos/colorama-esmalte-40grau-8ml.jpg' },
    { id: 232, name: 'Esmalte Risqué Carmim (8ml)', category: 'Unhas & Podologia', price: 7.50, imagePlaceholder: 'ES', isEssential: false, image: '/produtos/risque-esmalte-carmim-8ml.webp' },
    { id: 233, name: 'Amaciante de Cutículas Repós (900ml)', category: 'Unhas & Podologia', price: 24.90, imagePlaceholder: 'AC', isEssential: false, image: '/produtos/repos-amaciante-cuticulas-900ml.jpg' },

    // Cabeleireiro
    { id: 213, name: 'Pente Profissional de Carbono', category: 'Cabeleireiro', price: 24.90, imagePlaceholder: 'PC', isEssential: false, image: '/produtos/pente-derlin-carbono.jpeg' },
    { id: 214, name: 'Escova Térmica Profissional', category: 'Cabeleireiro', price: 65.00, imagePlaceholder: 'ET', isEssential: false, image: '/produtos/escova-ceramica-amarela-ama15.jpeg' },
    { id: 215, name: 'Grampo Invisível (100 un)', category: 'Cabeleireiro', price: 12.00, imagePlaceholder: 'GI', isEssential: false, image: '/produtos/grampo-invisivel-cabelo.jpg' },
    { id: 216, name: 'Borrifador de Água Nevoa', category: 'Cabeleireiro', price: 28.90, imagePlaceholder: 'BA', isEssential: false, image: '/produtos/pulverizador-mini-bolinha-transparente-180ml.jpg' },
    { id: 234, name: 'Capa de Corte Cetim', category: 'Cabeleireiro', price: 35.00, imagePlaceholder: 'CC', isEssential: false, image: '/produtos/capa-corte-cetim.jpeg' },
    { id: 235, name: 'Plaquete para Mechas Dompel', category: 'Cabeleireiro', price: 15.00, imagePlaceholder: 'PM', isEssential: false, image: '/produtos/dompel-plaquete-mechas.jpg' },
    { id: 236, name: 'Pente Separador Santa Clara', category: 'Cabeleireiro', price: 6.50, imagePlaceholder: 'PS', isEssential: false, image: '/produtos/santa-clara-pente-separador-mecha.jpg' },
    { id: 237, name: 'Escova Carbono CBB33', category: 'Cabeleireiro', price: 42.00, imagePlaceholder: 'EC', isEssential: false, image: '/produtos/escova-carbono-cbb33.jpeg' },
    { id: 238, name: 'Piranha Plástica (6 un)', category: 'Cabeleireiro', price: 12.00, imagePlaceholder: 'PP', isEssential: false, image: '/produtos/santa-clara-piranha-plastica-preta-6un.jpg' },

    // Estética
    { id: 217, name: 'Gaze Não Tecido (500 un)', category: 'Estética', price: 22.90, imagePlaceholder: 'GZ', isEssential: false, image: '/produtos/nobre-compressa-gaze-13fio-240grs.jpeg' },
    { id: 218, name: 'Espátula de Plástico (50 un)', category: 'Estética', price: 9.90, imagePlaceholder: 'EP', isEssential: false, image: '/produtos/santa-clara-espatula-para-creme-luxo-acrilica.jpg' },
    { id: 219, name: 'Algodão Profissional Quadrado (500g)', category: 'Estética', price: 25.50, imagePlaceholder: 'AQ', isEssential: false, image: '/produtos/sussex-algodao-quadradinho-95g.jpg' },
    { id: 220, name: 'Máscara Facial Desidratada (50 un)', category: 'Estética', price: 18.00, imagePlaceholder: 'MF', isEssential: false, image: '/produtos/santa-clara-mascara-facial-desidratada-tnt.jpg' },
    { id: 239, name: 'Papel Depilação TNT (80g)', category: 'Estética', price: 29.90, imagePlaceholder: 'PD', isEssential: false, image: '/produtos/santa-clara-papel-depilacao-tnt80g.jpg' },
    { id: 240, name: 'Cera Depilatória Perolada (250g)', category: 'Estética', price: 38.00, imagePlaceholder: 'CD', isEssential: false, image: '/produtos/depilmiel-cera-depilatoria-perolada-250g.jpg' },
    { id: 241, name: 'Folhas Depilação (16 un)', category: 'Estética', price: 14.50, imagePlaceholder: 'FD', isEssential: false, image: '/produtos/depilmania-folha-depilacao-16un.jpg' },
    { id: 242, name: 'Gel Pós-Depilação Camomila', category: 'Estética', price: 19.90, imagePlaceholder: 'GP', isEssential: false, image: '/produtos/depilmania-gel-pos-depilacao-camomila.jpg' },

    // Lash & Sobrancelhas
    { id: 221, name: 'Microbrush Aplicador (100 un)', category: 'Lash & Sobrancelhas', price: 14.90, imagePlaceholder: 'MB', isEssential: false, image: '/produtos/aplicador-gloss-cilios-100un.jpg' },
    { id: 222, name: 'Escovinha Descartável (50 un)', category: 'Lash & Sobrancelhas', price: 12.50, imagePlaceholder: 'ED', isEssential: false, image: '/produtos/escovinha-glitter-extensao-cilios-100un.webp' },
    { id: 223, name: 'Fita Micropore Rolo', category: 'Lash & Sobrancelhas', price: 9.50, imagePlaceholder: 'FM', isEssential: false, image: '/produtos/fita-transpore-rosa-extensao-cilios-1un.webp' },
    { id: 224, name: 'Pinça de Precisão Inox', category: 'Lash & Sobrancelhas', price: 42.00, imagePlaceholder: 'PP', isEssential: false, image: '/produtos/pinca-precisao-inox-pro-6221.jpg' },
    { id: 243, name: 'Anel Batoque (100 un)', category: 'Lash & Sobrancelhas', price: 15.00, imagePlaceholder: 'AB', isEssential: false, image: '/produtos/anel-batoque-100un.webp' },
    { id: 244, name: 'Escovinha de Cílios Glitter (50 un)', category: 'Lash & Sobrancelhas', price: 18.00, imagePlaceholder: 'EC', isEssential: false, image: '/produtos/escovinha-glitter-cores-variadas-para-extensao-de-cilios-100un.webp' },
    { id: 245, name: 'Pad Gel Protetor (50 pares)', category: 'Lash & Sobrancelhas', price: 45.00, imagePlaceholder: 'PG', isEssential: false, image: '/produtos/padgel-protetor-palpebras-50pares.webp' },
    { id: 246, name: 'Aplicador Gloss Glitter (50 un)', category: 'Lash & Sobrancelhas', price: 16.90, imagePlaceholder: 'AG', isEssential: false, image: '/produtos/aplicador-gloss-descartavel-glitter-50un.jpg' },
];
