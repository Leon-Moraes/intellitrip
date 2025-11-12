# Prompt: Frontend do Planejador de Viagens Inteligente

Crie um frontend completo e responsivo para um planejador de viagens inteligente. A aplicação deve ter uma interface bonita, intuitiva e funcional que permita aos usuários inserir suas preferências e visualizar recomendações personalizadas de destinos.

## Requisitos do Frontend:

### Interface de Entrada (Formulário):
Crie um formulário elegante e responsivo com os seguintes campos:

#### Campos Obrigatórios:
- **Duração**: Input numérico com slider (1-30 dias)
- **Orçamento**: Radio buttons (baixo/médio/alto) + input opcional para valor específico
- **Companhia**: Select dropdown (sozinho/casal/amigos/família)

#### Campos Opcionais:
- **Preferências**: Checkboxes múltiplas (praia, neve, cidade, museu, aventura, gastronomia, natureza, história, vida noturna, relaxamento, cultura local)
- **Mês**: Select dropdown com opção "Flexível"
- **Idiomas**: Input de texto com autocomplete

### Interface de Resultados:
Após submissão, exiba 3 cards de destinos com design atrativo contendo:

#### Card do Destino:
- **Header**: Nome do destino + foto de capa + avaliação (★★★★☆)
- **Seção Principal**:
  - Por que é ideal (justificativa personalizada)
  - Melhor época e motivo
  - Orçamento estimado com breakdown
  - Avaliação de turistas (rating + comentários resumidos)
- **Seção Hospedagem**: Melhores bairros para se hospedar com características
- **Seção Roteiro**: Timeline interativa dia a dia
- **Seção Transporte**: Ícones + recomendação de locomoção
- **Seção Experiências**: Cards com atividades imperdíveis
- **Seção Prática**: Documentação, moeda, comunicação

## Especificações Técnicas:
- **Framework**: React/Vue.js ou HTML/CSS/JS vanilla
- **Responsividade**: Mobile-first, breakpoints para tablet e desktop
- **Design**: Interface moderna, cores atrativas, tipografia legível
- **UX**: Animações suaves, loading states, validação de formulário
- **Componentes**: Cards, modais, tooltips, progress indicators

## Funcionalidades Extras:
- **Filtros**: Permitir refinar resultados por preço, avaliação, tipo
- **Comparação**: Checkbox para comparar até 3 destinos lado a lado
- **Favoritos**: Botão de coração para salvar destinos
- **Compartilhamento**: Botões para compartilhar nas redes sociais
- **Exportação**: Gerar PDF do roteiro completo

## Dados Simulados:
Incluir dados fictícios realistas para demonstração:
- Avaliações de turistas (4.2/5 estrelas, "Lugar incrível!", etc.)
- Bairros recomendados (Centro Histórico - cultural, Zona Sul - praias, etc.)
- Preços estimados por categoria
- Roteiros detalhados por dia

Crie uma aplicação completa, funcional e visualmente atrativa que demonstre todas essas funcionalidades!