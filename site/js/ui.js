window.ALM_UI = (function () {
  function renderHeader() {
    return `
      <header>
        <div class="header-inner">
          <div style="display:flex; align-items:center; gap:0.75rem;">
            <button id="hamburger-btn" class="btn-icon" aria-label="Open Menu">
              <svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16"/></svg>
              <span style="display:none; @media(min-width:640px){display:inline;}">Menu</span>
            </button>
          </div>

          <a href="index.html" class="business-title">
            <span class="business-name">Alif Laam Meem</span>
            <span class="business-sub">BookStore &amp; Heritage Press</span>
          </a>

          <div style="display:flex; align-items:center; gap:0.75rem;">
            <a href="wishlist.html" class="btn-icon" aria-label="Wishlist" style="display:none; @media(min-width:640px){display:flex;}">
              <svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"/></svg>
            </a>
            <a href="cart.html" class="btn-icon" aria-label="Cart" style="background:var(--color-primary); color:var(--color-on-primary); border-color:var(--color-primary); display:none; @media(min-width:640px){display:flex;}">
              <svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z"/></svg>
              <span id="cart-count-badge" style="font-weight:900;">0</span>
            </a>
          </div>
        </div>
      </header>

      <!-- Hamburger Drawer & Overlay -->
      <div id="drawer-overlay" class="drawer-overlay"></div>
      <nav id="hamburger-drawer" class="hamburger-drawer" aria-label="Main Navigation">
        <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid var(--color-border); padding-bottom:1rem;">
          <span style="font-weight:900; font-size:1.1rem; text-transform:uppercase;">Catalog Navigation</span>
          <button id="drawer-close" class="btn-icon" style="padding:0.4rem 0.6rem;" aria-label="Close Menu">✕</button>
        </div>
        <div style="display:flex; flex-direction:column; gap:0.75rem;">
          <a href="index.html" class="btn-secondary" style="text-align:left;">Home Catalog</a>
          <a href="search.html" class="btn-secondary" style="text-align:left;">Search Books &amp; Filters</a>
          <a href="cart.html" class="btn-secondary" style="text-align:left;">Shopping Cart</a>
          <a href="wishlist.html" class="btn-secondary" style="text-align:left;">Saved Wishlist</a>
          <a href="checkout.html" class="btn-secondary" style="text-align:left;">Secure Checkout</a>
        </div>
      </nav>

      <!-- Mobile Bottom Nav -->
      <nav class="mobile-bottom-nav" aria-label="Mobile Navigation">
        <a href="index.html" class="mobile-nav-item">
          <div class="mobile-nav-icon"><svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25"/></svg></div>
          <span>Home</span>
        </a>
        <a href="search.html" class="mobile-nav-item">
          <div class="mobile-nav-icon"><svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"/></svg></div>
          <span>Browse</span>
        </a>
        <a href="wishlist.html" class="mobile-nav-item">
          <div class="mobile-nav-icon"><svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"/></svg></div>
          <span>Saved</span>
        </a>
        <a href="cart.html" class="mobile-nav-item">
          <div class="mobile-nav-icon"><svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0 z"/></svg></div>
          <span>Cart</span>
        </a>
      </nav>
    `;
  }

  function initHamburger() {
    const btn = document.getElementById("hamburger-btn");
    const drawer = document.getElementById("hamburger-drawer");
    const overlay = document.getElementById("drawer-overlay");
    const closeBtn = document.getElementById("drawer-close");

    if (btn && drawer && overlay) {
      btn.addEventListener("click", () => {
        drawer.classList.add("open");
        overlay.classList.add("open");
      });
      overlay.addEventListener("click", () => {
        drawer.classList.remove("open");
        overlay.classList.remove("open");
      });
      if (closeBtn) {
        closeBtn.addEventListener("click", () => {
          drawer.classList.remove("open");
          overlay.classList.remove("open");
        });
      }
    }
  }

  return {
    renderHeader,
    initHamburger
  };
})();
