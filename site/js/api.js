window.ALM_API = (function () {
  function getCart() {
    try {
      return JSON.parse(localStorage.getItem("alm_cart") || "[]");
    } catch {
      return [];
    }
  }

  function saveCart(cart) {
    localStorage.setItem("alm_cart", JSON.stringify(cart));
    updateCounters();
  }

  function addToCart(bookId) {
    const cart = getCart();
    const existing = cart.find(item => item.bookId === bookId);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ bookId, qty: 1 });
    }
    saveCart(cart);
    alert("Book added to cart successfully!");
  }

  function getWishlist() {
    try {
      return JSON.parse(localStorage.getItem("alm_wishlist") || "[]");
    } catch {
      return [];
    }
  }

  function toggleWishlist(bookId) {
    let list = getWishlist();
    if (list.includes(bookId)) {
      list = list.filter(id => id !== bookId);
      alert("Removed from wishlist.");
    } else {
      list.push(bookId);
      alert("Added to wishlist!");
    }
    localStorage.setItem("alm_wishlist", JSON.stringify(list));
    updateCounters();
  }

  function updateCounters() {
    const cart = getCart();
    const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
    const cartCountEl = document.getElementById("cart-count-badge");
    if (cartCountEl) {
      cartCountEl.textContent = totalCount;
    }
  }

  return {
    getCart,
    saveCart,
    addToCart,
    getWishlist,
    toggleWishlist,
    updateCounters
  };
})();
