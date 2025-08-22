/**
 * Chat Bot de WhatsApp - Verima Marcas
 * Implementação para a página "Início"
 * Desenvolvido para facilitar o contato inicial dos clientes
 */

// Variáveis para armazenar dados do usuário
let userName = '';
let brandName = '';
let brandSegment = '';
let userContact = '';

// Adicionar variáveis para o novo fluxo
let atendimentoSetor = '';
let motivoContato = '';

// Inicializar o bot quando o documento estiver carregado
document.addEventListener('DOMContentLoaded', function() {
    initBot();
    console.log("Bot de WhatsApp inicializado na página Início");

    // Detectar a página atual (opcional)
    const currentPage = window.location.pathname;
    if (currentPage.includes('como-funciona.html')) {
        // Ajustes específicos para a página "como funciona"
        console.log('Bot carregado na página Como Funciona');
        
        // Por exemplo, você poderia alterar a mensagem inicial
        // modificando a função startConversation apenas para esta página
    }
});

// Função principal de inicialização
function initBot() {
    // Obter referências aos elementos DOM
    const botButton = document.getElementById('bot-button');
    const botChat = document.getElementById('bot-chat');
    const botClose = document.getElementById('bot-close');
    const botInput = document.getElementById('bot-input');
    const botSend = document.getElementById('bot-send');
    
    // Verificar se todos os elementos foram encontrados
    if (!botButton || !botChat || !botClose || !botInput || !botSend) {
        console.error("Elementos do bot não encontrados no DOM");
        return;
    }
    
    // Adicionar evento de clique no botão de abrir/fechar chat
    botButton.addEventListener('click', function() {
        // Verificar se o chat já está aberto
        if (botChat.classList.contains('active')) {
            // Se estiver aberto, fechar
            botChat.classList.remove('active');
        } else {
            // Se estiver fechado, abrir
            botChat.classList.add('active');
            
            // Esconder notificação
            const notification = document.querySelector('.bot-notification');
            if (notification) {
                notification.style.display = 'none';
            }
            
            // Iniciar conversa se ainda não tiver mensagens
            const botMessages = document.getElementById('bot-messages');
            if (botMessages && botMessages.children.length === 0) {
                startConversation();
            }
            
            // Focar no campo de entrada
            botInput.focus();
        }
    });
    
    // Manter o evento de clique no botão de fechar chat
    botClose.addEventListener('click', function() {
        botChat.classList.remove('active');
    });
    
    // Adicionar evento de clique no botão de enviar
    botSend.addEventListener('click', sendMessage);
    
    // Adicionar evento de pressionar Enter no campo de entrada
    botInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            e.preventDefault();
            sendMessage();
        }
    });
    
    // Adicionar formatação de telefone quando necessário
    botInput.addEventListener('input', function() {
        if (this.getAttribute('data-step') === 'contact') {
            const currentPosition = this.selectionStart;
            const previousLength = this.value.length;
            
            this.value = formatPhoneNumber(this.value);
            
            // Ajustar posição do cursor após formatação
            const newLength = this.value.length;
            const newPosition = currentPosition + (newLength - previousLength);
            if (newPosition >= 0) {
                this.setSelectionRange(newPosition, newPosition);
            }
        }
    });
}

// Função para iniciar a conversa
function startConversation() {
    showTypingIndicator().then(() => {
        showBotMessage("Olá! 👋 Eu sou a Ana, assistente virtual da Verima.");
        return showTypingIndicator(1500);
    }).then(() => {
        showBotMessage("Por favor, escolha o setor de atendimento:", [
            { text: "1 - Setor Comercial", value: "comercial", nextStep: "setorEscolhido" },
            { text: "2 - Setor Financeiro", value: "financeiro", nextStep: "setorEscolhido" },
            { text: "3 - Setor Jurídico", value: "juridico", nextStep: "setorEscolhido" }
        ]);
        // Configurar para próxima etapa
        const botInput = document.getElementById('bot-input');
        botInput.setAttribute('data-step', 'setor');
        botInput.placeholder = "Digite o número do setor...";
    });
}

// Função para mostrar indicador de digitação
function showTypingIndicator(delay = 1000) {
    return new Promise(resolve => {
        const botMessages = document.getElementById('bot-messages');
        
        // Criar indicador de digitação
        const typingIndicator = document.createElement('div');
        typingIndicator.className = 'typing-indicator';
        
        // Adicionar os três pontos
        for (let i = 0; i < 3; i++) {
            const dot = document.createElement('div');
            dot.className = 'typing-dot';
            typingIndicator.appendChild(dot);
        }
        
        // Adicionar ao chat
        botMessages.appendChild(typingIndicator);
        scrollToBottom();
        
        // Remover após o atraso
        setTimeout(() => {
            if (botMessages.contains(typingIndicator)) {
                botMessages.removeChild(typingIndicator);
            }
            resolve();
        }, delay);
    });
}

// Função para enviar mensagem do usuário
function sendMessage() {
    const botInput = document.getElementById('bot-input');
    const message = botInput.value.trim();
    
    // Verificar se a mensagem não está vazia
    if (!message) return;
    
    // Obter a etapa atual da conversa
    const currentStep = botInput.getAttribute('data-step');
    
    // Mostrar mensagem do usuário
    showUserMessage(message);
    
    // Limpar campo de entrada
    botInput.value = '';
    
    // Processar a mensagem com base na etapa atual
    processUserMessage(message, currentStep);
}

// Função para mostrar mensagem do bot
function showBotMessage(message, options = null) {
    const botMessages = document.getElementById('bot-messages');
    
    // Criar elemento da mensagem
    const messageElement = document.createElement('div');
    messageElement.className = 'bot-message bot-received';
    messageElement.innerHTML = message;
    
    // Adicionar timestamp
    const timeElement = document.createElement('span');
    timeElement.className = 'message-time';
    timeElement.textContent = getCurrentTime();
    messageElement.appendChild(timeElement);
    
    // Adicionar ao chat
    botMessages.appendChild(messageElement);
    
    // Adicionar opções se fornecidas
    if (options && Array.isArray(options) && options.length > 0) {
        const optionsContainer = document.createElement('div');
        optionsContainer.className = 'bot-options';
        
        options.forEach(option => {
            const button = document.createElement('button');
            button.className = 'option-button';
            button.textContent = option.text;
            button.dataset.value = option.value;
            button.dataset.nextStep = option.nextStep || '';
            
            button.addEventListener('click', function() {
                // Mostrar opção como mensagem do usuário
                showUserMessage(this.textContent);
                
                // Remover contêiner de opções
                botMessages.removeChild(optionsContainer);
                
                // Corrigir: sempre chamar o fluxo correto do setor
                if (option.value === 'comercial') {
                    processUserMessage('1', 'setor', 'comercial');
                } else if (option.value === 'financeiro') {
                    processUserMessage('2', 'setor', 'financeiro');
                } else if (option.value === 'juridico') {
                    processUserMessage('3', 'setor', 'juridico');
                } else {
                    processUserMessage(this.textContent, this.dataset.nextStep || currentStep, this.dataset.value);
                }
            });
            
            optionsContainer.appendChild(button);
        });
        
        botMessages.appendChild(optionsContainer);
    }
    
    // Rolar para o final
    scrollToBottom();
}

// Função para mostrar mensagem do usuário
function showUserMessage(message) {
    const botMessages = document.getElementById('bot-messages');
    
    // Criar elemento da mensagem
    const messageElement = document.createElement('div');
    messageElement.className = 'bot-message bot-sent';
    messageElement.textContent = message;
    
    // Adicionar timestamp
    const timeElement = document.createElement('span');
    timeElement.className = 'message-time';
    timeElement.textContent = getCurrentTime();
    messageElement.appendChild(timeElement);
    
    // Adicionar ao chat
    botMessages.appendChild(messageElement);
    
    // Rolar para o final
    scrollToBottom();
}

// Função para processar mensagem do usuário
async function processUserMessage(message, step, optionValue = null) {
    const botInput = document.getElementById('bot-input');
    
    // Processar com base na etapa atual
    switch (step) {
        case 'setor':
            // Permitir escolha por número ou texto
            let setor = message.trim().toLowerCase();
            if (setor === '1' || setor.includes('comercial')) {
                atendimentoSetor = 'comercial';
                // Fluxo comercial padrão
                await showTypingIndicator();
                showBotMessage("Para começarmos, poderia me dizer seu nome?");
                botInput.setAttribute('data-step', 'name');
                botInput.placeholder = "Digite seu nome...";
            } else if (setor === '2' || setor.includes('financeiro')) {
                atendimentoSetor = 'financeiro';
                await showTypingIndicator();
                showBotMessage("Ótimo! Por favor, informe seu nome completo:");
                botInput.setAttribute('data-step', 'finjur_nome');
                botInput.placeholder = "Digite seu nome completo...";
            } else if (setor === '3' || setor.includes('juridico') || setor.includes('jurídico')) {
                atendimentoSetor = 'juridico';
                await showTypingIndicator();
                showBotMessage("Ótimo! Por favor, informe seu nome completo:");
                botInput.setAttribute('data-step', 'finjur_nome');
                botInput.placeholder = "Digite seu nome completo...";
            } else {
                await showTypingIndicator();
                showBotMessage('Por favor, escolha uma opção válida: 1 - Comercial, 2 - Financeiro, 3 - Jurídico.');
                botInput.setAttribute('data-step', 'setor');
                botInput.placeholder = "Digite o número do setor...";
                return;
            }
            break;
        case 'setorEscolhido':
            // Não usado, pois tratamos acima
            break;
        case 'finjur_nome':
            userName = message;
            await showTypingIndicator();
            showBotMessage("Agora, informe seu telefone com DDD:");
            botInput.setAttribute('data-step', 'finjur_telefone');
            botInput.placeholder = "Digite seu telefone...";
            break;
        case 'finjur_telefone':
            userContact = message;
            await showTypingIndicator();
            showBotMessage("Qual o nome da marca?");
            botInput.setAttribute('data-step', 'finjur_marca');
            botInput.placeholder = "Digite o nome da marca...";
            break;
        case 'finjur_marca':
            brandName = message;
            await showTypingIndicator();
            showBotMessage("Por fim, qual o motivo do contato?");
            botInput.setAttribute('data-step', 'finjur_motivo');
            botInput.placeholder = "Descreva o motivo do contato...";
            break;
        case 'finjur_motivo':
            motivoContato = message;
            await showTypingIndicator();
            showBotMessage("Obrigado! Vamos te direcionar para o setor agora.");
            setTimeout(() => {
                let numeroDestino = atendimentoSetor === 'financeiro' ? '5532933003337' : '5532933003337'; // Troque se quiser números diferentes
                const whatsappMessage =
                  `Olá!\n` +
                  `Setor: ${atendimentoSetor.charAt(0).toUpperCase() + atendimentoSetor.slice(1)}\n` +
                  `Nome: ${userName}\n` +
                  `Telefone: ${userContact}\n` +
                  `Marca: ${brandName}\n` +
                  `Motivo do contato: ${motivoContato}\n` +
                  `Vim através do chat bot do site.`;
                window.open(`https://wa.me/${numeroDestino}?text=${encodeURIComponent(whatsappMessage)}`, '_blank');
                botInput.setAttribute('data-step', 'completed');
            }, 1000);
            break;
            
        case 'name':
            // Armazenar nome do usuário (primeiro nome apenas)
            userName = message.split(' ')[0];
            
            await showTypingIndicator();
            showBotMessage(`Prazer em conhecê-lo, ${userName}! 😊 Qual o nome da marca que você deseja registrar?`);
            
            // Atualizar para próxima etapa
            botInput.setAttribute('data-step', 'brand');
            botInput.placeholder = "Digite o nome da marca...";
            break;
            
        case 'brand':
            // Armazenar nome da marca
            brandName = message;
            
            await showTypingIndicator();
            showBotMessage(`"${brandName}" é um ótimo nome! 🌟 Há quanto tempo você utiliza esta marca?`, [
                { text: "Menos de 1 ano 🆕", value: "less-than-1", nextStep: "time" },
                { text: "3 anos ⏳", value: "3-years", nextStep: "time" },
                { text: "Mais de 5 anos 🏆", value: "more-than-5", nextStep: "time" }
            ]);
            break;
            
        case 'time':
            // Processar informação sobre o tempo da marca
            let timeResponse = "";
            
            if (message.includes("Menos de 1 ano")) {
                timeResponse = `Menos de 1 ano? Ótimo! Você está no momento ideal para proteger sua marca. 🚀`;
            } else if (message.includes("3 anos")) {
                timeResponse = `3 anos? Excelente! Sua marca já tem uma presença estabelecida no mercado. É o momento perfeito para garantir sua proteção. 💪`;
            } else if (message.includes("Mais de 5 anos")) {
                timeResponse = `Mais de 5 anos? Impressionante! Sua marca tem uma forte presença no mercado. Vamos garantir que ela continue protegida! 🏆`;
            } else {
                timeResponse = `${message} é um período importante para sua marca.`;
            }
            
            await showTypingIndicator();
            showBotMessage(timeResponse);
            
            // Perguntar sobre o segmento após um delay
            setTimeout(async () => {
                await showTypingIndicator(1000);
                showBotMessage(`Em qual segmento sua marca atua? (Ex: Roupas, Alimentos, Serviços...)`);
                
                // Atualizar para próxima etapa
                botInput.setAttribute('data-step', 'segment');
                botInput.placeholder = "Digite o segmento...";
            }, 1000);
            break;
            
        case 'segment':
            // Validar segmento da marca
            const segmentoValido = /^[a-zA-ZÀ-ÿ\s]{3,40}$/.test(message.trim()) && !/^(sim|não|nao|ok|ola|oi|teste|testando)$/i.test(message.trim());
            if (!segmentoValido) {
                await showTypingIndicator();
                showBotMessage('Desculpe, não entendi. Por favor, informe o segmento da sua marca (ex: Roupas, Alimentos, Serviços...).');
                // Manter o passo como segment
                botInput.setAttribute('data-step', 'segment');
                botInput.placeholder = "Digite o segmento...";
                break;
            }
            // Armazenar segmento da marca
            brandSegment = message;
            await showTypingIndicator();
            showBotMessage(`Obrigada pelas informações sobre o segmento de ${brandSegment}! 📝`);
            // Solicitar número de contato
            setTimeout(async () => {
                await showTypingIndicator(1200);
                showBotMessage(`${userName}, para enviarmos uma análise inicial de viabilidade da sua marca, precisamos do seu número de WhatsApp com DDD:`);
                // Atualizar para próxima etapa
                botInput.setAttribute('data-step', 'contact');
                botInput.placeholder = "Digite seu WhatsApp (99) 99999-9999";
            }, 1200);
            break;
            
        case 'contact':
            // Armazenar número de contato
            userContact = message;
            await showTypingIndicator();
            showBotMessage(`Perfeito! Recebemos seu contato: ${userContact}. 📱`);
            // Limpar o placeholder do input
            botInput.placeholder = "";
            // Mostrar resumo e oferecer continuação
            setTimeout(async () => {
                await showTypingIndicator(1500);
                
                // Criar mensagem de resumo
                const summaryMessage = `Resumo da sua solicitação:
                <br>- <b>Nome:</b> ${userName}
                <br>- <b>Marca:</b> ${brandName}
                <br>- <b>Segmento:</b> ${brandSegment}
                <br>- <b>Contato:</b> ${userContact}
                <br><br>Vamos analisar a viabilidade da marca "${brandName}" e entraremos em contato em breve!`;
                
                showBotMessage(summaryMessage);
                
                // Oferecer opções de continuação
                setTimeout(async () => {
                    await showTypingIndicator(1000);
                    showBotMessage("Deseja continuar esta conversa diretamente pelo WhatsApp?", [
                        { text: "Sim, continuar no WhatsApp ✅", value: "whatsapp", nextStep: "redirect" },
                        { text: "Não, aguardarei o contato 📞", value: "wait", nextStep: "end" }
                    ]);
                }, 2000);
            }, 1500);
            break;
            
        case 'redirect':
            // Redirecionar para o WhatsApp real
            await showTypingIndicator();
            showBotMessage("Ótimo! Estamos redirecionando você para o WhatsApp. Até já! 👋");

            setTimeout(() => {
                // Montar mensagem detalhada com os dados do cliente
                const whatsappMessage =
                  `Olá!\n` +
                  `Meu nome é: ${userName}\n` +
                  `Marca: ${brandName}\n` +
                  `Segmento: ${brandSegment}\n` +
                  `WhatsApp: ${userContact}\n` +
                  `Vim através do chat bot do site. Gostaria de registrar minha marca.`;
                window.open(`https://wa.me/5532933003337?text=${encodeURIComponent(whatsappMessage)}`, '_blank');
                botInput.setAttribute('data-step', 'completed');
            }, 1000);
            break;
            
        case 'completed':
            // Mensagem de confirmação de conclusão
            showBotMessage("Obrigado pela sua solicitação! 🚀");
            // Limpar o placeholder do input
            botInput.placeholder = "";
            // Fechar o chat
            const botChat = document.getElementById('bot-chat');
            if (botChat) {
                botChat.classList.remove('active');
            }
            break;
    }
}

// Função para formatar número de telefone (opcional, se necessário)
function formatPhoneNumber(phone) {
    // Remove todos os caracteres que não sejam dígitos
    let cleaned = ('' + phone).replace(/\D/g, '');

    // Verifica se o número já está no formato (DDD) 99999-9999
    if (cleaned.length === 10) {
        return `(${cleaned.substring(0, 2)}) ${cleaned.substring(2, 6)}-${cleaned.substring(6)}`;
    }
    // Verifica se o número já está no formato (DDD) 9999999999
    if (cleaned.length === 11) {
        return `(${cleaned.substring(0, 2)}) ${cleaned.substring(2, 7)}-${cleaned.substring(7)}`;
    }
    return cleaned; // Retorna o número limpo se não for um dos formatos esperados
}

// Função para obter a hora atual
function getCurrentTime() {
    const now = new Date();
    let hours = now.getHours();
    let minutes = now.getMinutes();
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12;
    hours = hours ? hours : 12; // Convert 0 to 12
    minutes = minutes < 10 ? '0' + minutes : minutes;
    return `${hours}:${minutes} ${ampm}`;
}

// Função para rolar para o final da mensagem
function scrollToBottom() {
    const botMessages = document.getElementById('bot-messages');
    if (botMessages) {
        botMessages.scrollTop = botMessages.scrollHeight;
    }
}