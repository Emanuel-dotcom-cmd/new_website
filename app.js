const collection = document.querySelector("#collection");
const collectionBtns = document.querySelectorAll("#collection a");
const menu = document.querySelector(".navbar_toggle");
const menuLogo = document.querySelector(".navbar_toggle i");
const nav = document.querySelector("nav");

const createArray = (start, end, factor) => {
  const createTable = (n) => {
    if (n === 0) {
      return 0;
    } else {
      return createTable(n - 1) + factor;
    }
  };
  const number = Array.from({ length: end - start + 1 }, (_, i) => start + i);
  return number.map(createTable);
};

const products = {
  raw: {
    title: "Raw Hair",
    url: "https://luxuryrawhair.netlify.app/raw-hair.html",
    description: ["Le cheveu le plus pur et le plus durable du marché, sans aucun traitement chimique.\n\n100% Brut & Naturel : Provient d'un seul donneur, cuticules intactes et alignées (anti-nœuds).\n- Longévité Exceptionnelle : Dure 3-7 ans et plus avec des soins adaptés.\n- Coloration Illimitée : Se décolore et se colore extrêmement bien (jusqu'au blond le plus clair).\n- Mouvement Authentique : Ondulations et souplesse naturelles qui reprennent vie après chaque lavage.\n- Densité Idéale : Pointes riches, volume naturel et texture « seconde peau ». "],
    images: ["../img/RAW_1.png","../img/RAW_2.png","../img/RAW_3.png"],
    prices: [180,180,190,205,220,220,235,255,275,295,310],
    height: createArray(6,15,2),
    textures:['Straight','Wavy']
  },
  virgin: {
    title: "Virgin Hair",
    url: "https://luxuryrawhair.netlify.app/virgin.html",
    description: ["Une alternative haut de gamme et abordable pour des textures parfaites et régulières.\n\n-Cheveux Naturels Sélectionnés : Issus de 2 à 3 donneurs, cuticules alignées.\n-Textures à la Vapeur : Travaillés sans produits chimiques pour des ondulations (Body Wave, Deep Wave) uniformes.\n- Très Bonne Durabilité : Dure 2 à 3 ans avec un bon entretien.\n- Facile à Coiffer : Plus souple et soyeux, s'adapte très facilement à tous les styles.\n- Excellent Rapport Qualité/Prix : Le compromis parfait entre budget et rendu naturel de qualité."],
    images: ["../img/VIRGIN_1.png", "../img/VIRGIN_2.png","../IMG/VIRGIN_3.png"],
    prices: [145,150,155,160,170,175,180,190,195,210],
    height: createArray(6,15,2),
    textures:['Straight','Body Wave']
  },
  blond: {
    title: "Blond 613",
    url: "https://luxuryrawhair.netlify.app/blond.html",
    description: ["Le blond polaire éclatant, prêt à poser ou à personnaliser.\n\n-Blond Pur & Uniforme : Couleur lumineuse de la racine aux pointes, sans reflets chauds/jaunes.\n-Base de Coloration Idéale : Absorbe parfaitement les teintes pastel, intenses ou personnalisées.\n-Douceur & Brillance : Fibre souple et soyeuse qui reste facile à lisser et boucler.\n-Finition Soignée : Bandes extra-plates et coutures solides pour une pose confortable et invisible."],
    images: ["../img/BLONDE_1.png", "../img/BLONDE_2.jpeg","../img/BLONDE_3.jpeg"],
    prices: [195,210,245,285,325,350,385,415,445,475],
    height: createArray(6,15,2),
    textures:['Straight']
  },
  hd_frontal: {
    title: "HD Frontals",
    url: "https://luxuryrawhair.netlify.app/hd-frontal.html",
    description: [`Lace Frontal 13x4
      Pour une liberté de coiffage absolue. S'étendant d'une oreille à l'autre (13 pouces) avec une profondeur de 4 pouces, la lace frontal 13x4 vous permet de réaliser des raies n'importe où, d'attacher vos cheveux ou de créer des coiffures relevées. Elle offre un effet ligne de cheveux parfaitement naturel comme s'ils poussaient directement de votre cuir chevelu.`],
    images: [
      "../img/LACE_1.png",
      "../img/LACE_2.png",
      "../img/LACE_3.jpeg"],
    prices: [230,240,270,290],
    height: createArray(7,10,2),
    textures:['Straight','Body Wave']
  },
  hd_closure: {
    title: "HD Closure",
    url: "https://luxuryrawhair.netlify.app/hd-closure.html",
    description: [`Lace Closure 5x5
      La solution idéale pour un look naturel et sans effort au quotidien. Sa dimension de 5x5 pouces offre une raie profonde tout en couvrant le haut du front d'une tempe à l'autre. Très facile à entretenir et utilisable sans colle (glueless), elle protège vos cheveux naturels tout en garantissant un résultat impeccable.`],
    images: [
      "../img/CLOSURE_2.jpeg",
      "../img/CLOSURE_3.JPG",
      "../img/CLOSURE_4.JPEG"],
    prices: [190,195,205,220],
    height: createArray(7,10,2),
    textures:['Straight','Body Wave']
  },
  coloration: {
    title: "Colored Hair",
    url: "https://luxuryrawhair.netlify.app/coloration.html",
    description: ["Le cheveu le plus pur et le plus durable du marché, coloré avec soin sans compromettre la fibre.\n100 % Brut & Naturel : Provient d'un seul donneur, cuticules intactes et alignées (anti-nœuds).\n• Des teintes soignées qui gardent leur éclat et leur souplesse.\n• Se coiffe à chaud comme de vrais cheveux avec une protection thermique.\n• Ondulations et souplesse naturelles qui reprennent vie après chaque lavage."],
    images: ["../img/_1B.png"],
    prices:[195,230,265,305,345,380,415,445,475],
    colorOptions: [
      { id: "chatain1B", name: "Chatain #1B", value: "#1a1412", image: "../img/_1B.png" },
      { id: "chatain2", name: "Chatain #2", value: "#2b1b12", image: "../img/_2.png" },
      { id: "chatain3", name: "Chatain #3", value: "#3b2314", image: "../img/_3.png" },
      { id: "chatain4", name: "Chatain #4", value: "#4e2e1a", image: "../img/_4.png" },
      { id: "chatain6", name: "Chatain #6", value: "#9e632b", image: "../img/_6.png" },
      { id: "chatain8", name: "Chatain #8", value: "#b5895a", image: "../img/_8.png" },
      { id: "blond", name: "Blond #4/24", value: "#B09782", image: "../img/_4_24.png" },
      { id: "chatain12", name: "Chatain #12", value: "#d4af7a", image: "../img/_12.png" }
    ],
    height: createArray(7,15,2),
    textures:['Straight','Wavy']
  }
};

let formState = {
  productKey: null,
  texture: null,
  height: null,
  color: null,
  quantity: 1,
  price: 0,
};

const getAdjustedPrice = (productKey, basePrice, texture) => {
  if (!["Wavy", "Body Wave"].includes(texture)) return basePrice;
  return productKey === "virgin" ? basePrice - 5 : basePrice + 10;
};

collectionBtns.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    const productKey = e.currentTarget.dataset.product;
    createHTMLinterface(productKey);
  });
});

if (menu && menuLogo && nav) {
  menu.addEventListener("click",() => {
    if (menuLogo.classList == "ri-menu-line") {
      menuLogo.classList = "ri-close-large-line";
      nav.style.height = "360px";
    } else if (menuLogo.classList == "ri-close-large-line") {
      menuLogo.classList = "ri-menu-line";
      nav.style.height = "12vh";
    }
  });
}

const createHTMLinterface = (productKey) => {
  formState = {...formState,
    productKey,
    price: products[productKey].prices[0], 
    quantity: 1,
    texture: null,
    height: null,
    color: null
  };
    
  createShopping();
  createFormShopping(productKey);
  createImgShopping(productKey);
};

const createShopping = () => {
  const existing = document.querySelector("#shopping");

  if (existing) {
    existing.remove();
    return;
  }

  const shopping = document.createElement("section");
  shopping.id = "shopping";
  collection.appendChild(shopping);
};

const createImgShopping = (productKey) => {
  const shopping = document.querySelector("#shopping");
  const imgGallery = document.createElement("section");
  const imgPostUp = document.createElement("section");
  const imgFull = document.createElement("img");

  imgPostUp.id = "img_post_up";
  imgGallery.id = "img_gallery";
  imgFull.id = "fullImg";
  imgFull.alt = "Full size image";

  const images = createImgSource(productKey);

  images.forEach((src, i) => {
    const thumbnail = document.createElement("img");
    thumbnail.src = src;
    if (i === 0) imgFull.src = src;
    thumbnail.addEventListener("click", () => openFullImg(thumbnail));
    imgGallery.appendChild(thumbnail);
  });

  imgPostUp.appendChild(imgFull);
  shopping.appendChild(imgGallery);
  shopping.appendChild(imgPostUp);
};

const createImgSource = (productKey) => {
  return products[productKey].images;
};

const createFormShopping = (productKey) => {
  createFormTemplate(productKey);
  changeFormTemplate(productKey);
  changeFormTexture(productKey);
  changeFormHeight(productKey);
  changeFormColor(productKey);
};

const openFullImg = (pic) => {
  const fullImg = document.getElementById("fullImg");
  fullImg.src = pic.src;
  fullImg.alt = pic.alt;
};

const createFormTemplate = (productKey) => {
  const shopping = document.querySelector("#shopping");
  const form = document.createElement("form");

  form.id = "shopping_form";
  
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    addToSnipcart();
  });


  const title = document.createElement("h2");
  const priceProduct = document.createElement("h3");
  const heightProduct = document.createElement("h4");
  const heightContainer = document.createElement('section')
  const textureProduct = document.createElement("h4");
  const colorContainer = document.createElement("section");
  const colorTitle = document.createElement("h4");
  const description = document.createElement("p");
  const quantitylabel = document.createElement("label");
  const quantityInput = document.createElement("input");
  const submitBtn = document.createElement("input");
  
  
  title.textContent = 'Nom du produit';
  priceProduct.textContent = 'Prix: 0$';
  textureProduct.textContent = "Choisissez la texture:";
  heightProduct.textContent = "Choisissez la longueur:";
  heightContainer.id = 'height_container';
  colorTitle.textContent = "Choisissez la couleur:";
  colorContainer.id = "color_container";
  description.textContent = "Description du produit";
  quantitylabel.textContent = "Quantité:";
  quantitylabel.htmlFor = "quantity";
  quantityInput.type = "number";
  quantityInput.name = "quantity";
  quantityInput.id = "quantity";
  quantityInput.min = "1";
  quantityInput.value = '1'

  quantityInput.addEventListener("input", (e) => {
  updateFormState("quantity", parseInt(e.target.value));
  });

  submitBtn.id = "submitBtn";
  submitBtn.type = "submit";
  submitBtn.value = "Ajouter au panier";


  
  form.append(
    title,
    priceProduct,
    textureProduct,
    heightProduct,
    heightContainer,
    ...(products[productKey].colorOptions ? [colorTitle, colorContainer] : []),
    quantitylabel,
    quantityInput,
    submitBtn,
    description
  );

  shopping.appendChild(form);
}
const changeFormTemplate = (productKey) => {
  const shopping = document.querySelector("#shopping");
  const form = shopping.querySelector("#shopping_form");
  const productTitle = form.querySelector("h2");
  const priceProduct = form.querySelector("h3");
  const productDescription = form.querySelector("p");

  productTitle.textContent = products[productKey].title;
  productDescription.textContent = products[productKey].description[0];
  priceProduct.textContent = 'Prix: ' + products[productKey].prices[0] + '$';

}

const changeFormTexture = (productKey) => {
  const form = document.querySelector("#shopping_form");
  const textures = products[productKey].textures;
  const referenceNode = form.querySelector("h4:nth-of-type(2)");

  textures.forEach(texture => {
    const btn = document.createElement("input");
    btn.type = "button";
    btn.value = texture;
    btn.name = "texture";
    btn.className = "texture-btn"; // Pour le CSS

    btn.addEventListener("click", () => {
      updateFormState("texture", texture);
    });

    form.insertBefore(btn, referenceNode);
  });
};

const changeFormHeight = (productKey) => {
  const container = document.querySelector("#height_container");
  const heights = products[productKey].height;

  heights.forEach(height => {
    const btn = document.createElement("input");
    btn.type = "button";
    btn.value = height;
    btn.name = "height";

    btn.addEventListener("click", () => {
      updateFormState("height", height, productKey);
    });

    container.appendChild(btn);
  });
};

const changeFormColor = (productKey) => {
  const colors = products[productKey].colorOptions;
  if (!colors) return;

  const container = document.querySelector("#color_container");

  colors.forEach(color => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "color-swatch";
    btn.name = "color";
    btn.style.backgroundColor = color.value;
    btn.dataset.color = color.id;
    btn.setAttribute("aria-label", color.name);
    btn.setAttribute("aria-pressed", "false");
    btn.title = color.name;

    btn.addEventListener("click", () => {
      updateFormState("color", color, productKey);
    });

    container.appendChild(btn);
  });
};


const updateFormState = (type, value, productKey = formState.productKey) => {
  const form = document.querySelector("#shopping_form");
  const priceProduct = form.querySelector("h3");
  const prices = products[productKey].prices;

  if (type === "texture") {
    formState.texture = value;

    const heightIndex = formState.height
      ? products[productKey].height.indexOf(Number(formState.height))
      : 0;
    const basePrice = prices[heightIndex === -1 ? 0 : heightIndex];
    formState.price = getAdjustedPrice(productKey, basePrice, value);
    priceProduct.textContent = `Prix: ${formState.price}$`;

    document.querySelectorAll('input[name="texture"]').forEach(btn => {
      btn.style.backgroundColor = btn.value === value ? "var(--button_color)" : "";
      btn.style.color = btn.value === value ? "white" : "";
    });
  }

  if (type === "height") {
    formState.height = value;

    const heights = products[productKey].height;
    const i = heights.indexOf(Number(value));

    if (i !== -1) {
      formState.price = getAdjustedPrice(productKey, prices[i], formState.texture);
      priceProduct.textContent = `Prix: ${formState.price}$`;
    }

    form.querySelectorAll('input[name="height"]').forEach(btn => {
      btn.style.backgroundColor = parseInt(btn.value) === parseInt(value) ? "var(--button_color)" : "";
      btn.style.color = parseInt(btn.value) === parseInt(value) ? "white" : "";
    });
  }

  if (type === "color") {
    formState.color = value;

    const fullImg = document.querySelector("#fullImg");
    const thumbnail = document.querySelector("#img_gallery img");
    fullImg.src = value.image;
    fullImg.alt = `${products[productKey].title} - ${value.name}`;
    if (thumbnail) {
      thumbnail.src = value.image;
      thumbnail.alt = fullImg.alt;
    }

    form.querySelectorAll('button[name="color"]').forEach(btn => {
      const isSelected = btn.dataset.color === value.id;
      btn.classList.toggle("is-selected", isSelected);
      btn.setAttribute("aria-pressed", String(isSelected));
    });
  }

  if (type === "quantity") {
    formState.quantity = value;
  }
};


const addToSnipcart = () => {
  if (!formState.texture || !formState.height) {
    alert("Veuillez choisir texture et longueur");
    return;
  }

  if (products[formState.productKey].colorOptions && !formState.color) {
    alert("Veuillez choisir une couleur.");
    return;
  }

  const product = products[formState.productKey];
  const variantId = formState.color
    ? `${formState.productKey}-${formState.height}-${formState.texture.toLowerCase()}-${formState.color.id}`
    : `${formState.productKey}-${formState.height}`;

  Snipcart.api.cart.items.add({
    id: variantId,
    name: `${product.title}`,
    price: parseFloat(formState.price),
    quantity: formState.quantity,
    image: formState.color ? formState.color.image : product.images[0],
    description: product.description[0],
    url: product.url || 'https://luxuryrawhair.netlify.app/',
    customFields: [
      {
        name: "Texture",
        value: formState.texture
      },
      {
        name: "Longueur",
        value: String(formState.height) + " pouces"
      },
      ...(formState.color
        ? [{ name: "Couleur", value: formState.color.name }]
        : [])
    ]
  });
};

const highlightButtons = (type, value) => {
  document.querySelectorAll(`input[type="button"]`).forEach(btn => {
    if (btn.value == value) {
      btn.style.backgroundColor = "var(--button_color)";
      btn.style.color = "white";
    } else {
      btn.style.backgroundColor = "";
      btn.style.color = "";
    }
  });
};
