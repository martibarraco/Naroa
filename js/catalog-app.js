(function () {
  var NAROA_PRODUCTS_KEY = "naroa_custom_products";

  function naroaGetCustomProducts() {
    try {
      var raw = localStorage.getItem(NAROA_PRODUCTS_KEY);
      var list = raw ? JSON.parse(raw) : [];
      return Array.isArray(list) ? list : [];
    } catch (e) {
      return [];
    }
  }

  function escAttr(s) {
    return String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;");
  }

  function escHtml(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
  }

  function sectionKind(section) {
    if (section === "tops") return "Top";
    if (section === "sandalias") return "Sandalias";
    return "Vestido";
  }

  function renderCard(p) {
    var imgSrc = p.imageDataUrl || p.src;
    if (!imgSrc) return "";
    var alt = p.alt || p.nombre || "Producto";
    var kind = sectionKind(p.section);
    var nombre = escHtml(p.nombre || "Nombre");
    return (
      '<article class="catalog-card" role="listitem">' +
      '<a href="#" class="product-card-link">' +
      '<div class="product-thumb">' +
      '<img src="' +
      escAttr(imgSrc) +
      '" alt="' +
      escAttr(alt) +
      '" width="400" height="500" loading="lazy" />' +
      "</div>" +
      '<div class="product-meta">' +
      '<span class="product-kind">' +
      kind +
      "</span>" +
      "<em class=\"product-name-italic\">" +
      nombre +
      "</em>" +
      "</div>" +
      "</a>" +
      "</article>"
    );
  }

  function renderSection(sectionId, products) {
    var el = document.getElementById(sectionId + "-grid");
    if (!el) return;
    var items = products.filter(function (p) {
      return p.section === sectionId;
    });
    if (items.length === 0) {
      el.className = "catalog-grid catalog-grid--empty";
      el.innerHTML = '<p class="catalog-empty">Próximamente.</p>';
      el.removeAttribute("role");
      return;
    }
    el.className = "catalog-grid";
    el.setAttribute("role", "list");
    el.innerHTML = items.map(renderCard).join("");
  }

  function mergeProducts() {
    var defaults = typeof NAROA_DEFAULT_PRODUCTS !== "undefined" ? NAROA_DEFAULT_PRODUCTS : [];
    var custom = typeof naroaGetCustomProducts === "function" ? naroaGetCustomProducts() : [];
    return defaults.concat(custom);
  }

  function init() {
    var all = mergeProducts();
    renderSection("vestidos", all);
    renderSection("tops", all);
    renderSection("sandalias", all);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
