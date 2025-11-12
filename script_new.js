// Dados simulados para demonstração
const destinationsData = [
    {
        id: 1,
        name: "Santorini, Grécia",
        image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=400&h=200&fit=crop",
        rating: 4.8,
        reviews: 2847,
        ideal: "Perfeito para casais que buscam romance e paisagens deslumbrantes",
        baseIdeal: "Perfeito para casais que buscam romance e paisagens deslumbrantes",
        baseItinerary: [
            { day: 1, activity: "Chegada e exploração de Fira" },
            { day: 2, activity: "Passeio de barco e praias vermelhas" },
            { day: 3, activity: "Oia e pôr do sol famoso" },
            { day: 4, activity: "Degustação de vinhos locais" },
            { day: 5, activity: "Relaxamento e compras" }
        ],
        bestTime: "Abril a Outubro - clima ameno e menos multidões",
        budget: {
            total: "R$ 8.500",
            accommodation: "R$ 3.200",
            food: "R$ 2.100",
            activities: "R$ 1.800",
            transport: "R$ 1.400"
        },
        touristRating: 4.6,
        touristComments: ["Lugar mágico!", "Pôr do sol inesquecível", "Casal perfeito"],
        neighborhoods: ["Oia - Romântico", "Fira - Movimentado", "Imerovigli - Luxuoso"],
        itinerary: [
            { day: 1, activity: "Chegada e exploração de Fira" },
            { day: 2, activity: "Passeio de barco e praias vermelhas" },
            { day: 3, activity: "Oia e pôr do sol famoso" },
            { day: 4, activity: "Degustação de vinhos locais" },
            { day: 5, activity: "Relaxamento e compras" }
        ],
        transport: {
            recommended: "Carro alugado",
            reason: "Flexibilidade para explorar a ilha",
            alternatives: ["Ônibus local", "Táxi", "Quadriciclo"]
        },
        experiences: [
            { icon: "fas fa-camera", name: "Pôr do sol em Oia" },
            { icon: "fas fa-ship", name: "Passeio de barco" },
            { icon: "fas fa-wine-glass", name: "Degustação de vinhos" },
            { icon: "fas fa-swimming-pool", name: "Praias únicas" }
        ],
        practical: {
            visa: "Não necessário para brasileiros (até 90 dias)",
            currency: "Euro (EUR)",
            language: "Grego (Inglês amplamente falado)"
        },
        tags: ["praia", "relaxamento", "gastronomia"]
    },
    {
        id: 2,
        name: "Tóquio, Japão",
        image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=400&h=200&fit=crop",
        rating: 4.7,
        reviews: 3521,
        ideal: "Ideal para quem busca cultura, tecnologia e gastronomia única",
        baseIdeal: "Ideal para quem busca cultura, tecnologia e gastronomia única",
        baseItinerary: [
            { day: 1, activity: "Chegada e Shibuya Crossing" },
            { day: 2, activity: "Templo Senso-ji e Asakusa" },
            { day: 3, activity: "Mercado Tsukiji e Ginza" },
            { day: 4, activity: "Harajuku e Meiji Shrine" },
            { day: 5, activity: "Akihabara e eletrônicos" },
            { day: 6, activity: "Dia livre para compras" },
            { day: 7, activity: "Despedida e últimas compras" }
        ],
        bestTime: "Março a Maio ou Setembro a Novembro - clima agradável",
        budget: {
            total: "R$ 12.000",
            accommodation: "R$ 4.500",
            food: "R$ 3.000",
            activities: "R$ 2.500",
            transport: "R$ 2.000"
        },
        touristRating: 4.7,
        touristComments: ["Cultura fascinante!", "Comida incrível", "Muito organizado"],
        neighborhoods: ["Shibuya - Moderno", "Asakusa - Tradicional", "Ginza - Luxo"],
        itinerary: [
            { day: 1, activity: "Chegada e Shibuya Crossing" },
            { day: 2, activity: "Templo Senso-ji e Asakusa" },
            { day: 3, activity: "Mercado Tsukiji e Ginza" },
            { day: 4, activity: "Harajuku e Meiji Shrine" },
            { day: 5, activity: "Akihabara e eletrônicos" },
            { day: 6, activity: "Dia livre para compras" },
            { day: 7, activity: "Despedida e últimas compras" }
        ],
        transport: {
            recommended: "Transporte público",
            reason: "Sistema eficiente e econômico",
            alternatives: ["Táxi", "Bicicleta", "Caminhada"]
        },
        experiences: [
            { icon: "fas fa-torii-gate", name: "Templos tradicionais" },
            { icon: "fas fa-utensils", name: "Culinária japonesa" },
            { icon: "fas fa-shopping-bag", name: "Shopping em Harajuku" },
            { icon: "fas fa-robot", name: "Tecnologia em Akihabara" }
        ],
        practical: {
            visa: "Não necessário para brasileiros (até 90 dias)",
            currency: "Iene Japonês (JPY)",
            language: "Japonês (Inglês limitado)"
        },
        tags: ["cidade", "cultura", "gastronomia", "historia"]
    },
    {
        id: 3,
        name: "Patagônia, Argentina",
        image: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=400&h=200&fit=crop",
        rating: 4.9,
        reviews: 1892,
        ideal: "Perfeito para aventureiros que amam natureza selvagem",
        baseIdeal: "Perfeito para aventureiros que amam natureza selvagem",
        baseItinerary: [
            { day: 1, activity: "Chegada em El Calafate" },
            { day: 2, activity: "Glaciar Perito Moreno" },
            { day: 3, activity: "Viagem para El Chalten" },
            { day: 4, activity: "Trekking Laguna de los Tres" },
            { day: 5, activity: "Cerro Torre base trek" },
            { day: 6, activity: "Ushuaia - Parque Nacional" },
            { day: 7, activity: "Canal Beagle e despedida" }
        ],
        bestTime: "Dezembro a Março - verão no hemisfério sul",
        budget: {
            total: "R$ 6.800",
            accommodation: "R$ 2.200",
            food: "R$ 1.500",
            activities: "R$ 2.100",
            transport: "R$ 1.000"
        },
        touristRating: 4.9,
        touristComments: ["Natureza impressionante!", "Aventura única", "Paisagens de tirar o fôlego"],
        neighborhoods: ["El Calafate - Base glaciares", "El Chalten - Trekking", "Ushuaia - Fim do mundo"],
        itinerary: [
            { day: 1, activity: "Chegada em El Calafate" },
            { day: 2, activity: "Glaciar Perito Moreno" },
            { day: 3, activity: "Viagem para El Chalten" },
            { day: 4, activity: "Trekking Laguna de los Tres" },
            { day: 5, activity: "Cerro Torre base trek" },
            { day: 6, activity: "Ushuaia - Parque Nacional" },
            { day: 7, activity: "Canal Beagle e despedida" }
        ],
        transport: {
            recommended: "Carro alugado + voos internos",
            reason: "Distâncias longas e flexibilidade",
            alternatives: ["Ônibus de turismo", "Tours organizados"]
        },
        experiences: [
            { icon: "fas fa-mountain", name: "Trekking épico" },
            { icon: "fas fa-icicles", name: "Glaciares milenares" },
            { icon: "fas fa-binoculars", name: "Observação da fauna" },
            { icon: "fas fa-camera", name: "Fotografia de paisagens" }
        ],
        practical: {
            visa: "Não necessário para brasileiros",
            currency: "Peso Argentino (ARS)",
            language: "Espanhol"
        },
        tags: ["natureza", "aventura"]
    }
];

// Destinos alternativos específicos
function getAlternativeDestinations() {
    return [
        {
            id: 4,
            name: "Bariloche, Argentina",
            image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=200&fit=crop",
            rating: 4.7,
            reviews: 1834,
            ideal: "Destino perfeito para neve e esportes de inverno",
            baseIdeal: "Destino perfeito para neve e esportes de inverno",
            bestTime: "Junho a Setembro - temporada de neve",
            budget: { total: "R$ 7.500", accommodation: "R$ 2.500", food: "R$ 1.800", activities: "R$ 2.200", transport: "R$ 1.000" },
            touristRating: 4.7,
            touristComments: ["Neve incrível!", "Esqui fantástico", "Paisagens alpinas"],
            neighborhoods: ["Centro - Movimentado", "Cerro Catedral - Esqui", "Llao Llao - Luxo"],
            itinerary: [
                { day: 1, activity: "Chegada e centro de Bariloche" },
                { day: 2, activity: "Cerro Catedral - esqui e snowboard" },
                { day: 3, activity: "Circuito Chico e paisagens" },
                { day: 4, activity: "Cerro Otto e teleférico" }
            ],
            baseItinerary: [
                { day: 1, activity: "Chegada e centro de Bariloche" },
                { day: 2, activity: "Cerro Catedral - esqui e snowboard" },
                { day: 3, activity: "Circuito Chico e paisagens" },
                { day: 4, activity: "Cerro Otto e teleférico" }
            ],
            transport: { recommended: "Avião + transfer", reason: "Acesso direto às pistas", alternatives: ["Ônibus"] },
            experiences: [
                { icon: "fas fa-skiing", name: "Esqui e snowboard" },
                { icon: "fas fa-snowflake", name: "Paisagens nevadas" },
                { icon: "fas fa-mountain", name: "Montanhas dos Andes" },
                { icon: "fas fa-camera", name: "Lagos cristalinos" }
            ],
            practical: { visa: "Não necessário", currency: "Peso Argentino (ARS)", language: "Espanhol" },
            tags: ["neve", "aventura", "natureza"]
        },
        {
            id: 5,
            name: "Paris, França",
            image: "https://images.unsplash.com/photo-1502602898536-47ad22581b52?w=400&h=200&fit=crop",
            rating: 4.6,
            reviews: 5432,
            ideal: "Capital mundial da cultura e dos museus",
            baseIdeal: "Capital mundial da cultura e dos museus",
            bestTime: "Abril a Junho ou Setembro a Outubro - clima agradável",
            budget: { total: "R$ 18.000", accommodation: "R$ 6.000", food: "R$ 4.500", activities: "R$ 4.000", transport: "R$ 3.500" },
            touristRating: 4.6,
            touristComments: ["Cidade luz!", "Museus incríveis", "Arte em cada esquina"],
            neighborhoods: ["Marais - Histórico", "Saint-Germain - Artístico", "Montmartre - Boêmio"],
            itinerary: [
                { day: 1, activity: "Chegada e Torre Eiffel" },
                { day: 2, activity: "Louvre e Tuileries" },
                { day: 3, activity: "Museu d'Orsay e Montmartre" },
                { day: 4, activity: "Versailles" },
                { day: 5, activity: "Notre-Dame e Sainte-Chapelle" }
            ],
            baseItinerary: [
                { day: 1, activity: "Chegada e Torre Eiffel" },
                { day: 2, activity: "Louvre e Tuileries" },
                { day: 3, activity: "Museu d'Orsay e Montmartre" },
                { day: 4, activity: "Versailles" },
                { day: 5, activity: "Notre-Dame e Sainte-Chapelle" }
            ],
            transport: { recommended: "Metrô", reason: "Sistema eficiente e econômico", alternatives: ["Bicicleta", "Caminhada"] },
            experiences: [
                { icon: "fas fa-university", name: "Museu do Louvre" },
                { icon: "fas fa-landmark", name: "Torre Eiffel" },
                { icon: "fas fa-palette", name: "Arte e cultura" },
                { icon: "fas fa-utensils", name: "Gastronomia francesa" }
            ],
            practical: { visa: "Necessário para brasileiros", currency: "Euro (EUR)", language: "Francês (Inglês limitado)" },
            tags: ["cidade", "museu", "historia", "gastronomia"]
        }
    ];
}

// Filtrar e personalizar destinos baseado em todos os parâmetros
function filterDestinations(formData) {
    // Todos os destinos disponíveis
    const allDestinations = [...destinationsData, ...getAlternativeDestinations()];
    let filteredDestinations = [];
    
    // FILTRO RIGOROSO: Preferências devem coincidir
    if (formData.preferences.length > 0) {
        filteredDestinations = allDestinations.filter(destination => 
            formData.preferences.some(pref => destination.tags.includes(pref))
        );
        
        // Se não encontrou nada, usar destinos genéricos
        if (filteredDestinations.length === 0) {
            filteredDestinations = getGenericDestinations(formData.preferences);
        }
    } else {
        // Se não há preferências, usar todos
        filteredDestinations = [...allDestinations];
    }
    
    // Filtrar por orçamento
    if (formData.budgetType === 'preset' && formData.budget) {
        filteredDestinations = filteredDestinations.filter(destination => {
            const budget = parseInt(destination.budget.total.replace(/[^0-9]/g, ''));
            switch(formData.budget) {
                case 'baixo': return budget <= 5000;
                case 'medio': return budget > 5000 && budget <= 15000;
                case 'alto': return budget > 15000;
                default: return true;
            }
        });
    }
    
    // Personalizar destinos baseado na companhia
    filteredDestinations = filteredDestinations.map(dest => ({
        ...dest,
        ideal: personalizeForCompany(dest.baseIdeal || dest.ideal, formData.company),
        itinerary: adjustItineraryForDuration(dest.baseItinerary || dest.itinerary, formData.duration)
    }));
    
    return filteredDestinations.slice(0, 3);
}

// Destinos genéricos quando não há matches
function getGenericDestinations(preferences) {
    const preferencesStr = preferences.join(', ');
    return [
        {
            id: 7,
            name: `Destino para ${preferencesStr}`,
            image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=400&h=200&fit=crop",
            rating: 4.5,
            reviews: 500,
            ideal: `Destino especializado em ${preferencesStr}`,
            baseIdeal: `Destino especializado em ${preferencesStr}`,
            bestTime: "Consulte a melhor época para suas preferências",
            budget: { total: "R$ 8.000", accommodation: "R$ 2.500", food: "R$ 2.000", activities: "R$ 2.000", transport: "R$ 1.500" },
            touristRating: 4.5,
            touristComments: ["Perfeito para minhas preferências!", "Recomendo!", "Voltaria sempre"],
            neighborhoods: ["Centro - Conveniente", "Zona Turística - Movimentado", "Área Residencial - Tranquilo"],
            itinerary: [
                { day: 1, activity: "Chegada e exploração inicial" },
                { day: 2, activity: `Atividades focadas em ${preferencesStr}` },
                { day: 3, activity: "Experiências locais especializadas" }
            ],
            baseItinerary: [
                { day: 1, activity: "Chegada e exploração inicial" },
                { day: 2, activity: `Atividades focadas em ${preferencesStr}` },
                { day: 3, activity: "Experiências locais especializadas" }
            ],
            transport: { recommended: "Transporte local", reason: "Melhor custo-benefício", alternatives: ["Táxi", "Caminhada"] },
            experiences: [
                { icon: "fas fa-star", name: "Experiência única" },
                { icon: "fas fa-heart", name: "Momentos especiais" },
                { icon: "fas fa-camera", name: "Fotos incríveis" },
                { icon: "fas fa-smile", name: "Diversão garantida" }
            ],
            practical: { visa: "Consulte requisitos", currency: "Moeda local", language: "Idioma local" },
            tags: preferences
        }
    ];
}

// Personalizar descrição baseada na companhia
function personalizeForCompany(baseIdeal, company) {
    const personalizations = {
        sozinho: "Perfeito para viajantes solo que buscam autodescoberta e liberdade",
        casal: "Ideal para casais que querem momentos românticos e experiências íntimas", 
        amigos: "Excelente para grupos de amigos em busca de diversão e aventuras",
        familia: "Perfeito para famílias com atividades para todas as idades"
    };
    return personalizations[company] || baseIdeal;
}

// Ajustar roteiro baseado na duração
function adjustItineraryForDuration(baseItinerary, duration) {
    if (duration <= baseItinerary.length) {
        return baseItinerary.slice(0, duration);
    }
    
    // Expandir roteiro para durações maiores
    const expanded = [...baseItinerary];
    const additionalDays = duration - baseItinerary.length;
    
    for (let i = 0; i < additionalDays; i++) {
        expanded.push({
            day: baseItinerary.length + i + 1,
            activity: "Dia livre para exploração pessoal e relaxamento"
        });
    }
    
    return expanded;
}