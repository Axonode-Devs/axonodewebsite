<template>
  <footer class="glass-footer">

    <div class="footer-left">
      <img src="/titlenavbar.svg" alt="Axonode Footer Logo">
      <span class="copyright">&copy; 2026</span>
    </div>

    <p class="slogan">{{ $t('footer.slogan') }}</p>

    <div class="footer-right">
      <a href="/privacy" class="footer-link">{{ $t('footer.privacy') }}</a>
      <a href="/terms" class="footer-link">{{ $t('footer.terms') }}</a>
      <a href="/conduct" class="footer-link">{{ $t('footer.conduct') }}</a>
      <a href="https://instagram.com/axonode_org" target="_blank" class="footer-link instagram-link">{{ $t('footer.instagram') }}</a>
    </div>
  </footer>
</template>

<style scoped>
.glass-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--space-5) var(--page-x);
  position: relative;
  z-index: 10;
  
  background: color-mix(in srgb, var(--bg-color) 40%, transparent);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  
  font-family: 'Poppins', sans-serif;
  font-size: 0.9rem;
}

.footer-left {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-3);
}

.footer-left img{
  width: 200px;
}

.brand {
  font-weight: 700;
  color: var(--text-color);
  letter-spacing: -0.01em;
}

.copyright {
  color: var(--text-color2);
}

.slogan {
  margin: 0;
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  color: var(--text-color2);
  font-weight: 500;
  white-space: nowrap;
}

.footer-right {
  display: flex;
  align-items: center;
  gap: var(--space-4);
}

.footer-link {
  text-decoration: none;
  color: var(--text-color2);
  font-weight: 300;
  transition: all 0.2s ease;
  font-size: 0.8rem;
}

.footer-link:hover {
  color: var(--text-color);
  transform: translateY(-1px); 
}

.instagram-link:hover {
  color: var(--main3-color) !important; 
}

@media (max-width: 768px) {
  .glass-footer {
    flex-direction: column;
    gap: var(--space-4);
    text-align: center;
  }
  
  .slogan {
    position: static;
    transform: none;
  }
  
  .footer-left {
    flex-direction: column;
    gap: var(--space-1);
  }
  
}
</style>