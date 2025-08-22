document.addEventListener('DOMContentLoaded', function() {
    // Localizar todos os botões de serviço
    const btnServicos = document.querySelectorAll('.btn-servico');
    
    // Para cada botão, verificar o tipo de serviço e definir o comportamento adequado
    btnServicos.forEach(btn => {
        // Obter o card pai para identificar o tipo de serviço
        const card = btn.closest('.servico-card');
        
        if (card) {
            const servicoTitulo = card.querySelector('h3').textContent.trim().toLowerCase();
            
            btn.addEventListener('click', function(e) {
                e.preventDefault();
                
                // Comportamento baseado no tipo de serviço
                if (servicoTitulo.includes('registro de marca')) {
                    // Direcionar para o formulário na página inicial
                    window.location.href = 'index.html#consulta-form';
                } 
                else if (servicoTitulo.includes('busca de anterioridade')) {
                    // Direcionar para WhatsApp com mensagem sobre Busca de Anterioridade
                    const mensagem = "Olá! Gostaria de solicitar uma Busca de Anterioridade para verificar a disponibilidade da minha marca.";
                    window.open(`https://wa.me/5532933003377?text=${encodeURIComponent(mensagem)}`, '_blank');
                }
                else if (servicoTitulo.includes('oposição')) {
                    // Direcionar para WhatsApp com mensagem sobre Oposição à Marca
                    const mensagem = "Olá! Preciso de ajuda com uma Oposição à Marca. Gostaria de mais informações sobre este serviço.";
                    window.open(`https://wa.me/5532933003377?text=${encodeURIComponent(mensagem)}`, '_blank');
                } 
                else {
                    // Para outros serviços, manter o comportamento padrão (formulário)
                    window.location.href = 'index.html#consulta-form';
                }
            });
        }
    });
    
    // Manter o comportamento do botão de consulta geral de serviços
    const btnConsultaServicos = document.getElementById('btn-consulta-servicos');
    if (btnConsultaServicos) {
        btnConsultaServicos.addEventListener('click', function(e) {
            e.preventDefault();
            window.location.href = 'index.html#consulta-form';
        });
    }
}); 