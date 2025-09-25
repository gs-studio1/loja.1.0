 // ========== CONFIGURAÇÕES ==========
        const MP_PUBLIC_KEY = 'TEST-12345678-1234-1234-1234-123456789012';
        const MP_ACCESS_TOKEN = 'TEST-1234567890123456-123456-123456789012345678901234567890';

        // ========== DADOS DA LOJA ==========
        const categories = [
            {
                id: 'scripts',
                name: 'Scripts',
                description: 'Sistemas completos para seu servidor',
                icon: 'fas fa-code',
                color: '#5865F2'
            },
            {
                id: 'bases',
                name: 'Bases Prontas',
                description: 'Bases completas para iniciar seu servidor',
                icon: 'fas fa-server',
                color: '#57F287'
            },
            {
                id: 'bots',
                name: 'Bots Discord',
                description: 'Bots integrados com FiveM',
                icon: 'fas fa-robot',
                color: '#FEE75C'
            },
            {
                id: 'interfaces',
                name: 'Interfaces',
                description: 'HUDs e interfaces customizadas',
                icon: 'fas fa-palette',
                color: '#EB459E'
            },
            {
                id: 'vehicles',
                name: 'Veículos',
                description: 'Packs de veículos customizados',
                icon: 'fas fa-car',
                color: '#ED4245'
            },
            {
                id: 'maps',
                name: 'Mapas',
                description: 'Mapas e locais customizados',
                icon: 'fas fa-map',
                color: '#9B59B6'
            }
        ];

        const products = [
            // SCRIPTS
            {
                id: 1,
                name: "Sistema de Empregos Avançado",
                category: "scripts",
                description: "Sistema completo com mais de 15 profissões diferentes e sistema de progressão.",
                price: 49.90,
                icon: "fas fa-briefcase",
                featured: true
            },
            {
                id: 2,
                name: "Sistema de Casas",
                category: "scripts",
                description: "Sistema completo de propriedades com compra, venda e customização.",
                price: 39.90,
                icon: "fas fa-home"
            },
            {
                id: 3,
                name: "Sistema de Gangues",
                category: "scripts",
                description: "Sistema completo de gangues com territórios e hierarquia.",
                price: 44.90,
                icon: "fas fa-users"
            },
            {
                id: 4,
                name: "Sistema de Loja de Armas",
                category: "scripts",
                description: "Sistema completo de loja de armas com diferentes categorias.",
                price: 34.90,
                icon: "fas fa-gun"
            },

            // BASES
            {
                id: 5,
                name: "Base RP Completa",
                category: "bases",
                description: "Base completa para servidor de Roleplay com todos os sistemas essenciais.",
                price: 99.90,
                icon: "fas fa-server",
                featured: true
            },
            {
                id: 6,
                name: "Base FiveM Básica",
                category: "bases",
                description: "Base ideal para iniciantes com sistemas essenciais.",
                price: 59.90,
                icon: "fas fa-cube"
            },

            // BOTS
            {
                id: 7,
                name: "Bot de WL",
                category: "bots",
                description: "Bot WL  sistema de liberar id ,vrpex ser quiser pra creative entre nosso dc abra um ticket por favor.",
                price: 25.00,
                icon: "fas fa-robot",
                featured: true
            },
            {
                id: 8,
                name: "Bot de Infos Connect",
                category: "bots",
                description: "Bot completo de Status para  servidor Discord.",
                price: 40.00,
                icon: "fas fa-shield-alt"
            },

            // INTERFACES
            {
                id: 9,
                name: "HUD Customizável",
                category: "interfaces",
                description: "HUD moderno e totalmente customizável para seu servidor.",
                price: 34.90,
                icon: "fas fa-tachometer-alt",
                featured: true
            },
            {
                id: 10,
                name: "Interface de Loja Moderna",
                category: "interfaces",
                description: "Interface moderna para lojas com sistema de categorias.",
                price: 29.90,
                icon: "fas fa-shopping-cart"
            },

            // VEÍCULOS
            {
                id: 11,
                name: "Pack Carros Esportivos",
                category: "vehicles",
                description: "Pack com 10 carros esportivos high-poly.",
                price: 39.90,
                icon: "fas fa-car",
                featured: true
            },
            {
                id: 12,
                name: "Pack Motos Custom",
                category: "vehicles",
                description: "Pack com 8 motos customizadas.",
                price: 29.90,
                icon: "fas fa-motorcycle"
            },

            // MAPAS
            {
                id: 13,
                name: "Mapa Casino Moderno",
                category: "maps",
                description: "Mapa completo de cassino com interiores detalhados.",
                price: 49.90,
                icon: "fas fa-dice",
                featured: true
            },
            {
                id: 14,
                name: "Shopping Center",
                category: "maps",
                description: "Mapa de shopping center com várias lojas.",
                price: 39.90,
                icon: "fas fa-store"
            }
        ];

        // ========== VARIÁVEIS GLOBAIS ==========
        let cart = JSON.parse(localStorage.getItem('fivem_cart')) || [];
        let mercadopago;
        let selectedPayment = 'mercado-pago';
        let currentCategory = 'all';

        // ========== INICIALIZAÇÃO ==========
        document.addEventListener('DOMContentLoaded', function() {
            initializeMercadoPago();
            renderCategories();
            renderCategoryFilters();
            renderProducts();
            updateCartCount();
            updateCategoryCounts();
            
            // Verificar status de pagamento na URL
            checkPaymentStatus();
        });

        // ========== SISTEMA DE CATEGORIAS ==========
        function renderCategories() {
            const grid = document.getElementById('categoriesGrid');
            grid.innerHTML = categories.map(category => {
                const categoryProducts = products.filter(p => p.category === category.id);
                const featuredProduct = categoryProducts.find(p => p.featured) || categoryProducts[0];
                
                return `
                    <div class="category-card" onclick="filterProducts('${category.id}')">
                        <div class="category-icon">
                            <i class="${category.icon}" style="color: ${category.color}"></i>
                        </div>
                        <h3>${category.name}</h3>
                        <p>${category.description}</p>
                        <div style="margin-top: 1rem;">
                            <small>${categoryProducts.length} produtos disponíveis</small>
                        </div>
                        ${featuredProduct ? `
                            <div style="margin-top: 1rem; padding: 0.5rem; background: rgba(255,255,255,0.1); border-radius: 5px;">
                                <strong>Destaque:</strong> ${featuredProduct.name}
                            </div>
                        ` : ''}
                    </div>
                `;
            }).join('');
        }

        function renderCategoryFilters() {
            const filtersContainer = document.querySelector('.categories-section + .container .btn-category').parentElement;
            
            categories.forEach(category => {
                const button = document.createElement('button');
                button.className = 'btn-category';
                button.onclick = () => filterProducts(category.id);
                button.innerHTML = `
                    ${category.name} <span class="category-count" id="count-${category.id}">0</span>
                `;
                filtersContainer.appendChild(button);
            });
        }

        function updateCategoryCounts() {
            // Atualizar contagem para "Todos"
            document.getElementById('count-all').textContent = products.length;
            
            // Atualizar contagem para cada categoria
            categories.forEach(category => {
                const count = products.filter(p => p.category === category.id).length;
                const element = document.getElementById(`count-${category.id}`);
                if (element) {
                    element.textContent = count;
                }
            });
        }

        function filterProducts(category) {
            currentCategory = category;
            
            // Atualizar botões ativos
            document.querySelectorAll('.btn-category').forEach(btn => {
                btn.classList.remove('active');
            });
            
            if (category === 'all') {
                document.querySelector('.btn-category').classList.add('active');
            } else {
                document.querySelectorAll('.btn-category').forEach(btn => {
                    if (btn.textContent.includes(categories.find(c => c.id === category)?.name)) {
                        btn.classList.add('active');
                    }
                });
            }
            
            renderProducts();
        }

        // ========== MERCADO PAGO ==========
        function initializeMercadoPago() {
            mercadopago = new MercadoPago(MP_PUBLIC_KEY, {
                locale: 'pt-BR'
            });
        }

        async function createPreference() {
            const items = cart.map(item => ({
                title: item.name,
                unit_price: item.price,
                quantity: item.quantity,
                currency_id: 'BRL'
            }));

            const preference = {
                items: items,
                back_urls: {
                    success: window.location.href + "?status=success",
                    failure: window.location.href + "?status=failure",
                    pending: window.location.href + "?status=pending"
                },
                auto_return: "approved"
            };

            try {
                const response = await fetch('https://api.mercadopago.com/checkout/preferences', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${MP_ACCESS_TOKEN}`
                    },
                    body: JSON.stringify(preference)
                });

                const data = await response.json();
                return data.id;
            } catch (error) {
                console.error('Erro ao criar preferência:', error);
                showNotification('Erro no sistema de pagamento. Tente novamente.', 'error');
                return null;
            }
        }

        function renderMercadoPagoButton(preferenceId) {
            mercadopago.checkout({
                preference: {
                    id: preferenceId
                },
                render: {
                    container: '#mercadopago-button',
                    label: 'Pagar com Mercado Pago'
                }
            });
        }

        // ========== SISTEMA DE PRODUTOS ==========
        function renderProducts() {
            const grid = document.getElementById('productsGrid');
            const filteredProducts = currentCategory === 'all' 
                ? products 
                : products.filter(p => p.category === currentCategory);
            
            if (filteredProducts.length === 0) {
                grid.innerHTML = `
                    <div style="grid-column: 1 / -1; text-align: center; padding: 3rem;">
                        <i class="fas fa-box-open" style="font-size: 4rem; color: var(--gray); margin-bottom: 1rem;"></i>
                        <h3>Nenhum produto encontrado</h3>
                        <p>Não há produtos disponíveis nesta categoria.</p>
                    </div>
                `;
                return;
            }
            
            grid.innerHTML = filteredProducts.map(product => `
                <div class="product-card">
                    <div class="product-image" style="background: linear-gradient(45deg, ${categories.find(c => c.id === product.category)?.color || '#5865F2'}, var(--secondary))">
                        <i class="${product.icon}"></i>
                    </div>
                    <div class="product-info">
                        <div class="product-category">
                            <i class="${categories.find(c => c.id === product.category)?.icon}"></i>
                            ${categories.find(c => c.id === product.category)?.name}
                            ${product.featured ? '<span style="color: var(--secondary); margin-left: 0.5rem;">⭐ Destaque</span>' : ''}
                        </div>
                        <h3 class="product-title">${product.name}</h3>
                        <p class="product-description">${product.description}</p>
                        <div class="product-footer">
                            <div class="product-price">R$ ${product.price.toFixed(2)}</div>
                            <button class="btn btn-primary" onclick="addToCart(${product.id})">
                                <i class="fas fa-cart-plus"></i> Adicionar
                            </button>
                        </div>
                    </div>
                </div>
            `).join('');
        }

        // ========== SISTEMA DE CARRINHO ==========
        function addToCart(productId) {
            const product = products.find(p => p.id === productId);
            const existingItem = cart.find(item => item.id === productId);
            
            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                cart.push({ ...product, quantity: 1 });
            }
            
            updateCart();
            showNotification(`✅ ${product.name} adicionado ao carrinho!`);
        }

        function updateCart() {
            localStorage.setItem('fivem_cart', JSON.stringify(cart));
            updateCartCount();
            renderCartItems();
        }

        function updateCartCount() {
            const count = cart.reduce((total, item) => total + item.quantity, 0);
            document.querySelector('.cart-count').textContent = count;
        }

        function renderCartItems() {
            const container = document.getElementById('cartItems');
            const totalElement = document.getElementById('cartTotal');
            
            if (cart.length === 0) {
                container.innerHTML = '<p style="text-align: center; color: var(--gray);">Seu carrinho está vazio</p>';
                totalElement.textContent = '0,00';
                return;
            }
            
            container.innerHTML = cart.map(item => `
                <div class="cart-item">
                    <div>
                        <h4>${item.name}</h4>
                        <small>R$ ${item.price.toFixed(2)} cada</small>
                    </div>
                    <div style="display: flex; align-items: center; gap: 1rem;">
                        <button class="btn" onclick="changeQuantity(${item.id}, -1)">-</button>
                        <span>${item.quantity}</span>
                        <button class="btn" onclick="changeQuantity(${item.id}, 1)">+</button>
                        <span style="font-weight: bold;">R$ ${(item.price * item.quantity).toFixed(2)}</span>
                        <button class="btn" onclick="removeFromCart(${item.id})" style="color: #ff6b6b;">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            `).join('');
            
            const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            totalElement.textContent = total.toFixed(2);
        }

        function changeQuantity(productId, change) {
            const item = cart.find(item => item.id === productId);
            if (item) {
                item.quantity += change;
                if (item.quantity <= 0) {
                    removeFromCart(productId);
                } else {
                    updateCart();
                }
            }
        }

        function removeFromCart(productId) {
            cart = cart.filter(item => item.id !== productId);
            updateCart();
        }

        // ========== MODAIS ==========
        function openCart() {
            renderCartItems();
            document.getElementById('cartModal').style.display = 'block';
        }

        function closeCart() {
            document.getElementById('cartModal').style.display = 'none';
        }

        function openCheckout() {
            if (cart.length === 0) {
                showNotification('Seu carrinho está vazio!', 'error');
                return;
            }

            closeCart();
            
            // Atualizar resumo do checkout
            const summary = document.getElementById('checkoutSummary');
            const total = document.getElementById('checkoutTotal');
            
            summary.innerHTML = cart.map(item => `
                <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
                    <span>${item.name} x${item.quantity}</span>
                    <span>R$ ${(item.price * item.quantity).toFixed(2)}</span>
                </div>
            `).join('');
            
            const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            total.textContent = cartTotal.toFixed(2);
            
            // Configurar pagamento
            setupPayment();
            document.getElementById('checkoutModal').style.display = 'block';
        }

        function closeCheckout() {
            document.getElementById('checkoutModal').style.display = 'none';
        }

        function selectPayment(method) {
            selectedPayment = method;
            
            // Atualizar UI
            document.querySelectorAll('.payment-method').forEach(el => {
                el.classList.remove('active');
            });
            event.target.closest('.payment-method').classList.add('active');
            
            // Mostrar método selecionado
            document.querySelectorAll('.payment-container').forEach(el => {
                el.style.display = 'none';
            });
            document.getElementById(`${method}-checkout`).style.display = 'block';
            
            // Configurar pagamento
            setupPayment();
        }

        async function setupPayment() {
            if (selectedPayment === 'mercado-pago') {
                const preferenceId = await createPreference();
                if (preferenceId) {
                    document.getElementById('mercadopago-button').innerHTML = '';
                    renderMercadoPagoButton(preferenceId);
                }
            }
        }

        function confirmPixPayment() {
            // Simular processamento do PIX
            showNotification('Processando pagamento PIX...');
            
            setTimeout(() => {
                closeCheckout();
                showSuccessModal();
            }, 2000);
        }

        function showSuccessModal() {
            // Gerar número de pedido aleatório
            const orderNumber = '#' + Math.random().toString(36).substr(2, 9).toUpperCase();
            document.getElementById('orderNumber').textContent = orderNumber;
            
            // Limpar carrinho
            cart = [];
            updateCart();
            
            document.getElementById('successModal').style.display = 'block';
        }

        function closeSuccessModal() {
            document.getElementById('successModal').style.display = 'none';
        }

        // ========== NOTIFICAÇÕES ==========
        function showNotification(message, type = 'success') {
            const container = document.getElementById('notificationContainer');
            const notification = document.createElement('div');
            notification.className = `notification ${type}`;
            notification.innerHTML = `
                <i class="fas fa-${type === 'success' ? 'check' : 'exclamation-triangle'}"></i>
                ${message}
            `;
            
            container.appendChild(notification);
            
            // Remover após 3 segundos
            setTimeout(() => {
                notification.remove();
            }, 3000);
        }

        // ========== UTILITÁRIOS ==========
        function scrollToCategories() {
            document.getElementById('categorias').scrollIntoView({ 
                behavior: 'smooth' 
            });
        }

        function joinDiscord() {
            showNotification('Redirecionando para o Discord...');
            // Substitua pelo link real do seu Discord
            setTimeout(() => {
                window.open('https://discord.gg/YSEsraRqzf', '_blank');
            }, 1000);
        }

        function checkPaymentStatus() {
            const urlParams = new URLSearchParams(window.location.search);
            const status = urlParams.get('status');
            
            if (status === 'success') {
                showSuccessModal();
                // Limpar parâmetros da URL
                window.history.replaceState({}, document.title, window.location.pathname);
            } else if (status === 'failure') {
                showNotification('Pagamento recusado. Tente novamente.', 'error');
                window.history.replaceState({}, document.title, window.location.pathname);
            }
        }

        // Fechar modais clicando fora
        window.onclick = function(event) {
            const modals = document.querySelectorAll('.modal');
            modals.forEach(modal => {
                if (event.target === modal) {
                    modal.style.display = 'none';
                }
            });

                 // ========== WEBHOOK DISCORD ==========
        const WEBHOOK_URL = 'https://discord.com/api/webhooks/1420812510453567599/0sWwyBnMPK_QYRWc6wdtH2UnWYPuv6I3VT7Oi_lf3Gu0-o2Tiz1niWpHgaBESvjMnMhG'; // COLE SUA URL DO WEBHOOK AQUI

        async function enviarWebhookDiscord(pedidoInfo) {
            if (!WEBHOOK_URL || WEBHOOK_URL.includes('SEU_WEBHOOK_AQUI')) {
                console.log('Webhook não configurado');
                return;
            }

            const embed = {
                title: "🎉 NOVA VENDA REALIZADA!",
                color: 3066993, // Verde
                fields: [
                    { name: "Nº do Pedido", value: pedidoInfo.numero, inline: true },
                    { name: "Valor Total", value: `R$ ${pedidoInfo.total}`, inline: true },
                    { name: "Forma de Pagamento", value: pedidoInfo.metodo, inline: true },
                    { name: "Itens", value: pedidoInfo.itens.join('\n') || 'Nenhum item' },
                    { name: "Data", value: new Date().toLocaleString('pt-BR') },
                    { name: "Status", value: "🟢 Pagamento Aprovado" }
                ],
                timestamp: new Date().toISOString(),
                footer: { text: "FiveM Store - Sistema Automático" }
            };

            try {
                await fetch(WEBHOOK_URL, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ 
                        embeds: [embed],
                        content: `📦 **Nova venda realizada!** - ${pedidoInfo.numero}`
                    })
                });
                console.log('Webhook enviado com sucesso');
            } catch (error) {
                console.error('Erro ao enviar webhook:', error);
            }
        }

        async function enviarWebhookPIX() {
            const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            const itens = cart.map(item => `• ${item.name} x${item.quantity} - R$ ${(item.price * item.quantity).toFixed(2)}`);
            
            const pedidoInfo = {
                numero: '#' + Math.random().toString(36).substr(2, 9).toUpperCase(),
                total: total.toFixed(2),
                metodo: 'PIX',
                itens: itens
            };
            
            await enviarWebhookDiscord(pedidoInfo);
            return pedidoInfo.numero; // Retorna o número do pedido
        }

        async function enviarWebhookMercadoPago() {
            const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            const itens = cart.map(item => `• ${item.name} x${item.quantity} - R$ ${(item.price * item.quantity).toFixed(2)}`);
            
            const pedidoInfo = {
                numero: '#' + Math.random().toString(36).substr(2, 9).toUpperCase(),
                total: total.toFixed(2),
                metodo: 'Mercado Pago',
                itens: itens
            };
            
            await enviarWebhookDiscord(pedidoInfo);
            return pedidoInfo.numero; // Retorna o número do pedido
        }

        // ========== MODIFICAR FUNÇÕES EXISTENTES ==========

        // Modifique a função confirmPixPayment
        async function confirmPixPayment() {
            showNotification('Processando pagamento PIX...');
            
            // ✅ ADICIONAR WEBHOOK
            const numeroPedido = await enviarWebhookPIX();
            
            setTimeout(() => {
                closeCheckout();
                showSuccessModal(numeroPedido); // Passar número do pedido
            }, 2000);
        }

        // Modifique a função checkPaymentStatus
        async function checkPaymentStatus() {
            const urlParams = new URLSearchParams(window.location.search);
            const status = urlParams.get('status');
            
            if (status === 'success') {
                // ✅ ADICIONAR WEBHOOK
                const numeroPedido = await enviarWebhookMercadoPago();
                showSuccessModal(numeroPedido);
                window.history.replaceState({}, document.title, window.location.pathname);
            } else if (status === 'failure') {
                showNotification('Pagamento recusado. Tente novamente.', 'error');
                window.history.replaceState({}, document.title, window.location.pathname);
            }
        }

        // Modifique a função showSuccessModal para aceitar número do pedido
        function showSuccessModal(numeroPedido = null) {
            // Gerar número de pedido aleatório se não fornecido
            const orderNumber = numeroPedido || '#' + Math.random().toString(36).substr(2, 9).toUpperCase();
            document.getElementById('orderNumber').textContent = orderNumber;
            
            // Limpar carrinho
            cart = [];
            updateCart();
            
            document.getElementById('successModal').style.display = 'block';
        }
        }

    


