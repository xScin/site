/**
 * Montezza Corse - Button Enhancement Script
 * Melhor experiência dos botões, hover states, e interações
 */

(function() {
  'use strict';

  // ═══════════════════════════════════════════════════════════════
  // 1. APPLY SMOOTH TRANSITIONS ON ALL BUTTONS
  // ═══════════════════════════════════════════════════════════════
  const applyButtonStyles = () => {
    const style = document.createElement('style');
    style.textContent = `
      .btn {
        position: relative;
        overflow: hidden;
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        border: 1px solid rgba(192, 192, 192, 0.3);
      }

      .btn::before {
        content: '';
        position: absolute;
        top: 50%;
        left: 50%;
        width: 0;
        height: 0;
        border-radius: 50%;
        background: rgba(192, 192, 192, 0.1);
        transform: translate(-50%, -50%);
        transition: width 0.6s, height 0.6s;
      }

      .btn:hover::before {
        width: 300px;
        height: 300px;
      }

      .btn-primary {
        background: linear-gradient(135deg, #C0C0C0 0%, #E8E8E8 100%);
        color: #0A0A0A;
        font-weight: 600;
      }

      .btn-primary:hover {
        background: linear-gradient(135deg, #E8E8E8 0%, #ffffff 100%);
        box-shadow: 0 0 30px rgba(192, 192, 192, 0.5);
        transform: translateY(-2px);
      }

      .btn-outline {
        background: transparent;
        color: #C0C0C0;
        border: 1px solid #C0C0C0;
      }

      .btn-outline:hover {
        background: rgba(192, 192, 192, 0.1);
        color: #E8E8E8;
        border-color: #E8E8E8;
        box-shadow: inset 0 0 20px rgba(192, 192, 192, 0.2);
        transform: translateY(-2px);
      }

      .btn span {
        position: relative;
        z-index: 1;
      }

      .btn:active {
        transform: translateY(0);
      }
    `;
    document.head.appendChild(style);
  };

  // ═══════════════════════════════════════════════════════════════
  // 2. FIX BUTTON CLICK HANDLERS
  // ═══════════════════════════════════════════════════════════════
  const fixButtonHandlers = () => {
    const buttons = document.querySelectorAll('.btn');
    
    buttons.forEach(btn => {
      // Remover handlers duplicados
      btn.onclick = null;
      
      // Adicionar novo handler melhorado
      btn.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        
        // Verificar se é um scroll button
        const scrollTarget = this.getAttribute('href') || 
                            this.getAttribute('data-target') ||
                            this.getAttribute('onclick')?.match(/#\w+/)?.[0];
        
        if (scrollTarget && scrollTarget.startsWith('#')) {
          const targetId = scrollTarget.slice(1);
          const targetElement = document.getElementById(targetId);
          
          if (targetElement) {
            targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }
      }, true);
    });
  };

  // ═══════════════════════════════════════════════════════════════
  // 3. FORM BUTTON FIXES
  // ═══════════════════════════════════════════════════════════════
  const fixFormButtons = () => {
    const submitBtn = document.querySelector('button[type="submit"]');
    
    if (submitBtn) {
      // Remover handler antigo
      submitBtn.onclick = null;
      
      // Adicionar novo handler com feedback
      submitBtn.addEventListener('click', function(e) {
        e.preventDefault();
        
        // Validar formulário
        const form = this.closest('form');
        if (form && !form.checkValidity()) {
          alert('Por favor, preencha todos os campos corretamente.');
          return;
        }
        
        // Mudar estado do botão durante envio
        this.disabled = true;
        const originalText = this.innerHTML;
        this.innerHTML = '<span>Enviando...</span>';
        
        // Simular envio (pode ser substituído por fetch/ajax)
        setTimeout(() => {
          this.disabled = false;
          this.innerHTML = originalText;
          if (form) form.reset();
          alert('Mensagem enviada com sucesso!');
        }, 1500);
      });
    }
  };

  // ═══════════════════════════════════════════════════════════════
  // 4. RIPPLE EFFECT ON CLICK
  // ═══════════════════════════════════════════════════════════════
  const addRippleEffect = () => {
    const buttons = document.querySelectorAll('.btn');
    
    buttons.forEach(btn => {
      btn.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.cssText = `
          position: absolute;
          top: ${y}px;
          left: ${x}px;
          width: ${size}px;
          height: ${size}px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.5);
          pointer-events: none;
          animation: ripple-animation 0.6s ease-out;
        `;
        
        this.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
      });
    });
    
    // Adicionar animação CSS
    const style = document.createElement('style');
    style.textContent = `
      @keyframes ripple-animation {
        from {
          transform: scale(1);
          opacity: 1;
        }
        to {
          transform: scale(4);
          opacity: 0;
        }
      }
    `;
    document.head.appendChild(style);
  };

  // ═══════════════════════════════════════════════════════════════
  // 5. ENHANCE NAVIGATION BUTTONS
  // ═══════════════════════════════════════════════════════════════
  const enhanceNavButtons = () => {
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
      link.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        
        if (href === '#' || href === '') {
          e.preventDefault();
          return;
        }
        
        // Permitir navegação padrão, mas com smooth scroll
        const targetId = href.slice(1);
        const targetElement = document.getElementById(targetId);
        
        if (targetElement) {
          e.preventDefault();
          targetElement.scrollIntoView({ 
            behavior: 'smooth', 
            block: 'start' 
          });
        }
      });
    });
  };

  // ═══════════════════════════════════════════════════════════════
  // 6. INITIALIZE ON DOM READY
  // ═══════════════════════════════════════════════════════════════
  const init = () => {
    applyButtonStyles();
    fixButtonHandlers();
    fixFormButtons();
    addRippleEffect();
    enhanceNavButtons();
    
    console.log('✓ Montezza Buttons Script loaded successfully');
  };

  // Executar quando DOM estiver pronto
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
