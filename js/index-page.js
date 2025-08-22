/**
 * Script específico para a página inicial
 * Configura o comportamento do WhatsApp na página
 */

document.addEventListener('DOMContentLoaded', function() {
    // Verificar se o script whatsapp-bot.js está carregado
    if (window.initializeWhatsAppBot) {
        // O bot já está carregado, não precisamos fazer nada
        console.log('Bot WhatsApp já está ativo');
    } else {
        // Bot não carregado, configurar comportamento alternativo
        const whatsappButton = document.getElementById('whatsapp-button');
        
        if (whatsappButton) {
            // Remover quaisquer listeners existentes
            const newButton = whatsappButton.cloneNode(true);
            whatsappButton.parentNode.replaceChild(newButton, whatsappButton);
            
            // Adicionar novo comportamento: redirecionar para o WhatsApp real
            newButton.addEventListener('click', function(e) {
                e.preventDefault();
                window.open('https://wa.me/5532933003377', '_blank');
            });
            
            // Esconder badge de notificação (opcional)
            const badge = newButton.querySelector('.notification-badge');
            if (badge) {
                badge.style.display = 'none';
            }
        }
        
        // Remover qualquer container de chat existente
        const chatContainer = document.querySelector('.whatsapp-chat-container');
        if (chatContainer) {
            chatContainer.remove();
        }
    }
    
    // Transformar todos os outros links de WhatsApp em links diretos
    const whatsappLinks = document.querySelectorAll('a.btn-whatsapp');
    whatsappLinks.forEach(link => {
        // Garantir que abra em nova aba
        link.setAttribute('target', '_blank');
    });
}); 