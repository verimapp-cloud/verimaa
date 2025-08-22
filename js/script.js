document.addEventListener('DOMContentLoaded', function() {
    // Menu mobile
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const mainNav = document.querySelector('.main-nav ul');
    
    if (mobileMenuToggle && mainNav) {
        mobileMenuToggle.addEventListener('click', function() {
            mainNav.classList.toggle('active');
            
            // Mudar ícone
            const icon = this.querySelector('i');
            if (mainNav.classList.contains('active')) {
                icon.className = 'fas fa-times';
                this.setAttribute('aria-label', 'Fechar menu de navegação');
            } else {
                icon.className = 'fas fa-bars';
                this.setAttribute('aria-label', 'Abrir menu de navegação');
            }
        });
        
        // Fechar menu ao clicar em um link
        const navLinks = mainNav.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                mainNav.classList.remove('active');
                const icon = mobileMenuToggle.querySelector('i');
                icon.className = 'fas fa-bars';
                mobileMenuToggle.setAttribute('aria-label', 'Abrir menu de navegação');
            });
        });
        
        // Fechar menu ao clicar fora
        document.addEventListener('click', function(event) {
            if (!mobileMenuToggle.contains(event.target) && !mainNav.contains(event.target)) {
                mainNav.classList.remove('active');
                const icon = mobileMenuToggle.querySelector('i');
                icon.className = 'fas fa-bars';
                mobileMenuToggle.setAttribute('aria-label', 'Abrir menu de navegação');
            }
        });
    }
    
    // Accordion para FAQs
    const accordionItems = document.querySelectorAll('.accordion-item');
    
    if (accordionItems.length > 0) {
        accordionItems.forEach(item => {
            const header = item.querySelector('.accordion-header');
            
            header.addEventListener('click', () => {
                const currentlyActive = document.querySelector('.accordion-item.active');
                
                if (currentlyActive && currentlyActive !== item) {
                    currentlyActive.classList.remove('active');
                }
                
                item.classList.toggle('active');
            });
        });
    }
    
    // Slider para depoimentos
    let currentSlide = 0;
    const slides = document.querySelectorAll('.depoimento');
    const prevBtn = document.querySelector('.controle-prev');
    const nextBtn = document.querySelector('.controle-next');
    
    if (slides.length > 0) {
        // Esconder todos os slides exceto o primeiro
        for (let i = 1; i < slides.length; i++) {
            slides[i].style.display = 'none';
        }
        
        // Função para mostrar slide atual
        function showSlide(n) {
            slides[currentSlide].style.display = 'none';
            currentSlide = (n + slides.length) % slides.length;
            slides[currentSlide].style.display = 'block';
        }
        
        // Eventos para controles
        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                showSlide(currentSlide - 1);
            });
        }
        
        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                showSlide(currentSlide + 1);
            });
        }
        
        // Auto-rotação do slider
        setInterval(() => {
            showSlide(currentSlide + 1);
        }, 5000);
    }
    
    // Animação de scroll suave para links internos
    const scrollLinks = document.querySelectorAll('a[href^="#"]');
    
    scrollLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 100,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Validação de formulário
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            let valid = true;
            const requiredInputs = this.querySelectorAll('[required]');
            
            requiredInputs.forEach(input => {
                if (!input.value.trim()) {
                    valid = false;
                    input.classList.add('invalid');
                    
                    const errorMessage = document.createElement('span');
                    errorMessage.className = 'error-message';
                    errorMessage.textContent = 'Este campo é obrigatório';
                    
                    // Remover mensagens de erro anteriores
                    const existingError = input.parentNode.querySelector('.error-message');
                    if (existingError) {
                        input.parentNode.removeChild(existingError);
                    }
                    
                    input.parentNode.appendChild(errorMessage);
                } else {
                    input.classList.remove('invalid');
                    const existingError = input.parentNode.querySelector('.error-message');
                    if (existingError) {
                        input.parentNode.removeChild(existingError);
                    }
                }
                
                // Validação específica para e-mail
                if (input.type === 'email' && input.value.trim()) {
                    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                    if (!emailRegex.test(input.value.trim())) {
                        valid = false;
                        input.classList.add('invalid');
                        
                        const errorMessage = document.createElement('span');
                        errorMessage.className = 'error-message';
                        errorMessage.textContent = 'Por favor, insira um e-mail válido';
                        
                        // Remover mensagens de erro anteriores
                        const existingError = input.parentNode.querySelector('.error-message');
                        if (existingError) {
                            input.parentNode.removeChild(existingError);
                        }
                        
                        input.parentNode.appendChild(errorMessage);
                    }
                }
            });
            
            // Validação específica para telefone/WhatsApp
            const phoneInput = this.querySelector('#whatsapp-input');
            if (phoneInput && phoneInput.value.trim()) {
                const phonePattern = /^\(\d{2}\)\s\d{5}-\d{4}$/;
                if (!phonePattern.test(phoneInput.value.trim())) {
                    valid = false;
                    phoneInput.classList.add('invalid');
                    
                    const errorMessage = document.createElement('span');
                    errorMessage.className = 'error-message';
                    errorMessage.textContent = 'Digite um número de WhatsApp válido no formato (99) 99999-9999';
                    
                    // Remover mensagens de erro anteriores
                    const existingError = phoneInput.parentNode.querySelector('.error-message');
                    if (existingError) {
                        phoneInput.parentNode.removeChild(existingError);
                    }
                    
                    phoneInput.parentNode.appendChild(errorMessage);
                }
            }
            
            if (!valid) {
                e.preventDefault();
            }
        });
    });
    
    // Animação ao scroll
    function revealOnScroll() {
        const sections = document.querySelectorAll('section');
        
        sections.forEach(section => {
            const sectionTop = section.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            if (sectionTop < windowHeight - 100) {
                section.classList.add('visible');
            }
        });
    }
    
    // Iniciar com as seções visíveis
    document.querySelectorAll('section').forEach(section => {
        section.classList.add('visible');
    });
    
    // Inicializar contador para números
    function initCounters() {
        const counters = document.querySelectorAll('.counter');
        
        if (counters.length > 0) {
            counters.forEach(counter => {
                const target = parseInt(counter.getAttribute('data-target'));
                const count = 0;
                const increment = target / 100;
                
                function updateCount() {
                    const currentCount = parseInt(counter.innerText);
                    if (currentCount < target) {
                        counter.innerText = Math.ceil(currentCount + increment);
                        setTimeout(updateCount, 20);
                    } else {
                        counter.innerText = target;
                    }
                }
                
                updateCount();
            });
        }
    }
    
    // Verificar se estamos no plano específico baseado na URL
    function checkPlanFromURL() {
        const urlParams = new URLSearchParams(window.location.search);
        const planoSelecionado = urlParams.get('plano');
        
        if (planoSelecionado) {
            const planoRadios = document.querySelectorAll('input[name="plano"]');
            
            planoRadios.forEach(radio => {
                if (radio.value === planoSelecionado) {
                    radio.checked = true;
                    // Disparar evento de mudança para atualizar preço ou outros elementos
                    const event = new Event('change');
                    radio.dispatchEvent(event);
                }
            });
        }
    }
    
    // Executar funcionalidades específicas de página
    const currentPage = document.body.id;
    
    if (currentPage === 'page-registro') {
        checkPlanFromURL();
    }
    
    if (currentPage === 'page-sobre') {
        initCounters();
    }
    
    // Botão voltar ao topo
    const btnTopo = document.querySelector('.btn-topo');
    
    if (btnTopo) {
        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 300) {
                btnTopo.classList.add('visible');
            } else {
                btnTopo.classList.remove('visible');
            }
        });
        
        btnTopo.addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
    
    // Verificar se há uma âncora na URL
    if (window.location.hash) {
        const targetId = window.location.hash.substring(1);
        const targetElement = document.getElementById(targetId);
        
        if (targetElement) {
            // Pequeno atraso para garantir que a página esteja completamente carregada
            setTimeout(() => {
                targetElement.scrollIntoView({ behavior: 'smooth' });
            }, 300);
        }
    }

    // Efeitos 3D para página de FAQ
    if (document.getElementById('page-faq')) {
        // Inicializar efeitos 3D para FAQ
        initFaq3DEffects();
    }

    // Garantir que o link do WhatsApp funcione corretamente
    const whatsappLink = document.querySelector('.comparacao .botao-registrar');
    
    if (whatsappLink) {
        // Garantir que o link esteja correto
        if (!whatsappLink.getAttribute('href').includes('wa.me')) {
            whatsappLink.setAttribute('href', 'https://wa.me/5532933003377?text=Olá,%20gostaria%20de%20registrar%20minha%20marca%20com%20a%20Verima');
        }
        
        // Garantir que abra em nova aba
        whatsappLink.setAttribute('target', '_blank');
        
        // Adicionar efeito visual ao clicar
        whatsappLink.addEventListener('click', function(e) {
            // Adicione algum código de rastreamento aqui se necessário
            console.log('Clique no botão "Registrar com a Verima"');
            
            // Mostrar feedback visual
            this.classList.add('clicked');
            
            // Remover a classe após a animação
            setTimeout(() => {
                this.classList.remove('clicked');
            }, 500);
        });
    }

    // Formatação de telefone no formulário da página inicial
    const phoneInput = document.querySelector('.campo-form[placeholder="WhatsApp com DDD"]');
    if (phoneInput) {
        phoneInput.addEventListener('input', function(e) {
            // Guardar a posição do cursor
            const cursorPosition = this.selectionStart;
            const oldLength = this.value.length;
            
            // Formatar o número
            this.value = formatPhoneNumber(this.value);
            
            // Calcular a nova posição do cursor
            const newLength = this.value.length;
            const newPosition = cursorPosition + (newLength - oldLength);
            
            // Restaurar a posição do cursor
            if (newPosition >= 0) {
                this.setSelectionRange(newPosition, newPosition);
            }
        });
        
        // Garantir que apenas números sejam digitados
        phoneInput.addEventListener('keypress', function(e) {
            const charCode = e.which ? e.which : e.keyCode;
            if (charCode > 31 && (charCode < 48 || charCode > 57)) {
                e.preventDefault();
            }
        });
    }
});

function initFaq3DEffects() {
    // Efeito parallax para o cabeçalho
    const faqHeader = document.querySelector('.faq-header');
    if (faqHeader) {
        document.addEventListener('mousemove', function(e) {
            if (window.innerWidth > 768) {  // Aplicar apenas em desktop
                const xAxis = (window.innerWidth / 2 - e.pageX) / 25;
                const yAxis = (window.innerHeight / 2 - e.pageY) / 25;
                faqHeader.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
            }
        });

        faqHeader.addEventListener('mouseleave', function() {
            faqHeader.style.transform = 'rotateY(0deg) rotateX(0deg)';
        });
    }

    // Animação de entrada para itens FAQ
    const faqItems = document.querySelectorAll('.faq-item');
    
    // Verificar se os itens estão visíveis no viewport
    function checkFaqVisibility() {
        faqItems.forEach((item, index) => {
            const rect = item.getBoundingClientRect();
            if (rect.top < window.innerHeight - 100) {
                item.style.animationDelay = `${index * 0.1}s`;
                item.classList.add('visible');
            }
        });
    }

    // Verificar visibilidade inicial
    checkFaqVisibility();
    
    // Verificar durante a rolagem
    window.addEventListener('scroll', checkFaqVisibility);

    // Melhorar o efeito de clique para os acordeões
    const faqQuestions = document.querySelectorAll('.faq-question');
    
    faqQuestions.forEach(question => {
        question.addEventListener('click', function() {
            const item = this.parentNode;
            
            // Adicionar efeito de clique
            this.style.transform = 'scale(0.98) translateZ(5px)';
            
            // Restaurar após breve delay
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
        });
    });

    // Efeito 3D para os botões CTA
    const ctaButtons = document.querySelectorAll('.btn-faq, .btn-principal, .btn-whatsapp');
    
    ctaButtons.forEach(button => {
        button.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const xc = rect.width / 2;
            const yc = rect.height / 2;
            
            const dx = x - xc;
            const dy = y - yc;
            
            this.style.transform = `perspective(1000px) rotateY(${dx / 20}deg) rotateX(${-dy / 20}deg) translateZ(10px)`;
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = '';
        });
    });

    // Efeito para seção de rodapé
    const faqBottom = document.querySelector('.faq-bottom');
    
    if (faqBottom) {
        window.addEventListener('scroll', function() {
            const rect = faqBottom.getBoundingClientRect();
            const isVisible = rect.top < window.innerHeight && rect.bottom > 0;
            
            if (isVisible) {
                const scrollPercent = Math.min(1, 1 - (rect.top / window.innerHeight));
                faqBottom.style.transform = `translateZ(${scrollPercent * 20}px) translateY(${-scrollPercent * 10}px)`;
            }
        });
    }
}

// Função para toggle de FAQ com efeito 3D aprimorado
function toggleFaq(element) {
    const parent = element.parentNode;
    const isActive = parent.classList.contains('active');
    
    // Fechar todos os outros itens com animação
    document.querySelectorAll('.faq-item').forEach(item => {
        if (item !== parent && item.classList.contains('active')) {
            // Animação de fechamento
            const answer = item.querySelector('.faq-answer');
            answer.style.maxHeight = '0px';
            answer.style.opacity = '0';
            answer.style.transform = 'translateZ(-10px)';
            
            // Remover classe active após a animação
            setTimeout(() => {
                item.classList.remove('active');
            }, 300);
        }
    });
    
    // Toggle para o item clicado
    if (!isActive) {
        parent.classList.add('active');
        
        // Scroll suave para o item expandido
        setTimeout(() => {
            window.scrollTo({
                top: parent.offsetTop - 100,
                behavior: 'smooth'
            });
        }, 300);
        
        // Adicionar efeito de entrada para os elementos internos
        const paragraphs = parent.querySelectorAll('.faq-answer p');
        paragraphs.forEach((p, index) => {
            p.style.opacity = '0';
            p.style.transform = 'translateY(20px) translateZ(0)';
            
            setTimeout(() => {
                p.style.opacity = '1';
                p.style.transform = 'translateY(0) translateZ(10px)';
            }, 300 + (index * 100));
        });
        
        const lists = parent.querySelectorAll('.faq-answer ul');
        lists.forEach((list, index) => {
            list.style.opacity = '0';
            list.style.transform = 'translateY(20px) translateZ(0)';
            
            setTimeout(() => {
                list.style.opacity = '1';
                list.style.transform = 'translateY(0) translateZ(15px)';
            }, 400 + (index * 100));
        });
    } else {
        // Animação de fechamento
        const answer = parent.querySelector('.faq-answer');
        answer.style.maxHeight = '0px';
        answer.style.opacity = '0';
        answer.style.transform = 'translateZ(-10px)';
        
        // Remover classe active após a animação
        setTimeout(() => {
            parent.classList.remove('active');
        }, 300);
    }
}

// Adicionar esta função antes do final do arquivo script.js
function formatPhoneNumber(input) {
    // Remove todos os caracteres não numéricos
    let phoneNumber = input.replace(/\D/g, '');
    
    // Limita a 11 dígitos (DDD + 9 dígitos)
    phoneNumber = phoneNumber.substring(0, 11);
    
    // Formata o número conforme padrão brasileiro
    if (phoneNumber.length > 0) {
        // Adiciona o parêntese para o DDD
        phoneNumber = '(' + phoneNumber;
        
        if (phoneNumber.length > 3) {
            // Fecha o parêntese após o DDD
            phoneNumber = phoneNumber.substring(0, 3) + ') ' + phoneNumber.substring(3);
        }
        
        if (phoneNumber.length > 10) {
            // Adiciona o hífen para os números com 9 dígitos (incluindo o 9 inicial)
            phoneNumber = phoneNumber.substring(0, 10) + '-' + phoneNumber.substring(10);
        }
    }
    
    return phoneNumber;
}

// Header Premium - Comportamento de Scroll
document.addEventListener('DOMContentLoaded', function() {
    const mainHeader = document.querySelector('.main-header');
    let lastScrollTop = 0;

    if (mainHeader) {
        window.addEventListener('scroll', function() {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

            // Adicionar classe scrolled quando scroll > 24px
            if (scrollTop > 24) {
                mainHeader.classList.add('scrolled');
            } else {
                mainHeader.classList.remove('scrolled');
            }

            // Opcional: Esconder/mostrar header baseado na direção do scroll
            if (scrollTop > lastScrollTop && scrollTop > 100) {
                // Scroll para baixo - esconder header
                mainHeader.style.transform = 'translateY(-100%)';
            } else {
                // Scroll para cima - mostrar header
                mainHeader.style.transform = 'translateY(0)';
            }

            lastScrollTop = scrollTop;
        });
    }

    
});