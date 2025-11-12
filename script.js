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
        tags: ["cidade", "cultura", "gastronomia", "historia", "museu"]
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

// Elementos DOM
const form = document.getElementById('travelForm');
const loading = document.getElementById('loading');
const results = document.getElementById('results');
const destinationCards = document.getElementById('destinationCards');
const durationSlider = document.getElementById('duration');
const durationValue = document.getElementById('durationValue');

// Atualizar valor do slider
durationSlider.addEventListener('input', function() {
    durationValue.textContent = `${this.value} dias`;
});

// Submissão do formulário
form.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Mostrar loading
    form.style.display = 'none';
    loading.classList.remove('hidden');
    
    // Simular busca
    setTimeout(() => {
        loading.classList.add('hidden');
        results.classList.remove('hidden');
        renderDestinations();
    }, 2000);
});

// Renderizar destinos
function renderDestinations() {
    const formData = getFormData();
    const filteredDestinations = filterDestinations(formData);
    
    // Mostrar informações de personalização
    const personalizationInfo = document.createElement('div');
    personalizationInfo.className = 'personalization-info';
    personalizationInfo.innerHTML = `
        <div class="search-summary">
            <h3><i class="fas fa-magic"></i> Resultados personalizados para você</h3>
            <div class="search-params">
                <span><i class="fas fa-map-marker-alt"></i> Saindo de: ${formData.origin}</span>
                <span><i class="fas fa-users"></i> ${getCompanyLabel(formData.company)}</span>
                <span><i class="fas fa-calendar"></i> ${formData.duration} dias</span>
                <span><i class="fas fa-money-bill-wave"></i> ${getBudgetLabel(formData)}</span>
                ${formData.preferences.length > 0 ? `<span><i class="fas fa-heart"></i> ${formData.preferences.join(', ')}</span>` : ''}
            </div>
        </div>
    `;
    
    destinationCards.innerHTML = '';
    destinationCards.appendChild(personalizationInfo);
    
    filteredDestinations.forEach(destination => {
        const cardElement = document.createElement('div');
        cardElement.innerHTML = createDestinationCard(destination, formData);
        destinationCards.appendChild(cardElement.firstElementChild);
    });
    
    // Adicionar event listeners para ações
    addCardEventListeners();
}

// Funções auxiliares para labels
function getCompanyLabel(company) {
    const labels = {
        sozinho: 'Viagem solo',
        casal: 'Viagem em casal', 
        amigos: 'Viagem com amigos',
        familia: 'Viagem em família'
    };
    return labels[company] || company;
}

function getBudgetLabel(formData) {
    if (formData.budgetType === 'custom') {
        return `${document.getElementById('currency').value} ${formData.customBudget}`;
    }
    const labels = {
        baixo: 'Orçamento baixo (até R$ 5.000)',
        medio: 'Orçamento médio (R$ 5.000-15.000)', 
        alto: 'Orçamento alto (acima R$ 15.000)'
    };
    return labels[formData.budget] || 'Orçamento não especificado';
}

// Formatação de moeda
function formatMoney(input) {
    let value = input.value.replace(/\D/g, '');
    value = (value / 100).toFixed(2);
    value = value.replace('.', ',');
    value = value.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    input.value = value;
}

// Obter dados do formulário
function getFormData() {
    const formData = new FormData(form);
    const preferences = Array.from(document.querySelectorAll('input[type="checkbox"]:checked'))
        .map(cb => cb.value);
    const languages = Array.from(document.getElementById('languages').selectedOptions)
        .map(option => option.text);
    
    return {
        duration: parseInt(durationSlider.value),
        budget: formData.get('budget'),
        customBudget: document.getElementById('customBudgetValue').value,
        budgetType: document.querySelector('input[name="budgetType"]:checked').value,
        currency: document.getElementById('currency').value,
        company: formData.get('company'),
        origin: document.getElementById('origin').value,
        transportMode: document.getElementById('transportMode').value,
        preferences: preferences,
        month: document.getElementById('month').value,
        languages: languages
    };
}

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

// Gerar destinos alternativos baseados nos parâmetros
function generateAlternativeDestinations(formData) {
    const alternatives = [
        {
            id: 4,
            name: "Gramado, RS",
            image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=200&fit=crop",
            rating: 4.5,
            reviews: 1234,
            ideal: "Charme europeu no Brasil",
            bestTime: "Maio a Setembro - clima ameno e festivais",
            budget: { total: "R$ 3.500", accommodation: "R$ 1.200", food: "R$ 800", activities: "R$ 900", transport: "R$ 600" },
            touristRating: 4.5,
            touristComments: ["Cidade linda!", "Chocolate delicioso", "Muito romântico"],
            neighborhoods: ["Centro - Histórico", "Planalto - Tranquilo", "Carniel - Natureza"],
            itinerary: [
                { day: 1, activity: "Chegada e centro histórico" },
                { day: 2, activity: "Lago Negro e Mini Mundo" },
                { day: 3, activity: "Snowland e compras" }
            ],
            transport: { recommended: "Carro alugado", reason: "Flexibilidade na serra", alternatives: ["Ônibus"] },
            experiences: [
                { icon: "fas fa-mountain", name: "Paisagens serranas" },
                { icon: "fas fa-candy-cane", name: "Fábrica de chocolate" },
                { icon: "fas fa-camera", name: "Arquitetura europeia" },
                { icon: "fas fa-tree", name: "Parques temáticos" }
            ],
            practical: { visa: "Não necessário", currency: "Real (BRL)", language: "Português" },
            tags: ["cidade", "relaxamento", "gastronomia"]
        },
        {
            id: 5,
            name: "Fernando de Noronha, PE",
            image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=400&h=200&fit=crop",
            rating: 4.9,
            reviews: 987,
            ideal: "Paraíso natural preservado",
            bestTime: "Agosto a Dezembro - mar calmo e visibilidade",
            budget: { total: "R$ 12.000", accommodation: "R$ 4.000", food: "R$ 3.000", activities: "R$ 3.500", transport: "R$ 1.500" },
            touristRating: 4.9,
            touristComments: ["Lugar mágico!", "Natureza preservada", "Experiência única"],
            neighborhoods: ["Vila dos Remédios - Centro", "Floresta Nova - Tranquilo", "Boldró - Praias"],
            itinerary: [
                { day: 1, activity: "Chegada e Baía do Sancho" },
                { day: 2, activity: "Mergulho e Praia do Leão" },
                { day: 3, activity: "Trilhas e Mirante dos Golfinhos" },
                { day: 4, activity: "Projeto Tamar e relaxamento" }
            ],
            transport: { recommended: "Avião + buggy", reason: "Única forma de acesso", alternatives: ["Caminhada"] },
            experiences: [
                { icon: "fas fa-fish", name: "Mergulho com golfinhos" },
                { icon: "fas fa-umbrella-beach", name: "Praias paradisíacas" },
                { icon: "fas fa-binoculars", name: "Observação da fauna" },
                { icon: "fas fa-camera", name: "Pôr do sol único" }
            ],
            practical: { visa: "Não necessário", currency: "Real (BRL)", language: "Português" },
            tags: ["praia", "natureza", "aventura"]
        },
        {
            id: 6,
            name: "Campos do Jordão, SP",
            image: "https://images.unsplash.com/photo-1571115764595-644a1f56a55c?w=400&h=200&fit=crop",
            rating: 4.4,
            reviews: 1567,
            ideal: "Suíça brasileira com charme montanhês",
            bestTime: "Junho a Agosto - inverno e Festival de Inverno",
            budget: { total: "R$ 4.200", accommodation: "R$ 1.500", food: "R$ 1.000", activities: "R$ 1.200", transport: "R$ 500" },
            touristRating: 4.4,
            touristComments: ["Frio gostoso!", "Arquitetura linda", "Ótima gastronomia"],
            neighborhoods: ["Capivari - Movimentado", "Jaguaribe - Elegante", "Abernéssia - Tranquilo"],
            itinerary: [
                { day: 1, activity: "Chegada e Capivari" },
                { day: 2, activity: "Teleférico e Morro do Elefante" },
                { day: 3, activity: "Horto Florestal e compras" }
            ],
            transport: { recommended: "Carro próprio", reason: "Acesso fácil de SP", alternatives: ["Ônibus turístico"] },
            experiences: [
                { icon: "fas fa-mountain", name: "Montanhas e trilhas" },
                { icon: "fas fa-utensils", name: "Gastronomia de montanha" },
                { icon: "fas fa-shopping-bag", name: "Compras no centro" },
                { icon: "fas fa-music", name: "Festival de Inverno" }
            ],
            practical: { visa: "Não necessário", currency: "Real (BRL)", language: "Português" },
            tags: ["cidade", "relaxamento", "gastronomia", "natureza"]
        }
    ];
    
    // Filtrar alternativas baseadas nas preferências
    if (formData.preferences.length > 0) {
        return alternatives.filter(dest => 
            formData.preferences.some(pref => dest.tags.includes(pref))
        );
    }
    
    return alternatives;
}

// Criar card de destino
function createDestinationCard(destination, formData) {
    const itineraryHtml = destination.itinerary
        .slice(0, formData.duration)
        .map(item => `
            <div class="timeline-item">
                <div class="day-number">${item.day}</div>
                <div>${item.activity}</div>
            </div>
        `).join('');

    return `
        <div class="destination-card" data-id="${destination.id}">
            <div class="card-header" style="background-image: url('${destination.image}')">
                <div class="card-header-content">
                    <div class="destination-name">${destination.name}</div>
                    <div class="rating">
                        <span class="stars">${generateStars(destination.rating)}</span>
                        <span>${destination.rating} (${destination.reviews} avaliações)</span>
                    </div>
                </div>
                <div class="card-actions">
                    <button class="action-btn favorite-btn" title="Favoritar">
                        <i class="far fa-heart"></i>
                    </button>
                    <button class="action-btn share-btn" title="Compartilhar">
                        <i class="fas fa-share-alt"></i>
                    </button>
                    <button class="action-btn compare-btn" title="Comparar">
                        <i class="fas fa-balance-scale"></i>
                    </button>
                </div>
            </div>
            
            <div class="card-content">
                <div class="card-section">
                    <h3><i class="fas fa-heart"></i> Por que é ideal</h3>
                    <p>${destination.ideal}</p>
                </div>
                
                <div class="card-section">
                    <h3><i class="fas fa-calendar"></i> Melhor época</h3>
                    <p>${destination.bestTime}</p>
                </div>
                
                <div class="card-section">
                    <h3><i class="fas fa-money-bill-wave"></i> Orçamento estimado</h3>
                    <p><strong>${destination.budget.total}</strong> para ${formData.duration} dias</p>
                    <div class="budget-breakdown">
                        <div class="budget-item">
                            <div class="budget-amount">${destination.budget.accommodation}</div>
                            <div>Hospedagem</div>
                        </div>
                        <div class="budget-item">
                            <div class="budget-amount">${destination.budget.food}</div>
                            <div>Alimentação</div>
                        </div>
                        <div class="budget-item">
                            <div class="budget-amount">${destination.budget.activities}</div>
                            <div>Atividades</div>
                        </div>
                        <div class="budget-item">
                            <div class="budget-amount">${destination.budget.transport}</div>
                            <div>Transporte</div>
                        </div>
                    </div>
                </div>
                
                <div class="card-section">
                    <h3><i class="fas fa-star"></i> Avaliação de turistas</h3>
                    <div class="rating">
                        <span class="stars">${generateStars(destination.touristRating)}</span>
                        <span>${destination.touristRating}/5</span>
                    </div>
                    <p><em>"${destination.touristComments.join('", "')}"</em></p>
                </div>
                
                <div class="card-section">
                    <h3><i class="fas fa-bed"></i> Melhores bairros</h3>
                    <div class="neighborhoods">
                        ${destination.neighborhoods.map(n => `<span class="neighborhood-tag">${n}</span>`).join('')}
                    </div>
                </div>
                
                <div class="card-section">
                    <h3><i class="fas fa-route"></i> Roteiro sugerido</h3>
                    <div class="timeline">
                        ${itineraryHtml}
                    </div>
                </div>
                
                <div class="card-section">
                    <h3><i class="fas fa-car"></i> Transporte recomendado</h3>
                    <div class="transport-options">
                        <div class="transport-item">
                            <i class="fas fa-check-circle" style="color: #667eea;"></i>
                            <strong>${destination.transport.recommended}</strong>
                        </div>
                    </div>
                    <p><small>${destination.transport.reason}</small></p>
                </div>
                
                <div class="card-section">
                    <h3><i class="fas fa-magic"></i> Experiências imperdíveis</h3>
                    <div class="experiences-grid">
                        ${destination.experiences.map(exp => `
                            <div class="experience-card">
                                <div class="experience-icon">
                                    <i class="${exp.icon}"></i>
                                </div>
                                <div>${exp.name}</div>
                            </div>
                        `).join('')}
                    </div>
                </div>
                
                <div class="card-section">
                    <h3><i class="fas fa-info-circle"></i> Informações práticas</h3>
                    <div class="practical-info">
                        <div class="info-item">
                            <div class="info-label">Visto</div>
                            <div>${destination.practical.visa}</div>
                        </div>
                        <div class="info-item">
                            <div class="info-label">Moeda</div>
                            <div>${destination.practical.currency}</div>
                        </div>
                        <div class="info-item">
                            <div class="info-label">Idioma</div>
                            <div>${destination.practical.language}</div>
                        </div>
                    </div>
                </div>
                
                <div style="margin-top: 20px; text-align: center;">
                    <button class="submit-btn" onclick="generatePDF(${destination.id})">
                        <i class="fas fa-download"></i> Baixar Roteiro PDF
                    </button>
                </div>
            </div>
        </div>
    `;
}

// Gerar estrelas
function generateStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    let stars = '';
    
    for (let i = 0; i < fullStars; i++) {
        stars += '<i class="fas fa-star"></i>';
    }
    
    if (hasHalfStar) {
        stars += '<i class="fas fa-star-half-alt"></i>';
    }
    
    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
        stars += '<i class="far fa-star"></i>';
    }
    
    return stars;
}

// Cidades brasileiras para autocomplete
const cities = [
    'São Paulo, SP', 'Rio de Janeiro, RJ', 'Brasília, DF', 'Salvador, BA', 'Fortaleza, CE',
    'Belo Horizonte, MG', 'Manaus, AM', 'Curitiba, PR', 'Recife, PE', 'Goiânia, GO',
    'Belém, PA', 'Porto Alegre, RS', 'Guarulhos, SP', 'Campinas, SP', 'São Luís, MA',
    'São Gonçalo, RJ', 'Maceió, AL', 'Duque de Caxias, RJ', 'Natal, RN', 'Teresina, PI',
    'Campo Grande, MS', 'Nova Iguaçu, RJ', 'São Bernardo do Campo, SP', 'João Pessoa, PB',
    'Osasco, SP', 'Santo André, SP', 'Ribeirão Preto, SP', 'Contagem, MG', 'Uberlândia, MG',
    'Sorocaba, SP', 'Aracaju, SE', 'Feira de Santana, BA', 'Cuiabá, MT', 'Joinville, SC',
    'Juiz de Fora, MG', 'Londrina, PR', 'Aparecida de Goiânia, GO', 'Ananindeua, PA',
    'Porto Velho, RO', 'Serra, ES', 'Niterói, RJ', 'Caxias do Sul, RS', 'Mauá, SP',
    'São João de Meriti, RJ', 'Campos dos Goytacazes, RJ', 'Florianópolis, SC'
];

// Autocomplete para origem
const originInput = document.getElementById('origin');
const suggestionsDiv = document.getElementById('originSuggestions');

originInput.addEventListener('input', function() {
    const value = this.value.toLowerCase();
    suggestionsDiv.innerHTML = '';
    
    if (value.length < 2) {
        suggestionsDiv.style.display = 'none';
        return;
    }
    
    const matches = cities.filter(city => 
        city.toLowerCase().includes(value)
    ).slice(0, 5);
    
    if (matches.length > 0) {
        matches.forEach(city => {
            const div = document.createElement('div');
            div.className = 'suggestion-item';
            div.textContent = city;
            div.addEventListener('click', () => {
                originInput.value = city;
                suggestionsDiv.style.display = 'none';
            });
            suggestionsDiv.appendChild(div);
        });
        suggestionsDiv.style.display = 'block';
    } else {
        suggestionsDiv.style.display = 'none';
    }
});

// Fechar sugestões ao clicar fora
document.addEventListener('click', function(e) {
    if (!originInput.contains(e.target) && !suggestionsDiv.contains(e.target)) {
        suggestionsDiv.style.display = 'none';
    }
});

// Sistema de orçamento
const budgetTypeRadios = document.querySelectorAll('input[name="budgetType"]');
const presetBudgetDiv = document.getElementById('presetBudget');
const customBudgetDiv = document.getElementById('customBudget');
const customBudgetInput = document.getElementById('customBudgetValue');

budgetTypeRadios.forEach(radio => {
    radio.addEventListener('change', function() {
        if (this.value === 'preset') {
            presetBudgetDiv.classList.add('active');
            customBudgetDiv.classList.remove('active');
            customBudgetInput.disabled = true;
            customBudgetInput.value = '';
        } else {
            presetBudgetDiv.classList.remove('active');
            customBudgetDiv.classList.add('active');
            customBudgetInput.disabled = false;
            // Desmarcar radio buttons de preset
            document.querySelectorAll('input[name="budget"]').forEach(r => r.checked = false);
        }
    });
});

// Event listeners para formatação de moeda
customBudgetInput.addEventListener('input', function() {
    formatMoney(this);
});

// Adicionar event listeners para ações dos cards
function addCardEventListeners() {
    // Favoritos
    document.querySelectorAll('.favorite-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            const icon = this.querySelector('i');
            if (icon.classList.contains('far')) {
                icon.classList.remove('far');
                icon.classList.add('fas');
                this.style.color = '#e74c3c';
            } else {
                icon.classList.remove('fas');
                icon.classList.add('far');
                this.style.color = '';
            }
        });
    });
    
    // Compartilhamento
    document.querySelectorAll('.share-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            if (navigator.share) {
                navigator.share({
                    title: 'Confira este destino incrível!',
                    text: 'Encontrei este destino perfeito no Planejador de Viagens',
                    url: window.location.href
                });
            } else {
                // Fallback para navegadores sem suporte
                navigator.clipboard.writeText(window.location.href);
                alert('Link copiado para a área de transferência!');
            }
        });
    });
}

// Filtros
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        
        // Implementar lógica de filtro aqui
        const filter = this.dataset.filter;
        filterResults(filter);
    });
});

function filterResults(filter) {
    const cards = document.querySelectorAll('.destination-card');
    
    cards.forEach(card => {
        switch(filter) {
            case 'budget':
                // Ordenar por orçamento
                break;
            case 'rating':
                // Ordenar por avaliação
                break;
            default:
                card.style.display = 'block';
        }
    });
}

// Gerar PDF (simulado)
function generatePDF(destinationId) {
    const destination = destinationsData.find(d => d.id === destinationId);
    alert(`PDF do roteiro para ${destination.name} seria gerado aqui!\n\nEm uma implementação real, isso geraria um PDF com o roteiro completo.`);
}

// Voltar ao formulário
function resetForm() {
    form.style.display = 'block';
    results.classList.add('hidden');
    loading.classList.add('hidden');
}

// Adicionar botão de voltar
document.addEventListener('DOMContentLoaded', function() {
    const backButton = document.createElement('button');
    backButton.innerHTML = '<i class="fas fa-arrow-left"></i> Nova Busca';
    backButton.className = 'submit-btn';
    backButton.style.marginBottom = '20px';
    backButton.onclick = resetForm;
    
    results.insertBefore(backButton, results.firstChild);
});