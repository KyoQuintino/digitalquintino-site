(() => {
  const allBooks = [...(window.DQ_BOOKS || [])].sort((a, b) =>
    new Intl.Collator("pt-BR", { numeric: true, sensitivity: "base" }).compare(a.title, b.title)
  );
  const grid = document.getElementById("showcase-grid");
  const search = document.getElementById("showcase-search");
  const count = document.getElementById("showcase-count");
  if (!grid || !search || !count) return;

  const copy = {
    pt: {
      count: n => `${n} ${n === 1 ? "título" : "títulos"}`,
      price: "Preço: a definir",
      checkout: "Checkout: a definir",
      cover: title => `Capa de ${title}`,
      empty: "Nenhum título encontrado. Tente outra busca."
    },
    en: {
      count: n => `${n} ${n === 1 ? "title" : "titles"}`,
      price: "Price: to be defined",
      checkout: "Checkout: to be defined",
      cover: title => `Cover of ${title}`,
      empty: "No titles found. Try another search."
    },
    es: {
      count: n => `${n} ${n === 1 ? "título" : "títulos"}`,
      price: "Precio: por definir",
      checkout: "Checkout: por definir",
      cover: title => `Portada de ${title}`,
      empty: "No se encontraron títulos. Prueba otra búsqueda."
    }
  };

  const language = () => {
    try {
      const stored = localStorage.getItem("dq-locale-v1");
      if (["pt", "en", "es"].includes(stored)) return stored;
    } catch { /* use the document language */ }
    const docLang = document.documentElement.lang;
    return docLang.startsWith("en") ? "en" : docLang.startsWith("es") ? "es" : "pt";
  };
  const normalize = value => String(value || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase();

  function render() {
    const lang = language();
    const words = copy[lang] || copy.pt;
    const query = normalize(search.value).trim();
    const visibleBooks = allBooks.filter(book => !query || normalize(book.title).includes(query));
    count.textContent = words.count(visibleBooks.length);
    grid.replaceChildren();

    if (!visibleBooks.length) {
      const empty = document.createElement("p");
      empty.className = "showcase-empty";
      empty.textContent = words.empty;
      grid.append(empty);
      return;
    }

    visibleBooks.forEach(book => {
      const position = allBooks.indexOf(book) + 1;
      const card = document.createElement("article");
      card.className = "showcase-card";

      const visual = document.createElement("div");
      visual.className = "showcase-cover-stage";
      const index = document.createElement("span");
      index.className = "showcase-index";
      index.textContent = String(position).padStart(2, "0");
      const image = document.createElement("img");
      image.className = "showcase-cover-image";
      image.src = book.cover;
      image.alt = words.cover(book.title);
      image.loading = position <= 4 ? "eager" : "lazy";
      image.decoding = "async";
      visual.append(index, image);

      const body = document.createElement("div");
      body.className = "showcase-card-body";
      const title = document.createElement("h3");
      title.className = "showcase-card-title";
      title.textContent = book.title;
      const price = document.createElement("p");
      price.className = "showcase-card-meta";
      price.textContent = words.price;
      const checkout = document.createElement("p");
      checkout.className = "showcase-card-checkout";
      checkout.textContent = words.checkout;
      body.append(title, price, checkout);
      card.append(visual, body);
      grid.append(card);
    });
  }

  search.addEventListener("input", render);
  document.getElementById("language")?.addEventListener("change", render);
  render();
})();
