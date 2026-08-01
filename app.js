const stores = ["Aldi", "Consum", "Bonpreu", "Lidl", "Bonarea"];
const storeAliases = {
  aldi: "Aldi",
  consum: "Consum",
  bonpreu: "Bonpreu",
  "bon preu": "Bonpreu",
  lidl: "Lidl",
  bonarea: "Bonarea",
  "bon area": "Bonarea"
};

const recipes = [
  {
    day: "Lunes",
    name: "Bowl tibio de pollo, boniato y espinacas",
    minutes: 35,
    season: ["invierno", "otono"],
    goal: ["balanced", "protein"],
    reason: "Aguanta bien preparado y suma proteina sin complicar la semana.",
    ingredients: [["Pechuga de pollo", 450, "g"], ["Boniato", 600, "g"], ["Espinacas", 200, "g"], ["Yogur natural", 125, "g"]],
    macros: { kcal: 620, protein: 46, carbs: 58, fat: 19 }
  },
  {
    day: "Martes",
    name: "Lentejas rapidas con calabaza y huevo",
    minutes: 30,
    season: ["invierno", "otono"],
    goal: ["balanced", "cheap"],
    reason: "Barato, saciante y con ingredientes faciles de encontrar.",
    ingredients: [["Lentejas cocidas", 500, "g"], ["Calabaza", 500, "g"], ["Huevos", 4, "ud"], ["Cebolla", 1, "ud"]],
    macros: { kcal: 540, protein: 29, carbs: 64, fat: 17 }
  },
  {
    day: "Miercoles",
    name: "Tacos de merluza con col crujiente",
    minutes: 25,
    season: ["primavera", "verano", "invierno"],
    goal: ["balanced", "light"],
    reason: "Fresco, rapido y distinto sin pedir ingredientes raros.",
    ingredients: [["Merluza", 400, "g"], ["Tortillas de maiz", 8, "ud"], ["Col", 300, "g"], ["Lima", 2, "ud"]],
    macros: { kcal: 510, protein: 36, carbs: 57, fat: 14 }
  },
  {
    day: "Jueves",
    name: "Pasta integral con pesto de guisantes y ricotta",
    minutes: 20,
    season: ["primavera", "verano"],
    goal: ["balanced", "cheap"],
    reason: "Una cena expres con verdura escondida y buena energia.",
    ingredients: [["Pasta integral", 360, "g"], ["Guisantes", 300, "g"], ["Ricotta", 200, "g"], ["Albahaca", 1, "manojo"]],
    macros: { kcal: 690, protein: 30, carbs: 94, fat: 20 }
  },
  {
    day: "Viernes",
    name: "Arroz salteado con tofu, setas y naranja",
    minutes: 30,
    season: ["invierno", "primavera", "otono"],
    goal: ["balanced", "light"],
    reason: "Sabor original con productos de temporada y buena textura.",
    ingredients: [["Tofu firme", 400, "g"], ["Arroz", 320, "g"], ["Setas", 350, "g"], ["Naranja", 2, "ud"]],
    macros: { kcal: 610, protein: 28, carbs: 82, fat: 18 }
  },
  {
    day: "Sabado",
    name: "Shakshuka verde con garbanzos",
    minutes: 35,
    season: ["primavera", "verano", "otono"],
    goal: ["balanced", "protein", "cheap"],
    reason: "Plato de sarten unico, vistoso y muy nutritivo.",
    ingredients: [["Garbanzos cocidos", 500, "g"], ["Huevos", 4, "ud"], ["Acelgas", 300, "g"], ["Pan integral", 1, "ud"]],
    macros: { kcal: 590, protein: 31, carbs: 68, fat: 20 }
  },
  {
    day: "Domingo",
    name: "Crema de zanahoria asada con sardinas y semillas",
    minutes: 45,
    season: ["invierno", "otono"],
    goal: ["light", "cheap"],
    reason: "Ideal para dejar base hecha y aprovechar verdura economica.",
    ingredients: [["Zanahoria", 800, "g"], ["Sardinas", 2, "latas"], ["Patata", 400, "g"], ["Semillas", 80, "g"]],
    macros: { kcal: 480, protein: 25, carbs: 52, fat: 18 }
  },
  {
    day: "Extra",
    name: "Ensalada templada de alubias, tomate y caballa",
    minutes: 18,
    season: ["primavera", "verano"],
    goal: ["protein", "cheap"],
    reason: "Muy rapida y con buena densidad nutricional.",
    ingredients: [["Alubias cocidas", 500, "g"], ["Tomate", 500, "g"], ["Caballa", 2, "latas"], ["Rucula", 100, "g"]],
    macros: { kcal: 520, protein: 34, carbs: 50, fat: 18 }
  },
  {
    day: "Extra",
    name: "Curry suave de verduras, arroz y yogur",
    minutes: 40,
    season: ["invierno", "otono", "primavera"],
    goal: ["balanced", "cheap"],
    reason: "Perfecto para batch cooking y para usar verduras de temporada.",
    ingredients: [["Arroz", 320, "g"], ["Calabacin", 450, "g"], ["Zanahoria", 400, "g"], ["Yogur natural", 125, "g"]],
    macros: { kcal: 575, protein: 18, carbs: 92, fat: 14 }
  },
  {
    day: "Extra",
    name: "Frittata de patata, espinacas y queso fresco",
    minutes: 28,
    season: ["primavera", "verano", "otono", "invierno"],
    goal: ["balanced", "protein", "cheap"],
    reason: "Cena sencilla, rica en proteina y perfecta para aprovechar huevos.",
    ingredients: [["Huevos", 5, "ud"], ["Patata", 450, "g"], ["Espinacas", 150, "g"], ["Queso fresco", 200, "g"]],
    macros: { kcal: 560, protein: 36, carbs: 42, fat: 24 }
  },
  {
    day: "Extra",
    name: "Poke mediterraneo de garbanzos, atun y naranja",
    minutes: 16,
    season: ["primavera", "verano"],
    goal: ["protein", "light"],
    reason: "Muy rapido y fresco, con contraste dulce y salado.",
    ingredients: [["Garbanzos cocidos", 400, "g"], ["Atun", 2, "latas"], ["Naranja", 2, "ud"], ["Rucula", 100, "g"]],
    macros: { kcal: 505, protein: 38, carbs: 46, fat: 16 }
  },
  {
    day: "Extra",
    name: "Sopa miso de tofu, setas y arroz",
    minutes: 22,
    season: ["otono", "invierno", "primavera"],
    goal: ["light", "balanced"],
    reason: "Ligera, reconfortante y con buena saciedad.",
    ingredients: [["Tofu firme", 300, "g"], ["Setas", 300, "g"], ["Arroz", 240, "g"], ["Espinacas", 150, "g"]],
    macros: { kcal: 470, protein: 24, carbs: 62, fat: 13 }
  },
  {
    day: "Extra",
    name: "Piadina integral de pollo, col y salsa de yogur",
    minutes: 18,
    season: ["primavera", "verano", "otono"],
    goal: ["protein", "balanced"],
    reason: "Formato facil para llevar y muy adaptable.",
    ingredients: [["Pechuga de pollo", 400, "g"], ["Pan integral", 2, "ud"], ["Col", 250, "g"], ["Yogur natural", 125, "g"]],
    macros: { kcal: 610, protein: 44, carbs: 58, fat: 18 }
  },
  {
    day: "Extra",
    name: "Risotto rapido de calabaza, setas y ricotta",
    minutes: 35,
    season: ["otono", "invierno"],
    goal: ["balanced"],
    reason: "Cremoso sin complicarse y con producto de temporada.",
    ingredients: [["Arroz", 320, "g"], ["Calabaza", 500, "g"], ["Setas", 250, "g"], ["Ricotta", 180, "g"]],
    macros: { kcal: 650, protein: 23, carbs: 96, fat: 18 }
  },
  {
    day: "Extra",
    name: "Hamburguesa de alubias con ensalada crujiente",
    minutes: 32,
    season: ["primavera", "verano", "otono"],
    goal: ["cheap", "balanced"],
    reason: "Vegetal, economica y con textura potente.",
    ingredients: [["Alubias cocidas", 500, "g"], ["Pan integral", 2, "ud"], ["Col", 250, "g"], ["Tomate", 250, "g"]],
    macros: { kcal: 585, protein: 27, carbs: 82, fat: 16 }
  }
];

recipes.push(
  {
    day: "Extra",
    name: "Orzo cremoso de tomate, atun y albahaca",
    minutes: 24,
    season: ["primavera", "verano"],
    goal: ["balanced", "cheap"],
    reason: "Rapido, economico y con sabor mediterraneo.",
    ingredients: [["Pasta integral", 320, "g"], ["Tomate", 450, "g"], ["Atun", 2, "latas"], ["Albahaca", 1, "manojo"]],
    macros: { kcal: 615, protein: 36, carbs: 82, fat: 15 }
  },
  {
    day: "Extra",
    name: "Pollo especiado con arroz, col y lima",
    minutes: 30,
    season: ["primavera", "verano", "otono"],
    goal: ["protein", "balanced"],
    reason: "Alta proteina, buena saciedad y compra sencilla.",
    ingredients: [["Pechuga de pollo", 480, "g"], ["Arroz", 300, "g"], ["Col", 250, "g"], ["Lima", 2, "ud"]],
    macros: { kcal: 640, protein: 52, carbs: 74, fat: 12 }
  },
  {
    day: "Extra",
    name: "Garbanzos crujientes con boniato y yogur",
    minutes: 34,
    season: ["otono", "invierno", "primavera"],
    goal: ["balanced", "cheap"],
    reason: "Muy saciante y perfecto para preparar de mas.",
    ingredients: [["Garbanzos cocidos", 500, "g"], ["Boniato", 500, "g"], ["Yogur natural", 125, "g"], ["Espinacas", 150, "g"]],
    macros: { kcal: 590, protein: 26, carbs: 86, fat: 14 }
  },
  {
    day: "Extra",
    name: "Merluza al papillote con patata y calabacin",
    minutes: 32,
    season: ["primavera", "verano", "otono"],
    goal: ["light", "protein"],
    reason: "Ligero, limpio y muy facil de cocinar.",
    ingredients: [["Merluza", 420, "g"], ["Patata", 450, "g"], ["Calabacin", 350, "g"], ["Lima", 1, "ud"]],
    macros: { kcal: 495, protein: 42, carbs: 54, fat: 10 }
  },
  {
    day: "Extra",
    name: "Ensalada templada de pasta, ricotta y setas",
    minutes: 22,
    season: ["otono", "primavera"],
    goal: ["balanced"],
    reason: "Comoda para llevar y con textura cremosa.",
    ingredients: [["Pasta integral", 340, "g"], ["Ricotta", 180, "g"], ["Setas", 300, "g"], ["Rucula", 100, "g"]],
    macros: { kcal: 625, protein: 28, carbs: 88, fat: 18 }
  },
  {
    day: "Extra",
    name: "Tostadas de sardina, tomate y queso fresco",
    minutes: 14,
    season: ["primavera", "verano"],
    goal: ["protein", "cheap", "light"],
    reason: "Cena express con buena proteina y omega 3.",
    ingredients: [["Pan integral", 2, "ud"], ["Sardinas", 2, "latas"], ["Tomate", 300, "g"], ["Queso fresco", 150, "g"]],
    macros: { kcal: 520, protein: 38, carbs: 45, fat: 20 }
  },
  {
    day: "Extra",
    name: "Arroz meloso de lentejas, calabaza y especias",
    minutes: 38,
    season: ["otono", "invierno"],
    goal: ["cheap", "balanced"],
    reason: "Barato, completo y muy reconfortante.",
    ingredients: [["Arroz", 280, "g"], ["Lentejas cocidas", 400, "g"], ["Calabaza", 450, "g"], ["Cebolla", 1, "ud"]],
    macros: { kcal: 600, protein: 24, carbs: 104, fat: 9 }
  },
  {
    day: "Extra",
    name: "Wrap frio de tofu, naranja y rucula",
    minutes: 12,
    season: ["primavera", "verano"],
    goal: ["light", "balanced"],
    reason: "Muy rapido cuando no apetece cocinar.",
    ingredients: [["Tofu firme", 300, "g"], ["Tortillas de maiz", 6, "ud"], ["Naranja", 2, "ud"], ["Rucula", 100, "g"]],
    macros: { kcal: 530, protein: 27, carbs: 66, fat: 16 }
  }
);

const recipePrep = {
  "Bowl tibio de pollo, boniato y espinacas": ["Asa el boniato en dados con sal y especias.", "Marca el pollo a la plancha y corta en tiras.", "Sirve con espinacas y una salsa rapida de yogur."],
  "Lentejas rapidas con calabaza y huevo": ["Sofrie cebolla y calabaza en dados.", "Anade lentejas cocidas y un poco de agua.", "Corona con huevo cocido o a la plancha."],
  "Tacos de merluza con col crujiente": ["Cocina la merluza con lima y sal.", "Corta la col fina y aliña con yogur o lima.", "Rellena tortillas y sirve al momento."],
  "Pasta integral con pesto de guisantes y ricotta": ["Cuece la pasta y reserva agua.", "Tritura guisantes con ricotta y albahaca.", "Mezcla con la pasta hasta que quede cremosa."],
  "Arroz salteado con tofu, setas y naranja": ["Dora el tofu en dados.", "Saltea setas y anade arroz ya cocido.", "Termina con zumo y ralladura de naranja."],
  "Shakshuka verde con garbanzos": ["Saltea acelgas con garbanzos.", "Abre huecos y casca los huevos.", "Tapa hasta que cuajen y acompana con pan."],
  "Crema de zanahoria asada con sardinas y semillas": ["Asa zanahoria y patata.", "Tritura con agua caliente hasta textura crema.", "Sirve con sardinas y semillas por encima."],
  "Ensalada templada de alubias, tomate y caballa": ["Lava alubias y corta tomate.", "Templa las alubias un minuto en sarten.", "Mezcla con caballa y rucula."],
  "Curry suave de verduras, arroz y yogur": ["Saltea calabacin y zanahoria.", "Anade especias suaves y arroz cocido.", "Termina con yogur fuera del fuego."],
  "Frittata de patata, espinacas y queso fresco": ["Cocina patata en laminas finas.", "Anade espinacas y huevo batido.", "Cuaja a fuego bajo y termina con queso fresco."],
  "Poke mediterraneo de garbanzos, atun y naranja": ["Mezcla garbanzos, atun y naranja en dados.", "Anade rucula y aceite de oliva.", "Sirve frio con pimienta y lima si tienes."],
  "Sopa miso de tofu, setas y arroz": ["Hierve agua con setas laminadas.", "Anade tofu y arroz cocido.", "Disuelve miso fuera del fuego para no amargar."],
  "Piadina integral de pollo, col y salsa de yogur": ["Cocina el pollo en tiras.", "Mezcla col fina con yogur y sal.", "Rellena pan integral y tuesta vuelta y vuelta."],
  "Risotto rapido de calabaza, setas y ricotta": ["Sofrie setas y calabaza en dados.", "Anade arroz y caldo poco a poco.", "Termina con ricotta para dar cremosidad."],
  "Hamburguesa de alubias con ensalada crujiente": ["Machaca alubias con sal y especias.", "Forma hamburguesas y doralas.", "Sirve con pan, tomate y col."],
  "Orzo cremoso de tomate, atun y albahaca": ["Cuece la pasta y reserva agua.", "Reduce tomate rallado en sarten.", "Mezcla con atun, albahaca y un poco de agua de coccion."],
  "Pollo especiado con arroz, col y lima": ["Marina el pollo con especias y lima.", "Cocina a la plancha hasta dorar.", "Sirve con arroz y col aliñada."],
  "Garbanzos crujientes con boniato y yogur": ["Asa boniato y garbanzos con especias.", "Prepara una salsa de yogur.", "Sirve sobre espinacas frescas."],
  "Merluza al papillote con patata y calabacin": ["Corta patata y calabacin fino.", "Envuelve con merluza en papel de horno.", "Hornea o cocina tapado hasta que quede jugoso."],
  "Ensalada templada de pasta, ricotta y setas": ["Cuece pasta integral.", "Saltea setas hasta dorar.", "Mezcla con ricotta y rucula al final."],
  "Tostadas de sardina, tomate y queso fresco": ["Tuesta pan integral.", "Ralla tomate y extiende sobre el pan.", "Anade sardinas y queso fresco."],
  "Arroz meloso de lentejas, calabaza y especias": ["Sofrie cebolla y calabaza.", "Anade arroz, lentejas y caldo.", "Cocina hasta textura melosa."],
  "Wrap frio de tofu, naranja y rucula": ["Dora tofu o usalo frio si es ahumado.", "Corta naranja en gajos.", "Rellena tortillas con rucula y enrolla."]
};

const demoPrices = {
  "Pechuga de pollo": { Aldi: 3.72, Consum: 3.95, Bonpreu: 4.18, Lidl: 3.65 },
  Boniato: { Aldi: 1.82, Consum: 1.9, Bonpreu: 2.05, Lidl: 1.76 },
  Espinacas: { Aldi: 1.39, Consum: 1.55, Bonpreu: 1.69, Lidl: 1.35 },
  "Yogur natural": { Aldi: 0.89, Consum: 0.98, Bonpreu: 1.08, Lidl: 0.85 },
  "Lentejas cocidas": { Aldi: 0.98, Consum: 1.12, Bonpreu: 1.2, Lidl: 0.95 },
  Calabaza: { Aldi: 1.48, Consum: 1.52, Bonpreu: 1.74, Lidl: 1.42 },
  Huevos: { Aldi: 2.19, Consum: 2.32, Bonpreu: 2.48, Lidl: 2.15 },
  Cebolla: { Aldi: 0.9, Consum: 0.94, Bonpreu: 1.08, Lidl: 0.88 },
  Merluza: { Aldi: 5.1, Consum: 5.35, Bonpreu: 5.72, Lidl: 4.98 },
  "Tortillas de maiz": { Aldi: 1.75, Consum: 1.9, Bonpreu: 2.05, Lidl: 1.69 },
  Col: { Aldi: 1.08, Consum: 1.2, Bonpreu: 1.28, Lidl: 1.04 },
  Lima: { Aldi: 1.32, Consum: 1.42, Bonpreu: 1.55, Lidl: 1.26 },
  "Pasta integral": { Aldi: 1.08, Consum: 1.2, Bonpreu: 1.38, Lidl: 1.05 },
  Guisantes: { Aldi: 1.45, Consum: 1.58, Bonpreu: 1.72, Lidl: 1.39 },
  Ricotta: { Aldi: 1.85, Consum: 1.98, Bonpreu: 2.15, Lidl: 1.78 },
  Albahaca: { Aldi: 1.25, Consum: 1.38, Bonpreu: 1.5, Lidl: 1.2 },
  "Tofu firme": { Aldi: 2.05, Consum: 2.28, Bonpreu: 2.45, Lidl: 1.99 },
  Arroz: { Aldi: 1.18, Consum: 1.28, Bonpreu: 1.42, Lidl: 1.12 },
  Setas: { Aldi: 2.18, Consum: 2.42, Bonpreu: 2.65, Lidl: 2.1 },
  Naranja: { Aldi: 1.62, Consum: 1.74, Bonpreu: 1.92, Lidl: 1.58 },
  "Garbanzos cocidos": { Aldi: 0.98, Consum: 1.1, Bonpreu: 1.22, Lidl: 0.95 },
  Acelgas: { Aldi: 1.55, Consum: 1.7, Bonpreu: 1.88, Lidl: 1.49 },
  "Pan integral": { Aldi: 1.25, Consum: 1.38, Bonpreu: 1.55, Lidl: 1.19 },
  Zanahoria: { Aldi: 0.88, Consum: 0.98, Bonpreu: 1.08, Lidl: 0.84 },
  Sardinas: { Aldi: 1.68, Consum: 1.82, Bonpreu: 1.96, Lidl: 1.62 },
  Patata: { Aldi: 1.1, Consum: 1.22, Bonpreu: 1.34, Lidl: 1.08 },
  Semillas: { Aldi: 1.82, Consum: 1.98, Bonpreu: 2.18, Lidl: 1.76 },
  "Alubias cocidas": { Aldi: 1.02, Consum: 1.12, Bonpreu: 1.24, Lidl: 0.99 },
  Tomate: { Aldi: 1.72, Consum: 1.86, Bonpreu: 2.05, Lidl: 1.68 },
  Caballa: { Aldi: 1.85, Consum: 1.96, Bonpreu: 2.15, Lidl: 1.78 },
  Rucula: { Aldi: 1.08, Consum: 1.22, Bonpreu: 1.38, Lidl: 1.05 },
  Calabacin: { Aldi: 1.34, Consum: 1.48, Bonpreu: 1.66, Lidl: 1.28 },
  "Queso fresco": { Aldi: 1.55, Consum: 1.72, Bonpreu: 1.9, Lidl: 1.49 },
  Atun: { Aldi: 1.78, Consum: 1.92, Bonpreu: 2.12, Lidl: 1.72 }
};

const days = ["Lunes", "Martes", "Miercoles", "Jueves", "Viernes", "Sabado", "Domingo"];

const defaultMacroProfile = {
  sex: "female",
  age: 28,
  height: 170,
  weight: 68,
  activity: 1.375,
  goalOffset: 0,
  calories: 2100,
  protein: 120,
  carbs: 250,
  fat: 70
};

const sampleProducts = [
  { barcode: "8410000000011", name: "Yogur natural alto en proteina", kcal: 74, protein: 10, sugar: 4, satFat: 0.5, fiber: 0, price: 1.29 },
  { barcode: "8410000000028", name: "Crema de cacahuete 100%", kcal: 620, protein: 27, sugar: 5, satFat: 8, fiber: 7, price: 2.99 }
];

const fallbackOnlineMeals = [
  { name: "Salmon glaseado con naranja y arroz", category: "Pescado", area: "Fusion", image: "", prep: ["Dora el salmon.", "Reduce zumo de naranja.", "Sirve con arroz y verduras."] },
  { name: "Cuscus de pollo, zanahoria y yogur", category: "Pollo", area: "Mediterraneo", image: "", prep: ["Hidrata el cuscus.", "Saltea pollo y zanahoria.", "Termina con salsa de yogur."] },
  { name: "Noodles de tofu con setas y lima", category: "Vegetal", area: "Asiatico", image: "", prep: ["Cuece noodles.", "Dora tofu y setas.", "Aliña con lima y soja."] },
  { name: "Tortilla abierta de espinacas y ricotta", category: "Huevos", area: "Rapido", image: "", prep: ["Bate huevos.", "Anade espinacas.", "Termina con ricotta."] },
  { name: "Ensalada de lentejas, tomate y caballa", category: "Legumbre", area: "Verano", image: "", prep: ["Lava lentejas.", "Corta tomate.", "Mezcla con caballa y aliño."] },
  { name: "Crema fria de zanahoria con semillas", category: "Ligero", area: "Temporada", image: "", prep: ["Cuece zanahoria.", "Tritura con yogur.", "Sirve con semillas."] }
];

const state = {
  checked: readJson("checkedItems", {}),
  postcode: localStorage.getItem("postcode") || "",
  budget: localStorage.getItem("budget") || "60",
  menuOffset: Number(localStorage.getItem("menuOffset") || "0"),
  macros: readJson("macroProfile", defaultMacroProfile),
  products: readJson("products", sampleProducts),
  priceOverrides: readJson("priceOverrides", {}),
  nearbyStores: readJson("nearbyStores", [])
};

let cameraStream = null;
let scanTimer = null;
let onlineMeals = [];
let currentMenu = [];
let currentOnlineIdeas = [];
let currentMenuMeals = [];

const formatCurrency = value =>
  new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR" }).format(value || 0);

function readJson(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) || fallback;
  } catch {
    return fallback;
  }
}

function numberFromInput(id, fallback = 0) {
  const value = document.querySelector(id).value.replace(",", ".");
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}

function priceForStore(itemName, store) {
  const override = state.priceOverrides[itemName]?.[store];
  if (Number.isFinite(override)) return override;
  const direct = demoPrices[itemName]?.[store];
  if (Number.isFinite(direct)) return direct;
  if (store === "Bonarea" && demoPrices[itemName]) {
    const values = Object.values(demoPrices[itemName]).filter(Number.isFinite);
    if (values.length) {
      const average = values.reduce((sum, value) => sum + value, 0) / values.length;
      return Math.round(average * 0.97 * 100) / 100;
    }
  }
  return undefined;
}

function savePriceOverride(itemName, store, price) {
  if (!state.priceOverrides[itemName]) state.priceOverrides[itemName] = {};
  if (Number.isFinite(price)) {
    state.priceOverrides[itemName][store] = price;
  } else {
    delete state.priceOverrides[itemName][store];
  }
  localStorage.setItem("priceOverrides", JSON.stringify(state.priceOverrides));
  renderApp();
}

function currentSeason() {
  const month = new Date().getMonth() + 1;
  if ([12, 1, 2].includes(month)) return "invierno";
  if ([3, 4, 5].includes(month)) return "primavera";
  if ([6, 7, 8].includes(month)) return "verano";
  return "otono";
}

function recipeCost(recipe) {
  return recipe.ingredients.reduce((sum, [name]) => sum + bestPriceFor(name).price, 0);
}

function scoreRecipe(recipe) {
  const maxMinutes = Number(document.querySelector("#timeFilter").value);
  const goal = document.querySelector("#goalFilter").value;
  const season = currentSeason();
  const targetCalories = state.macros.calories || defaultMacroProfile.calories;
  const targetProtein = state.macros.protein || defaultMacroProfile.protein;
  const budget = Number(state.budget) || 60;
  const dailyBudget = budget / 7;
  let score = 50;

  if (recipe.minutes <= maxMinutes) score += 18;
  else score -= Math.min(18, (recipe.minutes - maxMinutes) * 1.2);
  if (recipe.season.includes(season)) score += 14;
  if (recipe.goal.includes(goal)) score += 16;
  if (goal === "protein") score += Math.min(14, recipe.macros.protein / 4);
  if (goal === "light") score += recipe.macros.kcal <= targetCalories * 0.32 ? 12 : -8;
  if (goal === "cheap") score += recipeCost(recipe) <= dailyBudget ? 14 : -10;
  if (goal === "balanced") {
    const kcalDistance = Math.abs(recipe.macros.kcal - targetCalories * 0.32);
    score += Math.max(-8, 12 - kcalDistance / 35);
  }
  score += Math.min(8, recipe.macros.protein / Math.max(1, targetProtein) * 18);
  score -= Math.max(0, recipeCost(recipe) - dailyBudget) * 1.2;

  return Math.max(0, Math.min(100, Math.round(score)));
}

function recipeDecision(recipe) {
  const parts = [];
  if (recipe.minutes <= Number(document.querySelector("#timeFilter").value)) parts.push("encaja con tu tiempo");
  if (recipe.season.includes(currentSeason())) parts.push("usa temporada");
  if (recipe.goal.includes(document.querySelector("#goalFilter").value)) parts.push("respeta tu objetivo");
  if (recipeCost(recipe) <= (Number(state.budget) || 60) / 7) parts.push("mantiene el presupuesto");
  return parts.length ? `Elegido porque ${parts.join(", ")}.` : "Incluido para aportar variedad al menu.";
}

function filteredRecipes() {
  const scored = recipes
    .map(recipe => ({
      ...recipe,
      score: scoreRecipe(recipe),
      prep: recipePrep[recipe.name] || ["Prepara los ingredientes.", "Cocina la base principal.", "Ajusta sal, sirve y guarda una racion si sobra."]
    }))
    .sort((a, b) => b.score - a.score || a.minutes - b.minutes);
  const top = scored.slice(0, 14);
  const rotated = rotate(top, state.menuOffset);
  return rotated.slice(0, 7).map((recipe, index) => ({
    ...recipe,
    day: days[index],
    reason: recipeDecision(recipe)
  }));
}

function rotate(list, offset) {
  if (!list.length) return list;
  const start = offset % list.length;
  return [...list.slice(start), ...list.slice(0, start)];
}

function aggregateIngredients(menu) {
  const items = new Map();
  menu.forEach(recipe => {
    recipe.ingredients.forEach(([name, amount, unit]) => {
      const current = items.get(name) || { name, amount: 0, unit, recipes: [] };
      current.amount += amount;
      current.recipes.push(recipe.day);
      items.set(name, current);
    });
  });
  return [...items.values()];
}

function bestPriceFor(itemName) {
  const entries = stores
    .map(store => [store, priceForStore(itemName, store)])
    .filter(([, price]) => Number.isFinite(price));
  if (!entries.length) return { store: "Pendiente", price: 0 };
  const [store, price] = entries.sort((a, b) => a[1] - b[1])[0];
  return { store, price };
}

function weeklyMacros(menu) {
  return menu.reduce((total, recipe) => ({
    kcal: total.kcal + recipe.macros.kcal,
    protein: total.protein + recipe.macros.protein,
    carbs: total.carbs + recipe.macros.carbs,
    fat: total.fat + recipe.macros.fat
  }), { kcal: 0, protein: 0, carbs: 0, fat: 0 });
}

function publishCareerQuestSnapshot(menu) {
  if (!menu.length) return;
  const dayIndex = (new Date().getDay() + 6) % 7;
  const today = menu[dayIndex] || menu[0];
  const quickAlternative = [...menu].sort((a, b) => a.minutes - b.minutes)[0];
  const shopping = aggregateIngredients(menu);
  const pending = shopping.filter(item => !state.checked[item.name]);
  const macros = weeklyMacros(menu);
  const weeklyCost = menu.reduce((sum, recipe) => sum + recipeCost(recipe), 0);
  const snapshot = {
    version: 1,
    updated_at: new Date().toISOString(),
    foodtruck_url: new URL("./", window.location.href).href,
    today: {
      day: today.day,
      name: today.name,
      minutes: today.minutes,
      cost: Number(recipeCost(today).toFixed(2)),
      macros: today.macros,
      reason: today.reason
    },
    quick_alternative: {
      day: quickAlternative.day,
      name: quickAlternative.name,
      minutes: quickAlternative.minutes,
      cost: Number(recipeCost(quickAlternative).toFixed(2))
    },
    weekly: {
      total_cost: Number(weeklyCost.toFixed(2)),
      budget: Number(state.budget) || 60,
      budget_delta: Number(((Number(state.budget) || 60) - weeklyCost).toFixed(2)),
      average_kcal: Math.round(macros.kcal / menu.length),
      average_protein: Math.round(macros.protein / menu.length)
    },
    shopping: {
      total: shopping.length,
      checked: shopping.length - pending.length,
      pending: pending.length,
      next_items: pending.slice(0, 5).map(item => ({
        name: item.name,
        amount: Number(item.amount.toFixed(2)),
        unit: item.unit,
        best_store: bestPriceFor(item.name).store
      }))
    },
    nearby_stores: state.nearbyStores.slice(0, 5)
  };
  localStorage.setItem("career-quest-foodtruck-v1", JSON.stringify(snapshot));
}

function calculateBmr(profile) {
  const base = 10 * profile.weight + 6.25 * profile.height - 5 * profile.age;
  return Math.round(profile.sex === "male" ? base + 5 : base - 161);
}

function calculateMacroProfile() {
  const profile = {
    sex: document.querySelector("#sexInput").value,
    age: numberFromInput("#ageInput", defaultMacroProfile.age),
    height: numberFromInput("#heightInput", defaultMacroProfile.height),
    weight: numberFromInput("#weightInput", defaultMacroProfile.weight),
    activity: numberFromInput("#activityInput", defaultMacroProfile.activity),
    goalOffset: numberFromInput("#macroGoalInput", 0)
  };
  const bmr = calculateBmr(profile);
  const calories = Math.round(bmr * profile.activity + profile.goalOffset);
  const protein = Math.round(profile.weight * 1.8);
  const fat = Math.round((calories * 0.28) / 9);
  const carbs = Math.round((calories - protein * 4 - fat * 9) / 4);
  return { ...profile, bmr, calories, protein, carbs: Math.max(0, carbs), fat };
}

function loadMacroForm() {
  const macro = state.macros;
  document.querySelector("#sexInput").value = macro.sex || "female";
  document.querySelector("#ageInput").value = macro.age || "";
  document.querySelector("#heightInput").value = macro.height || "";
  document.querySelector("#weightInput").value = macro.weight || "";
  document.querySelector("#activityInput").value = String(macro.activity || 1.375);
  document.querySelector("#macroGoalInput").value = String(macro.goalOffset || 0);
  document.querySelector("#proteinLimitInput").value = macro.protein || "";
  document.querySelector("#carbLimitInput").value = macro.carbs || "";
  document.querySelector("#fatLimitInput").value = macro.fat || "";
}

function saveMacroProfile() {
  const calculated = calculateMacroProfile();
  state.macros = {
    ...calculated,
    protein: numberFromInput("#proteinLimitInput", calculated.protein),
    carbs: numberFromInput("#carbLimitInput", calculated.carbs),
    fat: numberFromInput("#fatLimitInput", calculated.fat)
  };
  localStorage.setItem("macroProfile", JSON.stringify(state.macros));
  loadMacroForm();
  renderApp();
}

function macroBar(label, used, target, unit) {
  const percent = target ? Math.round((used / target) * 100) : 0;
  const stateClass = percent > 110 ? "bad" : percent > 95 ? "warn" : "";
  return `
    <div class="bar-row">
      <header><span>${label}</span><span>${Math.round(used)} / ${Math.round(target)} ${unit}</span></header>
      <div class="bar-track"><div class="bar-fill ${stateClass}" style="--value:${Math.min(percent, 120)}%"></div></div>
    </div>
  `;
}

function productScore(product) {
  let score = 72;
  score += Math.min(18, (product.protein || 0) * 1.4);
  score += Math.min(10, (product.fiber || 0) * 2);
  score -= Math.max(0, ((product.kcal || 0) - 220) / 12);
  score -= (product.sugar || 0) * 1.6;
  score -= (product.satFat || 0) * 3;
  score -= Math.max(0, ((product.price || 0) - 2) * 3);
  return Math.max(0, Math.min(100, Math.round(score)));
}

function scoreLetter(score) {
  if (score >= 85) return "A";
  if (score >= 70) return "B";
  if (score >= 55) return "C";
  if (score >= 40) return "D";
  return "E";
}

const mealSlots = [
  { label: "Desayuno", icon: "sun" },
  { label: "Almuerzo", icon: "fork" },
  { label: "Cena", icon: "moon" }
];

const recipeImages = [
  "https://images.unsplash.com/photo-1511690743698-d9d85f2fbf38?auto=format&fit=crop&w=900&q=78",
  "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=78",
  "https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=900&q=78",
  "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=900&q=78",
  "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=78",
  "https://images.unsplash.com/photo-1543352634-a1c51d9f1fa7?auto=format&fit=crop&w=900&q=78"
];

function storeLogo(store) {
  const safe = (store || "Pendiente").toLowerCase().replace(/\s+/g, "");
  return `<span class="store-logo store-${safe}" aria-label="${store}">${store}</span>`;
}

function mealIcon(type) {
  if (type === "sun") return `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3.5"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M18.4 5.6 17 7M7 17l-1.4 1.4"/></svg>`;
  if (type === "moon") return `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18.4 15.7A7.6 7.6 0 0 1 8.3 5.6 7.7 7.7 0 1 0 18.4 15.7z"/></svg>`;
  return `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 3v8M5 3v8M11 3v8M5 11h6M8 11v10M16 3v18M16 3c2.2 1.4 3.5 3.8 3.5 6.5S18.2 14.6 16 16"/></svg>`;
}

function recipeImage(recipe) {
  const index = Math.abs([...recipe.name].reduce((sum, char) => sum + char.charCodeAt(0), 0)) % recipeImages.length;
  return recipeImages[index];
}

function recipeDate(index) {
  return `${14 + index} jul`;
}

function displayRecipe(recipe) {
  return {
    ...recipe,
    score: recipe.score ?? scoreRecipe(recipe),
    prep: recipe.prep ?? recipePrep[recipe.name] ?? ["Prepara los ingredientes.", "Cocina la base principal.", "Sirve y ajusta el punto final."],
    reason: recipe.reason ?? recipeDecision(recipe)
  };
}

function renderMenu(menu) {
  currentMenu = menu;
  document.querySelector("#menuOverview").innerHTML = menu.map(recipe => `
    <article class="day-chip">
      <span>${recipe.day}</span>
      <strong>${recipe.name}</strong>
    </article>
  `).join("");

  document.querySelector("#weekMenu").innerHTML = menu.map(recipe => `
    <article class="dish-card">
      <div class="dish-date">
        <div class="dish-day">${recipe.day}</div>
        <strong>${recipe.minutes}</strong>
        <span>min</span>
      </div>
      <div class="dish-main">
        <div class="dish-header">
          <div>
            <h3>${recipe.name}</h3>
            <p class="muted">${recipe.reason}</p>
          </div>
          <span class="dish-score">${recipe.score}/100</span>
        </div>
        <div class="pill-row">
          ${recipe.ingredients.map(([name]) => `<span class="pill">${name}</span>`).join("")}
        </div>
        <ol class="prep-list">
          ${recipe.prep.slice(0, 3).map(step => `<li>${step}</li>`).join("")}
        </ol>
        <div class="macro-grid">
          <div class="macro"><strong>${recipe.macros.kcal}</strong><span>kcal</span></div>
          <div class="macro"><strong>${recipe.macros.protein}g</strong><span>prot</span></div>
          <div class="macro"><strong>${recipe.macros.carbs}g</strong><span>carb</span></div>
          <div class="macro"><strong>${recipe.macros.fat}g</strong><span>grasa</span></div>
        </div>
        <button class="prep-toggle" type="button" data-recipe-index="${menu.indexOf(recipe)}">Ver preparación →</button>
      </div>
    </article>
  `).join("");
}

function expandPrepSteps(recipe) {
  const base = recipe.prep?.length ? [...recipe.prep] : [
    "Prepara todos los ingredientes y deja las cantidades medidas.",
    "Cocina la base principal del plato.",
    "Ajusta sal, textura y sirve al momento."
  ];
  const additions = [
    "Prepara una guarnicion simple con los ingredientes restantes.",
    "Comprueba el punto de coccion antes de emplatar.",
    "Sirve el plato y guarda una racion si quieres adelantar la semana."
  ];
  return [...base, ...additions].slice(0, 6);
}

function renderRecipeDetail(recipe) {
  const cost = recipeCost(recipe);
  const store = recipe.ingredients.map(([name]) => bestPriceFor(name).store)
    .sort((a, b) => a.localeCompare(b))[0] || "Bonpreu";
  const steps = expandPrepSteps(recipe);
  document.querySelector("#recipeDetailContent").innerHTML = `
    <header class="detail-header">
      <h1 class="detail-title">${recipe.name}</h1>
      <div class="detail-meta">
        <span>${recipe.minutes} min</span>
        <span>·</span>
        <strong>${formatCurrency(cost)}</strong>
        <span>·</span>
        <span class="store-badge">${store}</span>
        <span class="detail-score">${recipe.score}</span>
      </div>
    </header>

    <section class="detail-macros">
      <h2>Macros por ración</h2>
      <div class="detail-macro-grid">
        <div class="detail-macro"><strong>${recipe.macros.kcal}</strong><span>kcal</span></div>
        <div class="detail-macro"><strong>${recipe.macros.protein}g</strong><span>proteína</span></div>
        <div class="detail-macro"><strong>${recipe.macros.carbs}g</strong><span>carbos</span></div>
        <div class="detail-macro"><strong>${recipe.macros.fat}g</strong><span>grasa</span></div>
      </div>
    </section>

    <section class="detail-section">
      <h2>Ingredientes</h2>
      <ul class="ingredient-list">
        ${recipe.ingredients.map(([name, amount, unit]) => `<li>${amount}${unit === "ud" || unit === "latas" || unit === "manojo" ? ` ${unit}` : unit} ${name.toLowerCase()}</li>`).join("")}
      </ul>
    </section>

    <section class="detail-section">
      <h2>Preparación</h2>
      <ol class="step-list">
        ${steps.map((step, index) => `<li><span>${index + 1}</span><p>${step}</p></li>`).join("")}
      </ol>
    </section>
  `;
}

function renderOnlineMeals(meals) {
  const panel = document.querySelector("#onlineMealsPanel");
  const list = document.querySelector("#onlineMealsList");
  panel.hidden = false;
  list.innerHTML = meals.map(meal => `
    <article class="dish-card online-idea-card">
      <div class="dish-date">
        <div class="dish-day">${meal.minutes} min</div>
        <strong>${meal.score}</strong>
        <span>score</span>
      </div>
      <div class="dish-main">
        <div class="dish-header">
          <div>
            <h3>${meal.name}</h3>
            <p class="muted">${meal.reason}</p>
          </div>
          <span class="dish-score">${meal.score}/100</span>
        </div>
        <div class="pill-row">
          ${meal.ingredients.map(([name]) => `<span class="pill">${name}</span>`).join("")}
        </div>
        <div class="macro-grid">
          <div class="macro"><strong>${meal.macros.kcal}</strong><span>kcal</span></div>
          <div class="macro"><strong>${meal.macros.protein}g</strong><span>prot</span></div>
          <div class="macro"><strong>${meal.macros.carbs}g</strong><span>carb</span></div>
          <div class="macro"><strong>${meal.macros.fat}g</strong><span>grasa</span></div>
        </div>
        <button class="prep-toggle online-prep-toggle" type="button" data-online-index="${meals.indexOf(meal)}">Ver preparación →</button>
      </div>
    </article>
  `).join("");
}

function summarizeInstructions(text = "") {
  return text
    .replace(/\r/g, "")
    .split(/\n|\. /)
    .map(step => step.trim().replace(/\.$/, ""))
    .filter(step => step.length > 18)
    .slice(0, 3);
}

async function loadOnlineMeals() {
  const status = document.querySelector("#onlineMealsStatus");
  status.textContent = "Seleccionando ideas compatibles...";
  const selectedNames = new Set(currentMenu.map(recipe => recipe.name));
  currentOnlineIdeas = recipes
    .filter(recipe => !selectedNames.has(recipe.name))
    .map(recipe => ({
      ...recipe,
      score: scoreRecipe(recipe),
      prep: recipePrep[recipe.name] || ["Prepara ingredientes.", "Cocina la base.", "Sirve y ajusta sal."],
      reason: recipeDecision(recipe)
    }))
    .sort((a, b) => b.score - a.score || a.minutes - b.minutes)
    .slice(0, 5);
  renderOnlineMeals(currentOnlineIdeas);
  status.textContent = "Ideas filtradas por tus macros, tiempo y presupuesto.";
}

function renderShopping(menu) {
  const items = aggregateIngredients(menu);
  const groups = {
    "Pescado y carne": ["Pechuga de pollo", "Merluza", "Sardinas", "Caballa", "Atun"],
    "Verduras y hortalizas": ["Boniato", "Espinacas", "Calabaza", "Cebolla", "Col", "Lima", "Setas", "Naranja", "Acelgas", "Zanahoria", "Tomate", "Rucula", "Calabacin"],
    "Legumbres y cereales": ["Lentejas cocidas", "Tortillas de maiz", "Pasta integral", "Guisantes", "Arroz", "Garbanzos cocidos", "Pan integral", "Alubias cocidas"],
    "Otros": ["Yogur natural", "Huevos", "Ricotta", "Albahaca", "Tofu firme", "Patata", "Semillas", "Queso fresco"]
  };
  const rendered = Object.entries(groups).map(([groupName, names]) => {
    const groupItems = items.filter(item => names.includes(item.name));
    if (!groupItems.length) return "";
    return `
      <h2 class="shopping-group-title">${groupName}</h2>
      <div class="shopping-group">
        ${groupItems.map(item => {
          const checked = state.checked[item.name] ? "checked" : "";
          const best = bestPriceFor(item.name);
          return `
            <label class="shopping-item">
              <input type="checkbox" data-item="${item.name}" ${checked}>
              <span>
                <strong>${item.name}</strong>
                <span class="shopping-meta">${item.amount} ${item.unit}</span>
              </span>
              <span class="store-badge">${best.store}</span>
              <strong>${formatCurrency(best.price)}</strong>
            </label>
          `;
        }).join("")}
      </div>
    `;
  }).join("");
  const checkedCount = items.filter(item => state.checked[item.name]).length;
  const total = items.reduce((sum, item) => sum + bestPriceFor(item.name).price, 0);
  document.querySelector("#shoppingList").innerHTML = `
    <section class="panel">
      <div class="section-head">
        <span>${checkedCount} de ${items.length} productos</span>
        <strong>Total estimado ${formatCurrency(total)}</strong>
      </div>
      <div class="mini-progress"><span style="width:${items.length ? checkedCount / items.length * 100 : 0}%"></span></div>
    </section>
    ${rendered}
  `;
}

function renderPrices(menu) {
  const items = aggregateIngredients(menu);
  document.querySelector("#priceTable").innerHTML = items.map(item => {
    const best = bestPriceFor(item.name);
    const prices = stores.map(store => {
      const price = priceForStore(item.name, store);
      const value = Number.isFinite(price) ? price.toFixed(2) : "";
      return `
        <label class="store-price ${store === best.store ? "best" : ""}">
          <span>${store}</span>
          <input class="price-input" data-item="${item.name}" data-store="${store}" inputmode="decimal" value="${value}" placeholder="-">
        </label>
      `;
    }).join("");
    return `
      <div class="price-row">
        <div>
          <strong>${item.name}</strong>
          <div class="store-prices">${prices}</div>
        </div>
        <span class="store-badge">${best.store}</span>
      </div>
    `;
  }).join("");
}

function renderNearbyStores() {
  const detected = state.nearbyStores.length ? state.nearbyStores : stores.map((name, index) => ({
    name,
    distance: null,
    source: index === 4 ? "Anadido manualmente" : "Base local"
  }));

  const chips = document.querySelector("#nearbyStoreChips");
  if (chips) {
    chips.innerHTML = detected.slice(0, 8)
      .map(store => `<span>${store.name}</span>`)
      .join("");
  }

  const list = document.querySelector("#nearbyStoresList");
  if (!list) return;
  list.innerHTML = detected.slice(0, 10).map(store => `
    <div class="nearby-store">
      <div>
        <strong>${store.name}</strong>
        <span>${store.distance ? `${store.distance} m` : store.source || "Pendiente de ubicacion"}</span>
      </div>
      <span class="store-badge">${store.matched ? "Detectado" : "Local"}</span>
    </div>
  `).join("");
}

function renderDashboard(menu) {
  const items = aggregateIngredients(menu);
  const total = items.reduce((sum, item) => sum + bestPriceFor(item.name).price, 0);
  const budget = Number(state.budget) || 0;
  const remaining = budget - total;
  const storeCounts = items.reduce((counts, item) => {
    const store = bestPriceFor(item.name).store;
    counts[store] = (counts[store] || 0) + 1;
    return counts;
  }, {});
  const mainStore = Object.entries(storeCounts).sort((a, b) => b[1] - a[1])[0]?.[0] || "Pendiente";
  const macros = weeklyMacros(menu);
  const daily = {
    kcal: macros.kcal / 7,
    protein: macros.protein / 7,
    carbs: macros.carbs / 7,
    fat: macros.fat / 7
  };
  const avgScore = Math.round(menu.reduce((sum, recipe) => sum + recipe.score, 0) / menu.length);
  const macroText = `${Math.round(daily.kcal)} kcal · ${Math.round(daily.protein)}P · ${Math.round(daily.carbs)}C · ${Math.round(daily.fat)}G`;
  const firstCost = recipeCost(menu[0]);
  const firstStore = menu[0].ingredients.map(([name]) => bestPriceFor(name).store)
    .sort((a, b) => a.localeCompare(b))[0] || "Consum";

  document.querySelector("#summaryCards").innerHTML = `
    <div class="summary-tile"><span>Coste estimado semana</span><strong>${formatCurrency(total)}</strong></div>
    <div class="summary-tile"><span>Tienda sugerida</span><strong>${mainStore}</strong></div>
    <div class="summary-tile"><span>Margen estimado</span><strong>${formatCurrency(remaining)}</strong></div>
  `;

  document.querySelector("#macroBars").innerHTML = [
    macroBar("Calorias", daily.kcal, state.macros.calories || 1, "kcal"),
    macroBar("Proteina", daily.protein, state.macros.protein || 1, "g"),
    macroBar("Carbohidratos", daily.carbs, state.macros.carbs || 1, "g"),
    macroBar("Grasa", daily.fat, state.macros.fat || 1, "g")
  ].join("");

  document.querySelector("#weeklyTotal").textContent = formatCurrency(total);
  document.querySelector("#bestStore").textContent = `Mejor cesta por unidades: ${mainStore}`;
  document.querySelector("#targetCalories").textContent = `${Math.round(daily.kcal)}`;
  document.querySelector("#macroStatus").textContent = `${Math.round(daily.protein)}g prot · ${Math.round(daily.carbs)}g carbs · ${Math.round(daily.fat)}g grasa`;
  document.querySelector("#todayDish").textContent = menu[0].name;
  document.querySelector("#todayReason").textContent = `"${menu[0].reason}"`;
  document.querySelector("#seasonText").textContent = `Temporada: ${currentSeason()}`;
  document.querySelector("#nearbyCount").textContent = state.nearbyStores.length || stores.length;
  document.querySelector("#avgScore").innerHTML = `${avgScore}<small>/100</small>`;
  document.querySelector("#avgScoreBar").style.width = `${avgScore}%`;
  document.querySelector("#macroScoreBar").style.width = `${Math.min(100, Math.round((daily.protein / (state.macros.protein || 120)) * 100))}%`;
  document.querySelector("#heroCost").textContent = `$ ${firstCost.toFixed(2)}€`;
  document.querySelector("#heroMacros").textContent = macroText;
  document.querySelector("#heroStore").innerHTML = storeLogo(firstStore);
  document.querySelector("#weekDots").innerHTML = days.map((day, index) => `
    <div class="week-dot ${index < 4 ? "done" : ""}">
      <span>${day[0]}</span>
      <strong>${index < 4 ? "✓" : index + 1}</strong>
    </div>
  `).join("");
  renderNearbyStores();
}

function renderMacroResult() {
  const calculated = calculateMacroProfile();
  document.querySelector("#macroResult").innerHTML = `
    <div class="macro-rings">
      <div class="macro-ring" style="--ring:82%;--ring-color:#7e57c2">
        <strong>${calculated.calories}</strong>
        <span>kcal</span>
      </div>
      <div class="macro-ring" style="--ring:74%;--ring-color:#48b47b">
        <strong>${calculated.protein}g</strong>
        <span>proteina</span>
      </div>
      <div class="macro-ring" style="--ring:68%;--ring-color:#f2a65a">
        <strong>${calculated.carbs}g</strong>
        <span>carbos</span>
      </div>
      <div class="macro-ring" style="--ring:58%;--ring-color:#f06f8d">
        <strong>${calculated.fat}g</strong>
        <span>grasa</span>
      </div>
    </div>
    <p class="muted">TMB estimada: ${calculated.bmr} kcal. Objetivos calculados con actividad y objetivo seleccionados.</p>
  `;
}

function renderProducts() {
  const preview = getProductFromForm();
  const score = productScore(preview);
  const letter = scoreLetter(score);
  document.querySelector("#productScorePreview").innerHTML = `
    <span class="score-badge score-${letter.toLowerCase()}">Score ${letter} | ${score}/100</span>
    <p class="muted">El score premia proteina y fibra, y penaliza exceso de calorias, azucar, grasa saturada y precio alto.</p>
  `;
  document.querySelector("#productList").innerHTML = state.products.map(product => {
    const itemScore = productScore(product);
    const itemLetter = scoreLetter(itemScore);
    return `
      <div class="product-item">
        <div>
          <strong>${product.name}</strong>
          <div class="product-meta">${product.barcode} | ${product.kcal || 0} kcal | ${product.protein || 0} g proteina | ${formatCurrency(product.price)}</div>
        </div>
        <span class="score-badge score-${itemLetter.toLowerCase()}">${itemLetter} ${itemScore}</span>
      </div>
    `;
  }).join("");
}

function getProductFromForm() {
  return {
    barcode: document.querySelector("#barcodeInput").value.trim(),
    name: document.querySelector("#productNameInput").value.trim() || "Producto sin nombre",
    kcal: numberFromInput("#productKcalInput"),
    protein: numberFromInput("#productProteinInput"),
    sugar: numberFromInput("#productSugarInput"),
    satFat: numberFromInput("#productSatFatInput"),
    fiber: numberFromInput("#productFiberInput"),
    price: numberFromInput("#productPriceInput")
  };
}

function saveProduct(event) {
  event.preventDefault();
  const product = getProductFromForm();
  const existingIndex = state.products.findIndex(item => item.barcode === product.barcode);
  if (existingIndex >= 0) {
    state.products[existingIndex] = product;
  } else {
    state.products.unshift(product);
  }
  localStorage.setItem("products", JSON.stringify(state.products));
  document.querySelector("#productForm").reset();
  renderProducts();
}

async function toggleCameraScan() {
  const cameraBox = document.querySelector("#barcodeCamera");
  const video = document.querySelector("#barcodeVideo");
  if (cameraStream) {
    cameraStream.getTracks().forEach(track => track.stop());
    cameraStream = null;
    clearInterval(scanTimer);
    cameraBox.hidden = true;
    return;
  }
  if (!navigator.mediaDevices?.getUserMedia) {
    alert("La camara no esta disponible en este navegador. Puedes introducir el codigo manualmente.");
    return;
  }
  try {
    cameraStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } });
    video.srcObject = cameraStream;
    await video.play();
    cameraBox.hidden = false;
    if ("BarcodeDetector" in window) {
      const detector = new BarcodeDetector({ formats: ["ean_13", "ean_8", "upc_a", "upc_e"] });
      scanTimer = setInterval(async () => {
        const codes = await detector.detect(video).catch(() => []);
        if (codes[0]?.rawValue) {
          document.querySelector("#barcodeInput").value = codes[0].rawValue;
          renderProducts();
          toggleCameraScan();
        }
      }, 900);
    }
  } catch {
    alert("No he podido abrir la camara. Revisa permisos o introduce el codigo manualmente.");
  }
}

function renderMenu(menu) {
  currentMenu = menu;
  currentMenuMeals = [];
  document.querySelector("#menuOverview").innerHTML = `${menu.length * 3} platos`;

  document.querySelector("#weekMenu").innerHTML = menu.map((recipe, index) => {
    const breakfast = displayRecipe(recipes[(index + 7 + state.menuOffset) % recipes.length]);
    const dinner = displayRecipe(recipes[(index + 14 + state.menuOffset) % recipes.length]);
    const meals = [breakfast, displayRecipe(recipe), dinner];
    const dayCalories = meals.reduce((sum, meal) => sum + meal.macros.kcal, 0);
    const dayCost = meals.reduce((sum, meal) => sum + recipeCost(meal), 0);
    const dayRows = meals.map((meal, mealIndex) => {
      const slot = mealSlots[mealIndex];
      const best = bestPriceFor(meal.ingredients[0]?.[0]);
      const sourceIndex = currentMenuMeals.push(meal) - 1;
      return `
        <button class="meal-row" type="button" data-meal-index="${sourceIndex}">
          <span class="meal-icon meal-${slot.icon}">${mealIcon(slot.icon)}</span>
          <span class="meal-copy">
            <small>${slot.label}</small>
            <strong>${meal.name}</strong>
            <span>${meal.minutes} min · <b>${meal.score}</b> · ${meal.macros.kcal} kcal · ${meal.macros.protein}g prot</span>
          </span>
          <span class="meal-side">
            <strong>${formatCurrency(recipeCost(meal))}</strong>
            ${storeLogo(best.store)}
          </span>
        </button>
      `;
    }).join("");
    return `
      <article class="day-menu-card">
        <header>
          <div><strong>${recipe.day}</strong><span>${recipeDate(index)}</span></div>
          <div><span>${dayCalories} kcal</span><strong>${formatCurrency(dayCost)}</strong></div>
        </header>
        ${dayRows}
      </article>
    `;
  }).join("");
}

function renderRecipeDetail(recipe) {
  const cost = recipeCost(recipe);
  const store = recipe.ingredients.map(([name]) => bestPriceFor(name).store)
    .sort((a, b) => a.localeCompare(b))[0] || "Bonpreu";
  const steps = expandPrepSteps(recipe);
  document.querySelector("#recipeDetailContent").innerHTML = `
    <header class="detail-photo" style="background-image:linear-gradient(180deg,rgba(8,3,38,0.04),rgba(8,3,38,0.72)),url('${recipeImage(recipe)}')">
      <div>
        <span class="meal-tag">${mealIcon("sun")} Plato</span>
        <h1 class="detail-title">${recipe.name}</h1>
      </div>
    </header>

    <div class="detail-meta-card">
      <span>${mealIcon("moon")} ${recipe.minutes} min</span>
      <span class="detail-score">${recipe.score}</span>
      <strong>${formatCurrency(cost)}</strong>
      ${storeLogo(store)}
    </div>

    <section class="detail-macros">
      <h2>Macros por ración</h2>
      <div class="detail-macro-grid">
        <div class="detail-macro"><strong>${recipe.macros.kcal}</strong><span>kcal</span></div>
        <div class="detail-macro"><strong>${recipe.macros.protein}g</strong><span>proteína</span></div>
        <div class="detail-macro"><strong>${recipe.macros.carbs}g</strong><span>carbos</span></div>
        <div class="detail-macro"><strong>${recipe.macros.fat}g</strong><span>grasa</span></div>
      </div>
    </section>

    <section class="detail-section">
      <h2>Ingredientes</h2>
      <ul class="ingredient-list">
        ${recipe.ingredients.map(([name, amount, unit]) => `<li>${amount}${unit === "ud" || unit === "latas" || unit === "manojo" ? ` ${unit}` : unit} ${name.toLowerCase()}</li>`).join("")}
      </ul>
    </section>

    <section class="detail-section">
      <h2>Preparación</h2>
      <ol class="step-list">
        ${steps.map((step, index) => `<li><span>${index + 1}</span><p>${step}</p></li>`).join("")}
      </ol>
    </section>
  `;
}

function renderOnlineMeals(meals) {
  const panel = document.querySelector("#onlineMealsPanel");
  const list = document.querySelector("#onlineMealsList");
  panel.hidden = false;
  list.innerHTML = meals.map((meal, index) => {
    const best = bestPriceFor(meal.ingredients[0]?.[0]);
    return `
      <article class="online-meal-card">
        <img src="${recipeImage(meal)}" alt="">
        <div>
          <span class="meal-tag">${meal.minutes} min · ${meal.score}/100</span>
          <h3>${meal.name}</h3>
          <p class="muted">${meal.reason}</p>
          <div class="online-meta">
            <strong>${meal.macros.kcal} kcal</strong>
            <span>${meal.macros.protein}g prot</span>
            ${storeLogo(best.store)}
          </div>
          <button class="prep-toggle online-prep-toggle" type="button" data-online-index="${index}">Ver preparación →</button>
        </div>
      </article>
    `;
  }).join("");
}

function renderShopping(menu) {
  const items = aggregateIngredients(menu);
  const groups = {
    "Pescado y carne": ["Pechuga de pollo", "Merluza", "Sardinas", "Caballa", "Atun"],
    "Verduras y hortalizas": ["Boniato", "Espinacas", "Calabaza", "Cebolla", "Col", "Lima", "Setas", "Naranja", "Acelgas", "Zanahoria", "Tomate", "Rucula", "Calabacin"],
    "Legumbres y cereales": ["Lentejas cocidas", "Tortillas de maiz", "Pasta integral", "Guisantes", "Arroz", "Garbanzos cocidos", "Pan integral", "Alubias cocidas"],
    "Otros": ["Yogur natural", "Huevos", "Ricotta", "Albahaca", "Tofu firme", "Patata", "Semillas", "Queso fresco"]
  };
  const rendered = Object.entries(groups).map(([groupName, names]) => {
    const groupItems = items.filter(item => names.includes(item.name));
    if (!groupItems.length) return "";
    return `
      <h2 class="shopping-group-title">${groupName}</h2>
      <div class="shopping-group">
        ${groupItems.map(item => {
          const checked = state.checked[item.name] ? "checked" : "";
          const best = bestPriceFor(item.name);
          return `
            <label class="shopping-item">
              <input type="checkbox" data-item="${item.name}" ${checked}>
              <span>
                <strong>${item.name}</strong>
                <span class="shopping-meta">${item.amount} ${item.unit}</span>
              </span>
              ${storeLogo(best.store)}
              <strong>${formatCurrency(best.price)}</strong>
            </label>
          `;
        }).join("")}
      </div>
    `;
  }).join("");
  const checkedCount = items.filter(item => state.checked[item.name]).length;
  const total = items.reduce((sum, item) => sum + bestPriceFor(item.name).price, 0);
  document.querySelector("#shoppingList").innerHTML = `
    <section class="panel">
      <div class="section-head">
        <span>${checkedCount} de ${items.length} productos</span>
        <strong>Total estimado ${formatCurrency(total)}</strong>
      </div>
      <div class="mini-progress"><span style="width:${items.length ? checkedCount / items.length * 100 : 0}%"></span></div>
    </section>
    ${rendered}
  `;
}

function renderPrices(menu) {
  const items = aggregateIngredients(menu);
  document.querySelector("#priceTable").innerHTML = items.map(item => {
    const best = bestPriceFor(item.name);
    const prices = stores.map(store => {
      const price = priceForStore(item.name, store);
      const value = Number.isFinite(price) ? price.toFixed(2) : "";
      return `
        <label class="store-price ${store === best.store ? "best" : ""}">
          ${storeLogo(store)}
          <input class="price-input" data-item="${item.name}" data-store="${store}" inputmode="decimal" value="${value}" placeholder="-">
        </label>
      `;
    }).join("");
    return `
      <div class="price-row">
        <div>
          <strong>${item.name}</strong>
          <div class="store-prices">${prices}</div>
        </div>
        ${storeLogo(best.store)}
      </div>
    `;
  }).join("");
}

recipeImages.push(
  "https://images.unsplash.com/photo-1482049016688-2d3e1b311543?auto=format&fit=crop&w=900&q=78",
  "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=900&q=78",
  "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=900&q=78",
  "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=900&q=78"
);

function macroSymbol(type) {
  const icons = {
    kcal: `<svg viewBox="0 0 28 28"><path d="M14.8 3.2c1.2 4.4-1.8 6-1.8 9 0 1.1.7 2 1.9 2 2 0 3-2.1 2.4-5.4 3.1 2.5 4.8 5.8 4.8 9.2 0 4.5-3.3 7.6-8.1 7.6S5.9 22.5 5.9 18c0-3.2 1.5-5.6 4-7.9.7 3.5 2.5 5.3 5.1 5.1-2.3-4.5 1.3-6.8-.2-12Z"/></svg>`,
    protein: `<svg viewBox="0 0 28 28"><path d="M15.8 2.8 6 15.4h6.5l-1.4 9.8L22.4 11h-7.3l.7-8.2Z"/></svg>`,
    carbs: `<svg viewBox="0 0 28 28"><path d="M24.2 4.8c-8.8-.9-14.6 2.5-16.5 7.7-2.1 5.8 2.2 9.2 7.3 8.3 3.9-.7 7.3-4.3 9.2-16Z"/><path d="M7.1 22.2c4.5-5.6 8.4-8 14-9.5"/></svg>`,
    fat: `<svg viewBox="0 0 28 28"><path d="M14 3.2c3.8 5.3 7 9.5 7 14a7 7 0 0 1-14 0c0-4.5 3.2-8.7 7-14Z"/></svg>`
  };
  return `<span class="macro-symbol macro-${type}" aria-hidden="true">${icons[type] || icons.kcal}</span>`;
}

function macroToken(type, value, unit) {
  return `<span class="macro-token">${macroSymbol(type)}<strong>${value}</strong><small>${unit}</small></span>`;
}

function recipeDifficulty(recipe) {
  if (recipe.minutes <= 15) return "Easy";
  if (recipe.minutes <= 35) return "Medium";
  return "Avanzado";
}

function appIcon(name) {
  const icons = {
    home: `<svg viewBox="0 0 28 28"><path d="M4.2 12.9 14 4.9l9.8 8v10.2c0 .7-.5 1.2-1.2 1.2h-5.2v-7.1h-6.8v7.1H5.4c-.7 0-1.2-.5-1.2-1.2V12.9Z"/><path d="M10.6 24.3v-7.1h6.8v7.1"/></svg>`,
    clipboard: `<svg viewBox="0 0 28 28"><path d="M10.4 4.5h7.2l1 2.5h2.5c1 0 1.8.8 1.8 1.8v14c0 1-.8 1.8-1.8 1.8H6.9c-1 0-1.8-.8-1.8-1.8v-14c0-1 .8-1.8 1.8-1.8h2.5l1-2.5Z"/><path d="M10.2 7h7.6M9.2 13h9.6M9.2 17.2h9.6"/></svg>`,
    users: `<svg viewBox="0 0 28 28"><path d="M10 13.2a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM18.4 12.7a3.5 3.5 0 1 0 0-7.1"/><path d="M3.4 24c.7-4.4 3-6.7 6.6-6.7 3.7 0 6 2.3 6.7 6.7M16.6 18.2c3.6.2 6.2 2.1 7 5.8"/></svg>`,
    book: `<svg viewBox="0 0 28 28"><path d="M5.2 6.6c1-1.1 2.3-1.6 4-1.6h13.5v17.2H9.8c-2.1 0-3.7.7-4.6 2.1V6.6Z"/><path d="M5.2 6.6c1-1.1 2.3-1.6 4-1.6h13.5v17.2H9.8c-2.1 0-3.7.7-4.6 2.1"/></svg>`,
    gear: `<svg viewBox="0 0 28 28"><path d="M14 10a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z"/><path d="m5.4 18 1.8 1.1.6 1.3-.5 2 2.5 1.4 1.5-1.4 1.4.2 1.3 1.5 2.7-1.3-.5-2 .7-1.3 1.7-1v-3l-1.7-1-.7-1.3.5-2-2.7-1.3-1.3 1.5-1.4.2-1.5-1.4-2.5 1.4.5 2-.6 1.3-1.8 1.1v3Z"/></svg>`,
    camera: `<svg viewBox="0 0 24 24"><path d="M7.5 7.5 9 5.5h6l1.5 2H20a1.5 1.5 0 0 1 1.5 1.5v9A1.5 1.5 0 0 1 20 19.5H4A1.5 1.5 0 0 1 2.5 18V9A1.5 1.5 0 0 1 4 7.5h3.5Z"/><path d="M12 10a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z"/></svg>`,
    mic: `<svg viewBox="0 0 24 24"><path d="M12 3.5a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0v-5a3 3 0 0 1 3-3Z"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3M8 21h8"/></svg>`,
    search: `<svg viewBox="0 0 24 24"><path d="M10.8 18.1a7.3 7.3 0 1 1 0-14.6 7.3 7.3 0 0 1 0 14.6ZM16.2 16.2l4.3 4.3"/></svg>`,
    star: `<svg viewBox="0 0 24 24"><path d="m12 3.4 2.5 5.1 5.6.8-4 4 1 5.6-5.1-2.7-5.1 2.7 1-5.6-4-4 5.6-.8L12 3.4Z"/></svg>`,
    walk: `<svg viewBox="0 0 24 24"><path d="M13 5.4a1.8 1.8 0 1 0 0-3.6 1.8 1.8 0 0 0 0 3.6ZM10.5 8.2 8.6 12l3 2-2 6M14.2 8.8l2.4 3.7 2.4.5M12 14.2l3.7 5.8"/></svg>`,
    run: `<svg viewBox="0 0 24 24"><path d="M14 5.2a1.8 1.8 0 1 0 0-3.6 1.8 1.8 0 0 0 0 3.6ZM8 12l2.8-4.2 4.2 1.7-2.4 3.3 3.4 2.2 2.5 4M9.8 13.4 7.2 20M6 8.5l3.2-1.8"/></svg>`,
    plus: `<svg viewBox="0 0 28 28"><path d="M14 5.2v17.6M5.2 14h17.6"/></svg>`,
    chevronDown: `<svg viewBox="0 0 28 28"><path d="m8 11 6 6 6-6"/></svg>`
  };
  return icons[name] || icons.home;
}

function closeFoodTruckModal() {
  document.querySelector(".ft-modal")?.remove();
  document.body.classList.remove("ft-modal-open");
}

function setFoodTruckNav() {
  const navConfig = {
    dashboard: ["FoodTruck", "home", 1],
    shopping: ["Progreso", "clipboard", 2],
    prices: ["Amigos", "users", 3],
    menu: ["Recetas", "book", 4],
    macros: ["Ajustes", "gear", 5]
  };
  document.querySelectorAll(".tab").forEach(button => {
    const [label, icon, order] = navConfig[button.dataset.tab] || [button.textContent.trim(), "home", 9];
    button.style.order = order;
    button.innerHTML = `<span class="ft-nav-icon" aria-hidden="true">${appIcon(icon)}</span><span>${label}</span>`;
  });
}

function macroDetailData(type) {
  const target = {
    kcal: state.macros.calories || 4050,
    protein: state.macros.protein || 194,
    carbs: state.macros.carbs || 616,
    fat: state.macros.fat || 90
  }[type];
  const details = {
    kcal: {
      title: "Calorias",
      unit: "kcal",
      className: "kcal",
      max: Math.ceil(target / 500) * 500,
      introTitle: "Entiende las calorias",
      intro: "Una caloria es una unidad de energia: el combustible que tu cuerpo extrae de lo que comes. La diferencia entre lo que aportas y lo que gastas marca la trayectoria de tu peso.",
      guideTitle: "Calorias por gramo",
      guide: [["4 kcal", "Proteinas", "protein"], ["4 kcal", "Carbohidratos", "carbs"], ["9 kcal", "Grasas", "fat"]],
      qualityTitle: "Calidad de calorias",
      quality: "A igualdad de calorias, no todos los alimentos valen lo mismo: proteina, fibra y alimentos poco procesados sacian mas tiempo y nutren mejor.",
      advice: [["Prioriza la densidad nutricional", "Proteina y fibra sacian mas con las mismas calorias."], ["Cuidado con las calorias liquidas", "Refrescos y zumos suman sin saciar."], ["Ajusta en pasos pequenos", "±200 kcal bastan para corregir una tendencia."]]
    },
    protein: {
      title: "Proteinas",
      unit: "g",
      className: "protein",
      max: Math.ceil(target / 55) * 55,
      introTitle: "Para que sirven las proteinas",
      intro: "La proteina construye y repara: musculo, enzimas, hormonas. Es el material de construccion de tu cuerpo y el macro que mas sacia.",
      guideTitle: "Buenas fuentes",
      sources: [["Pollo cocinado", "100 g", "~ 30 g"], ["Huevos", "3 huevos", "~ 19 g"], ["Yogur griego", "200 g", "~ 20 g"], ["Tofu firme", "200 g", "~ 24 g"], ["Lentejas cocidas", "250 g", "~ 23 g"], ["Atun", "100 g", "~ 25 g"]],
      qualityTitle: "Calidad de proteina",
      quality: "Animal: completa por defecto. Vegetal: suele mejorar combinando legumbres y cereales, como lentejas con arroz.",
      advice: [["Construye cada comida en torno a una proteina", "El resto del plato sale solo."], ["Apunta a 20-40 g por comida", "Reparte la proteina durante el dia."], ["En deficit, mantenla alta", "Protege tu musculo cuando bajas calorias."]]
    },
    carbs: {
      title: "Carbohidratos",
      unit: "g",
      className: "carbs",
      max: Math.ceil(target / 150) * 150,
      introTitle: "Para que sirven los carbohidratos",
      intro: "Son energia rapida y util para entrenar, estudiar y moverte. Los mejores vienen con fibra, agua y micronutrientes.",
      guideTitle: "Buenas fuentes",
      sources: [["Avena", "80 g", "~ 50 g"], ["Arroz integral", "100 g seco", "~ 72 g"], ["Patata cocida", "300 g", "~ 51 g"], ["Garbanzos", "250 g", "~ 45 g"], ["Fruta", "2 piezas", "~ 40 g"]],
      qualityTitle: "Calidad de carbohidratos",
      quality: "Prioriza cereales integrales, legumbres, fruta y tuberculos. Dan energia estable y ayudan a llegar a fibra.",
      advice: [["Usalos alrededor del entrenamiento", "Rinden mejor cuando hay gasto."], ["Elige fibra primero", "Saciedad y energia mas estable."], ["No todos son dulces", "Patata, arroz y legumbres tambien cuentan."]]
    },
    fat: {
      title: "Grasas",
      unit: "g",
      className: "fat",
      max: Math.ceil(target / 30) * 30,
      introTitle: "Para que sirven las grasas",
      intro: "Ayudan con hormonas, absorcion de vitaminas y saciedad. Son densas: pequenas cantidades suman muchas calorias.",
      guideTitle: "Buenas fuentes",
      sources: [["Aceite de oliva", "10 g", "~ 10 g"], ["Aguacate", "1/2 unidad", "~ 15 g"], ["Nueces", "30 g", "~ 20 g"], ["Salmon", "150 g", "~ 18 g"], ["Huevos", "2 huevos", "~ 10 g"]],
      qualityTitle: "Calidad de grasas",
      quality: "Mejor aceite de oliva, frutos secos, pescado azul y aguacate. Modera fritos y ultraprocesados.",
      advice: [["Mide aceite y frutos secos", "Son saludables, pero muy concentrados."], ["Incluye omega 3", "Pescado azul o semillas ayudan."], ["Combinalas con verdura", "Mejor saciedad y plato mas completo."]]
    }
  };
  return { ...details[type], type, target, used: 0, remaining: target };
}

function macroChartHtml(detail) {
  const ticks = [detail.max, Math.round(detail.max * 0.75), Math.round(detail.max * 0.5), Math.round(detail.max * 0.25), 0];
  return `
    <div class="ft-macro-chart" aria-hidden="true">
      ${ticks.map((tick, index) => `<span class="chart-line line-${index}"></span><b class="chart-label label-${index}">${tick}</b>`).join("")}
      <span class="target-line"></span>
      <div class="chart-days">${["27/07", "28/07", "29/07", "30/07", "31/07"].map(day => `<span><i></i>${day}</span>`).join("")}</div>
    </div>
  `;
}

function macroSourceList(detail) {
  if (!detail.sources) {
    return `
      <section class="ft-info-card ft-calorie-grams">
        ${detail.guide.map(([value, label, icon]) => `<div><strong>${value}</strong><span>${macroSymbol(icon)} ${label}</span></div>`).join("")}
      </section>
      <p class="ft-muted">A igual peso, la grasa aporta mas del doble de energia; por eso un plato graso suma rapido.</p>
    `;
  }
  return `
    <section class="ft-info-card ft-source-list">
      ${detail.sources.map((item, index) => `
        <div>
          <span class="source-thumb source-${index}"></span>
          <p><strong>${item[0]}</strong><small>${item[1]}</small></p>
          <b>${item[2]}</b>
        </div>
      `).join("")}
    </section>
  `;
}

function showMacroDetail(type) {
  closeFoodTruckModal();
  const detail = macroDetailData(type);
  document.body.insertAdjacentHTML("beforeend", `
    <div class="ft-modal ft-macro-modal detail-${detail.className}">
      <button class="ft-modal-scrim" type="button" aria-label="Cerrar"></button>
      <section class="ft-detail-sheet" role="dialog" aria-modal="true" aria-label="${detail.title}">
        <button class="ft-close" type="button" aria-label="Cerrar">${appIcon("chevronDown")}</button>
        <button class="ft-sheet-handle" type="button" aria-label="Plegar"></button>
        <header class="ft-detail-header">
          <div class="detail-title">${macroSymbol(type)} <span>${detail.title}</span></div>
          <strong>${detail.used}<small>${detail.unit}</small></strong>
        </header>
        ${macroChartHtml(detail)}
        <h2>Hoy</h2>
        <section class="ft-today-ring">
          <div class="macro-donut"><strong>0</strong><span>/ ${detail.target} ${detail.unit}</span></div>
          <div class="ring-legend"><span><i></i>Consumidas</span><strong>0 ${detail.unit}</strong><span><i></i>Restantes</span><strong>${detail.remaining} ${detail.unit}</strong></div>
        </section>
        ${type === "kcal" ? `<h2>Tu superavit</h2><section class="ft-info-card ft-energy-balance"><p>Este superavit de 350 kcal ya esta incluido en tu objetivo diario. Apunta a ${detail.target} kcal para apoyar tu objetivo.</p><div><span>Gasto</span><b></b><span>Ingesta</span><b></b></div></section>` : ""}
        <h2>${detail.introTitle}</h2>
        <section class="ft-info-card ft-text-card">${detail.intro}</section>
        <h2>${detail.guideTitle}</h2>
        ${macroSourceList(detail)}
        <h2>${detail.qualityTitle}</h2>
        <section class="ft-info-card ft-text-card">${detail.quality}</section>
        <h2>Consejos</h2>
        <section class="ft-info-card ft-advice-list">
          ${detail.advice.map((item, index) => `<div><span>${index + 1}</span><p><strong>${item[0]}</strong><small>${item[1]}</small></p></div>`).join("")}
        </section>
      </section>
    </div>
  `);
  document.body.classList.add("ft-modal-open");
  document.querySelectorAll(".ft-modal-scrim, .ft-close").forEach(button => {
    button.addEventListener("click", closeFoodTruckModal);
  });
  document.querySelector(".ft-sheet-handle")?.addEventListener("click", closeFoodTruckModal);
}

function showAddSheet() {
  closeFoodTruckModal();
  const actions = [
    ["camera", "Escanear mi comida"],
    ["mic", "Describir mi comida"],
    ["search", "Buscar"],
    ["star", "Mis alimentos"],
    ["walk", "Añadir mi peso"],
    ["run", "Añadir actividad"]
  ];
  document.body.insertAdjacentHTML("beforeend", `
    <div class="ft-modal ft-add-modal">
      <button class="ft-modal-scrim" type="button" aria-label="Cerrar"></button>
      <section class="ft-add-sheet" role="dialog" aria-modal="true" aria-label="Añadir">
        <button class="ft-sheet-handle" type="button" aria-label="Plegar"></button>
        <h2>Añadir</h2>
        <div class="ft-add-grid">
          ${actions.map(([icon, label]) => `<button type="button"><span>${appIcon(icon)}</span><strong>${label}</strong></button>`).join("")}
        </div>
      </section>
    </div>
  `);
  document.body.classList.add("ft-modal-open");
  document.querySelector(".ft-add-grid button:first-child")?.addEventListener("click", () => {
    closeFoodTruckModal();
    activateTab("products");
    toggleCameraScan();
  });
  document.querySelector(".ft-add-grid button:nth-child(3)")?.addEventListener("click", () => {
    closeFoodTruckModal();
    activateTab("menu");
  });
  document.querySelectorAll(".ft-modal-scrim").forEach(button => {
    button.addEventListener("click", closeFoodTruckModal);
  });
  document.querySelector(".ft-sheet-handle")?.addEventListener("click", closeFoodTruckModal);
}

function renderDashboard(menu) {
  const mealPlan = menu.flatMap((recipe, index) => [
    displayRecipe(recipes[(index + 7 + state.menuOffset) % recipes.length]),
    displayRecipe(recipe),
    displayRecipe(recipes[(index + 14 + state.menuOffset) % recipes.length])
  ]);
  const items = aggregateIngredients(menu);
  const total = items.reduce((sum, item) => sum + bestPriceFor(item.name).price, 0);
  const macros = weeklyMacros(menu);
  const daily = {
    kcal: Math.round(macros.kcal / 7),
    protein: Math.round(macros.protein / 7),
    carbs: Math.round(macros.carbs / 7),
    fat: Math.round(macros.fat / 7)
  };
  const today = displayRecipe(menu[3] || menu[0]);
  const firstStore = bestPriceFor(today.ingredients[0]?.[0]).store;
  const avgScore = Math.round(menu.reduce((sum, recipe) => sum + recipe.score, 0) / menu.length);

  document.querySelector(".app-header h1").textContent = "FoodTruck";
  document.querySelector(".app-header").classList.add("micron-header");
  document.querySelectorAll(".tab").forEach(button => {
    const names = { dashboard: "FoodTruck", menu: "Recetas", shopping: "Compra", prices: "Precios", macros: "Ajustes" };
    button.lastChild.textContent = names[button.dataset.tab] || button.textContent;
  });

  document.querySelector(".hero").innerHTML = `
    <section class="micron-calorie-card">
      <div>
        <strong>${state.macros.calories}</strong>
        <span>Calorias objetivo</span>
      </div>
      <div class="macro-orbit macro-kcal">${macroSymbol("kcal")}</div>
    </section>
    <div class="micron-macro-cards">
      <article><strong>${state.macros.protein}g</strong><span>Proteinas</span><div class="macro-orbit macro-protein">${macroSymbol("protein")}</div></article>
      <article><strong>${state.macros.carbs}g</strong><span>Carbohidratos</span><div class="macro-orbit macro-carbs">${macroSymbol("carbs")}</div></article>
      <article><strong>${state.macros.fat}g</strong><span>Grasas</span><div class="macro-orbit macro-fat">${macroSymbol("fat")}</div></article>
    </div>
  `;

  document.querySelector(".full-action").textContent = "Ver recetas de la semana";
  document.querySelector("#summaryCards").innerHTML = `
    <article class="micron-today-card">
      <img src="${recipeImage(today)}" alt="">
      <div>
        <p>Recomendado hoy</p>
        <h3>${today.name}</h3>
        <span>${today.reason}</span>
        <div class="recipe-metrics">
          ${macroToken("kcal", today.macros.kcal, "kcal")}
          ${macroToken("protein", `${today.macros.protein}g`, "")}
          ${storeLogo(firstStore)}
        </div>
        <button id="todayPrepInline" class="primary-button" type="button">Ver preparacion</button>
      </div>
    </article>
    <article class="micron-empty-card">
      <strong>${avgScore}/100</strong>
      <span>Score medio semanal</span>
    </article>
    <article class="micron-empty-card">
      <strong>${formatCurrency(total)}</strong>
      <span>Compra estimada</span>
    </article>
  `;

  document.querySelector("#macroBars").innerHTML = `
    <article class="macro-progress-card">
      <header><span>${macroSymbol("kcal")} Calorias</span><strong>${daily.kcal} / ${state.macros.calories}</strong></header>
      ${macroBar("Hoy", daily.kcal, state.macros.calories || 1, "kcal")}
    </article>
    <article class="macro-progress-card">
      <header><span>${macroSymbol("protein")} Proteinas</span><strong>${daily.protein} / ${state.macros.protein}g</strong></header>
      ${macroBar("Hoy", daily.protein, state.macros.protein || 1, "g")}
    </article>
    <article class="macro-progress-card">
      <header><span>${macroSymbol("carbs")} Carbohidratos</span><strong>${daily.carbs} / ${state.macros.carbs}g</strong></header>
      ${macroBar("Hoy", daily.carbs, state.macros.carbs || 1, "g")}
    </article>
  `;

  document.querySelector("#weeklyTotal").textContent = formatCurrency(total);
  document.querySelector("#bestStore").textContent = `${items.length} productos comparados`;
  document.querySelector("#targetCalories").textContent = daily.kcal;
  document.querySelector("#macroStatus").textContent = `${daily.protein}g prot · ${daily.carbs}g carbs · ${daily.fat}g grasa`;
  const seasonText = document.querySelector("#seasonText");
  const nearbyCount = document.querySelector("#nearbyCount");
  const avgScoreNode = document.querySelector("#avgScore");
  const avgScoreBar = document.querySelector("#avgScoreBar");
  const macroScoreBar = document.querySelector("#macroScoreBar");
  if (seasonText) seasonText.textContent = `Temporada: ${currentSeason()}`;
  if (nearbyCount) nearbyCount.textContent = state.nearbyStores.length || stores.length;
  if (avgScoreNode) avgScoreNode.innerHTML = `${avgScore}<small>/100</small>`;
  if (avgScoreBar) avgScoreBar.style.width = `${avgScore}%`;
  if (macroScoreBar) macroScoreBar.style.width = `${Math.min(100, Math.round((daily.protein / (state.macros.protein || 120)) * 100))}%`;
  document.querySelector("#weekDots").innerHTML = days.map((day, index) => `
    <button class="micron-day ${index === 4 ? "is-today" : ""}" type="button">
      <strong>${day[0]}</strong><span>${27 + index}</span>
    </button>
  `).join("");
  document.querySelector("#todayPrepInline")?.addEventListener("click", () => {
    renderRecipeDetail(today);
    activateTab("recipeDetail");
  });
  renderNearbyStores();
}

function renderDashboard(menu) {
  setFoodTruckNav();
  document.body.classList.toggle("ft-home-mode", document.querySelector("#dashboard")?.classList.contains("is-active"));
  const targets = {
    kcal: state.macros.calories || 4050,
    protein: state.macros.protein || 194,
    carbs: state.macros.carbs || 616,
    fat: state.macros.fat || 90
  };
  const dashboard = document.querySelector("#dashboard");
  document.querySelector(".app-header h1").textContent = "FoodTruck";
  document.querySelector(".app-header").classList.add("micron-header");
  dashboard.innerHTML = `
    <section class="foodtruck-home-screen">
      <div class="ios-statusbar" aria-hidden="true">
        <strong>22:30</strong>
        <span class="status-muted"></span>
        <span class="status-icons"><i></i><i></i><b>29</b></span>
      </div>
      <header class="ft-home-header">
        <h1>FoodTruck</h1>
      </header>
      <div class="ft-week-row" aria-label="Semana">
        ${["L", "M", "X", "J", "V", "S", "D"].map((letter, index) => `<button class="${index === 4 ? "is-today" : ""}" type="button"><strong>${letter}</strong><span>${[27, 28, 29, 30, 31, 1, 2][index]}</span></button>`).join("")}
      </div>
      <button class="ft-calorie-home-card" type="button" data-macro-detail="kcal">
        <span><strong>${targets.kcal}</strong><small>Calorias restantes</small></span>
        <b>${macroSymbol("kcal")}</b>
      </button>
      <div class="ft-macro-home-grid">
        <button type="button" data-macro-detail="protein"><strong>${targets.protein}g</strong><span>Proteinas</span><b>${macroSymbol("protein")}</b></button>
        <button type="button" data-macro-detail="carbs"><strong>${targets.carbs}g</strong><span>Carbohidratos</span><b>${macroSymbol("carbs")}</b></button>
        <button type="button" data-macro-detail="fat"><strong>${targets.fat}g</strong><span>Grasas</span><b>${macroSymbol("fat")}</b></button>
      </div>
      <h2>Registrado recientemente</h2>
      <section class="ft-recent-empty">
        <strong>Aún no has registrado comidas</strong>
        <span>Pulsa + para añadir tu primera comida del dia.</span>
      </section>
      <button class="ft-home-add" type="button" aria-label="Añadir">${appIcon("plus")}</button>
    </section>
  `;
  document.querySelectorAll("[data-macro-detail]").forEach(button => {
    button.addEventListener("click", () => showMacroDetail(button.dataset.macroDetail));
  });
  document.querySelector(".ft-home-add")?.addEventListener("click", showAddSheet);
}

function renderMenu(menu) {
  currentMenu = menu;
  currentMenuMeals = [];
  const allMeals = menu.flatMap((recipe, index) => {
    const breakfast = displayRecipe(recipes[(index + 7 + state.menuOffset) % recipes.length]);
    const lunch = displayRecipe(recipe);
    const dinner = displayRecipe(recipes[(index + 14 + state.menuOffset) % recipes.length]);
    return [breakfast, lunch, dinner].map((meal, slotIndex) => ({ ...meal, dayName: days[index], slot: mealSlots[slotIndex], slotIndex }));
  });
  currentMenuMeals = allMeals;

  document.querySelector("#menuOverview").innerHTML = `
    <label class="micron-search">
      <span>Buscar recetas...</span>
    </label>
    <div class="micron-segment"><button class="is-active" type="button">Descubrir</button><button type="button">Mis favoritos</button></div>
    <div class="micron-filter-row">
      <span>Desayuno</span><span>Comida</span><span>Cena</span><span>Alto en proteinas</span><span>Rapido</span>
    </div>
  `;

  document.querySelector("#weekMenu").innerHTML = allMeals.map((meal, index) => {
    const best = bestPriceFor(meal.ingredients[0]?.[0]);
    return `
      <article class="micron-recipe-card" data-meal-index="${index}" role="button" tabindex="0">
        <button class="favorite-button" type="button" aria-label="Favorito">☆</button>
        <img src="${recipeImage(meal)}" alt="">
        <div class="micron-recipe-copy">
          <div class="meal-mini-line"><span>${meal.slot.label}</span><strong>${meal.dayName}</strong></div>
          <h3>${meal.name}</h3>
          <p>${meal.reason}</p>
          <div class="recipe-metrics">
            ${macroToken("kcal", meal.macros.kcal, "kcal")}
            ${macroToken("protein", `${meal.macros.protein}g`, "")}
            ${macroToken("carbs", `${meal.macros.carbs}g`, "")}
            ${macroToken("fat", `${meal.macros.fat}g`, "")}
          </div>
          <div class="recipe-chips">
            <span>${meal.minutes} min</span>
            <span>${recipeDifficulty(meal)}</span>
            ${storeLogo(best.store)}
            <strong>${formatCurrency(recipeCost(meal))}</strong>
          </div>
        </div>
      </article>
    `;
  }).join("");
}

function renderRecipeDetail(recipe) {
  const cost = recipeCost(recipe);
  const store = bestPriceFor(recipe.ingredients[0]?.[0]).store;
  const steps = expandPrepSteps(recipe);
  document.querySelector("#recipeDetailContent").innerHTML = `
    <header class="micron-detail-hero" style="background-image:linear-gradient(180deg,rgba(0,0,0,0.02),rgba(0,0,0,0.55)),url('${recipeImage(recipe)}')">
      <button class="favorite-button is-floating" type="button" aria-label="Favorito">☆</button>
      <span>Recetas</span>
      <h1>${recipe.name}</h1>
    </header>
    <section class="detail-meta-card micron-detail-meta">
      <span>${recipe.minutes} min</span>
      <span class="detail-score">${recipe.score || scoreRecipe(recipe)}</span>
      <strong>${formatCurrency(cost)}</strong>
      ${storeLogo(store)}
    </section>
    <section class="detail-macros micron-detail-card">
      <h2>Macros por racion</h2>
      <div class="recipe-metrics detail-icons">
        ${macroToken("kcal", recipe.macros.kcal, "kcal")}
        ${macroToken("protein", `${recipe.macros.protein}g`, "proteina")}
        ${macroToken("carbs", `${recipe.macros.carbs}g`, "carbos")}
        ${macroToken("fat", `${recipe.macros.fat}g`, "grasa")}
      </div>
    </section>
    <section class="micron-detail-card portions-card">
      <h2>Raciones</h2>
      <span>Rinde 1 racion</span>
      <div><button class="is-active" type="button">1x</button><button type="button">2x</button><button type="button">3x</button><button type="button">4x</button></div>
    </section>
    <section class="micron-detail-card">
      <h2>Ingredientes</h2>
      <ul class="ingredient-list micron-ingredients">
        ${recipe.ingredients.map(([name, amount, unit]) => `<li><span>${name}</span><strong>${amount} ${unit}</strong></li>`).join("")}
      </ul>
    </section>
    <section class="micron-detail-card">
      <h2>Instrucciones</h2>
      <ol class="step-list micron-steps">
        ${steps.map((step, index) => `<li><span>${index + 1}</span><p>${step}</p></li>`).join("")}
      </ol>
    </section>
    <section class="micron-detail-card">
      <h2>Micronutrientes</h2>
      <div class="micro-grid">
        ${["Zn", "Se", "Fib", "K", "C", "Fe", "B9", "Ca"].map((item, index) => `<span style="--ring:${35 + index * 6}%">${item}</span>`).join("")}
      </div>
    </section>
    <button class="add-diary-button" type="button">+ Añadir al diario</button>
  `;
}

function renderOnlineMeals(meals) {
  const panel = document.querySelector("#onlineMealsPanel");
  const list = document.querySelector("#onlineMealsList");
  panel.hidden = false;
  list.innerHTML = meals.map((meal, index) => {
    const best = bestPriceFor(meal.ingredients[0]?.[0]);
    return `
      <article class="micron-recipe-card compact">
        <button class="favorite-button" type="button" aria-label="Favorito">☆</button>
        <img src="${recipeImage(meal)}" alt="">
        <div class="micron-recipe-copy">
          <div class="meal-mini-line"><span>Idea online</span><strong>${meal.score}/100</strong></div>
          <h3>${meal.name}</h3>
          <p>${meal.reason}</p>
          <div class="recipe-metrics">
            ${macroToken("kcal", meal.macros.kcal, "kcal")}
            ${macroToken("protein", `${meal.macros.protein}g`, "")}
            ${macroToken("carbs", `${meal.macros.carbs}g`, "")}
          </div>
          <button class="primary-button online-prep-toggle" type="button" data-online-index="${index}">Ver preparacion</button>
          <div class="recipe-chips">${storeLogo(best.store)}<strong>${formatCurrency(recipeCost(meal))}</strong></div>
        </div>
      </article>
    `;
  }).join("");
}

function renderMacroResult() {
  const calculated = calculateMacroProfile();
  document.querySelector("#macroResult").innerHTML = `
    <section class="plan-ready-card">
      <div class="check-circle">✓</div>
      <h2>Tu plan esta listo</h2>
      <p>Objetivos diarios calculados con tu TMB, actividad y objetivo.</p>
    </section>
    <section class="daily-goals">
      <div>${macroSymbol("kcal")}<span>Calorias</span><strong>${calculated.calories}<small> kcal</small></strong></div>
      <div>${macroSymbol("protein")}<span>Proteinas</span><strong>${calculated.protein}<small> g</small></strong></div>
      <div>${macroSymbol("carbs")}<span>Carbohidratos</span><strong>${calculated.carbs}<small> g</small></strong></div>
      <div>${macroSymbol("fat")}<span>Grasas</span><strong>${calculated.fat}<small> g</small></strong></div>
    </section>
    <section class="micron-progress-card">
      <article><span>BMI</span><strong>${(calculated.weight / ((calculated.height / 100) ** 2)).toFixed(1)}</strong><em>Normal</em></article>
      <article><span>TDEE</span><strong>${Math.round(calculated.bmr * calculated.activity)}</strong><em>kcal/dia</em></article>
    </section>
  `;
}

function renderProducts() {
  const preview = getProductFromForm();
  const score = productScore(preview);
  const letter = scoreLetter(score);
  document.querySelector("#productScorePreview").innerHTML = `
    <section class="add-sheet-preview">
      <h2>Añadir</h2>
      <div>
        <button type="button" id="sheetScanShortcut">Camara</button>
        <button type="button">Describir comida</button>
        <button type="button">Buscar</button>
        <button type="button">Mis alimentos</button>
        <button type="button">Añadir peso</button>
        <button type="button">Actividad</button>
      </div>
      <strong>Score ${letter} · ${score}/100</strong>
      <p>El score premia proteina y fibra, y penaliza exceso de calorias, azucar, grasa saturada y precio alto.</p>
    </section>
  `;
  document.querySelector("#sheetScanShortcut")?.addEventListener("click", toggleCameraScan);
  document.querySelector("#productList").innerHTML = state.products.map(product => {
    const itemScore = productScore(product);
    const itemLetter = scoreLetter(itemScore);
    return `
      <article class="product-item micron-product-item">
        <div>
          <strong>${product.name}</strong>
          <span>${product.barcode}</span>
          <small>${product.kcal || 0} kcal · ${product.protein || 0} g proteina · ${formatCurrency(product.price)}</small>
        </div>
        <b class="score-badge score-${itemLetter.toLowerCase()}">${itemLetter} ${itemScore}</b>
      </article>
    `;
  }).join("");
}

function renderApp() {
  const menu = filteredRecipes();
  renderMenu(menu);
  renderShopping(menu);
  renderPrices(menu);
  renderDashboard(menu);
  renderMacroResult();
  renderProducts();
  publishCareerQuestSnapshot(menu);
}

function normalizeStoreName(name = "") {
  const clean = name.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const alias = Object.keys(storeAliases).find(key => clean.includes(key));
  return alias ? storeAliases[alias] : null;
}

function distanceMeters(a, b) {
  const radius = 6371000;
  const toRad = value => value * Math.PI / 180;
  const dLat = toRad(b.lat - a.lat);
  const dLon = toRad(b.lon - a.lon);
  const lat1 = toRad(a.lat);
  const lat2 = toRad(b.lat);
  const x = Math.sin(dLat / 2) ** 2 + Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLon / 2) ** 2;
  return Math.round(radius * 2 * Math.atan2(Math.sqrt(x), Math.sqrt(1 - x)));
}

async function detectNearbyStores() {
  const status = document.querySelector("#nearbyStoreStatus");
  if (!window.isSecureContext && location.hostname !== "localhost" && location.hostname !== "127.0.0.1") {
    status.textContent = "La ubicacion requiere HTTPS en movil. Publica la app o abre desde localhost.";
    return;
  }
  if (!navigator.geolocation) {
    status.textContent = "Este navegador no permite geolocalizacion.";
    return;
  }
  status.textContent = "Buscando supermercados cerca...";
  navigator.geolocation.getCurrentPosition(async position => {
    const origin = { lat: position.coords.latitude, lon: position.coords.longitude };
    const query = `[out:json][timeout:12];(node["shop"="supermarket"](around:1800,${origin.lat},${origin.lon});way["shop"="supermarket"](around:1800,${origin.lat},${origin.lon});node["brand"](around:1800,${origin.lat},${origin.lon});way["brand"](around:1800,${origin.lat},${origin.lon}););out center tags;`;
    try {
      const response = await fetch("https://overpass-api.de/api/interpreter", {
        method: "POST",
        body: query
      });
      const data = await response.json();
      const detectedMap = new Map();
      data.elements.forEach(element => {
        const rawName = element.tags?.brand || element.tags?.name || "";
        const matched = normalizeStoreName(rawName);
        if (!matched) return;
        const point = {
          lat: element.lat ?? element.center?.lat,
          lon: element.lon ?? element.center?.lon
        };
        if (!Number.isFinite(point.lat) || !Number.isFinite(point.lon)) return;
        const current = detectedMap.get(matched);
        const distance = distanceMeters(origin, point);
        if (!current || distance < current.distance) {
          detectedMap.set(matched, { name: matched, distance, matched: true, source: rawName });
        }
      });
      stores.forEach(name => {
        if (!detectedMap.has(name)) detectedMap.set(name, { name, distance: null, matched: false, source: "No detectado cerca" });
      });
      state.nearbyStores = [...detectedMap.values()].sort((a, b) => (a.distance ?? 999999) - (b.distance ?? 999999));
      localStorage.setItem("nearbyStores", JSON.stringify(state.nearbyStores));
      status.textContent = `${state.nearbyStores.filter(store => store.matched).length} supermercados detectados cerca.`;
      renderNearbyStores();
    } catch {
      status.textContent = "No se pudo consultar el mapa. Mantengo la lista local.";
    }
  }, () => {
    status.textContent = "Permiso de ubicacion no concedido.";
  }, { enableHighAccuracy: true, timeout: 12000, maximumAge: 300000 });
}

function downloadCalendar() {
  const now = new Date();
  const monday = new Date(now);
  monday.setDate(now.getDate() + ((8 - now.getDay()) % 7 || 7));
  const events = [
    ["Preparar bases del menu semanal", 18, -1],
    ["Revisar lista de la compra", 9, 0],
    ["Comprar producto fresco", 18, 3]
  ];
  const stamp = date => date.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
  const body = events.map(([title, hour, offset], index) => {
    const start = new Date(monday);
    start.setDate(monday.getDate() + offset);
    start.setHours(hour, 0, 0, 0);
    const end = new Date(start);
    end.setMinutes(start.getMinutes() + 30);
    return ["BEGIN:VEVENT", `UID:mercat-menu-${index}@local`, `DTSTAMP:${stamp(new Date())}`, `DTSTART:${stamp(start)}`, `DTEND:${stamp(end)}`, `SUMMARY:${title}`, "END:VEVENT"].join("\r\n");
  }).join("\r\n");
  const calendar = `BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//FoodTruck//ES\r\n${body}\r\nEND:VCALENDAR`;
  const link = document.createElement("a");
  link.href = URL.createObjectURL(new Blob([calendar], { type: "text/calendar" }));
  link.download = "mercat-menu-recordatorios.ics";
  link.click();
  URL.revokeObjectURL(link.href);
}

function copyShoppingList() {
  const items = aggregateIngredients(filteredRecipes())
    .filter(item => !state.checked[item.name])
    .map(item => `- ${item.name}: ${item.amount} ${item.unit} (${bestPriceFor(item.name).store})`)
    .join("\n");
  if (navigator.clipboard?.writeText && window.isSecureContext) {
    navigator.clipboard.writeText(items);
    return;
  }
  const textarea = document.createElement("textarea");
  textarea.value = items;
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  document.execCommand("copy");
  textarea.remove();
}

function activateTab(tabId) {
  closeFoodTruckModal();
  document.querySelectorAll(".tab, .view").forEach(el => el.classList.remove("is-active"));
  document.querySelectorAll(`[data-tab="${tabId}"]`).forEach(el => el.classList.add("is-active"));
  document.querySelector(`#${tabId}`).classList.add("is-active");
  document.body.classList.toggle("ft-home-mode", tabId === "dashboard");
}

function renderDateLabel() {
  const date = new Date();
  const formatted = new Intl.DateTimeFormat("es-ES", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  }).format(date);
  document.querySelector("#todayDate").textContent = formatted.charAt(0).toUpperCase() + formatted.slice(1);
}

document.querySelectorAll(".tab").forEach(button => {
  button.addEventListener("click", () => activateTab(button.dataset.tab));
});

document.querySelectorAll("[data-tab-target]").forEach(button => {
  button.addEventListener("click", () => activateTab(button.dataset.tabTarget));
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeFoodTruckModal();
});

document.querySelector("#shoppingList").addEventListener("change", event => {
  if (!event.target.matches("input[type='checkbox']")) return;
  state.checked[event.target.dataset.item] = event.target.checked;
  localStorage.setItem("checkedItems", JSON.stringify(state.checked));
});

document.querySelector("#weekMenu").addEventListener("click", event => {
  const trigger = event.target.closest(".prep-toggle, .meal-row, .micron-recipe-card");
  if (!trigger) return;
  const recipe = trigger.dataset.mealIndex
    ? currentMenuMeals[Number(trigger.dataset.mealIndex)]
    : currentMenu[Number(trigger.dataset.recipeIndex)];
  if (!recipe) return;
  renderRecipeDetail(recipe);
  activateTab("recipeDetail");
});

document.querySelector("#backToMenuButton").addEventListener("click", () => activateTab("menu"));
document.querySelector("#onlineMealsList").addEventListener("click", event => {
  if (!event.target.matches(".online-prep-toggle")) return;
  const recipe = currentOnlineIdeas[Number(event.target.dataset.onlineIndex)];
  if (!recipe) return;
  renderRecipeDetail(recipe);
  activateTab("recipeDetail");
});
document.querySelector("#heroPrepButton").addEventListener("click", () => {
  if (!currentMenu[0]) return;
  renderRecipeDetail(currentMenu[0]);
  activateTab("recipeDetail");
});
document.querySelector("#menuScanFab").addEventListener("click", () => activateTab("products"));

document.querySelector("#timeFilter").addEventListener("change", renderApp);
document.querySelector("#goalFilter").addEventListener("change", renderApp);
document.querySelector("#refreshPricesButton").addEventListener("click", renderApp);
document.querySelector("#priceTable").addEventListener("change", event => {
  if (!event.target.matches(".price-input")) return;
  const value = event.target.value.trim().replace(",", ".");
  const price = value === "" ? NaN : Number(value);
  savePriceOverride(event.target.dataset.item, event.target.dataset.store, price);
});
document.querySelector("#copyListButton").addEventListener("click", copyShoppingList);
document.querySelector("#downloadCalendarButton").addEventListener("click", downloadCalendar);
document.querySelector("#loadOnlineMealsButton").addEventListener("click", loadOnlineMeals);
document.querySelector("#detectStoresButton")?.addEventListener("click", detectNearbyStores);
document.querySelector("#detectStoresPanelButton")?.addEventListener("click", detectNearbyStores);
document.querySelector("#saveMacroButton").addEventListener("click", saveMacroProfile);
document.querySelector("#productForm").addEventListener("submit", saveProduct);
document.querySelector("#scanButton").addEventListener("click", toggleCameraScan);
document.querySelector("#shuffleMenuButton").addEventListener("click", () => {
  state.menuOffset += 1;
  localStorage.setItem("menuOffset", String(state.menuOffset));
  renderApp();
});

["#sexInput", "#ageInput", "#heightInput", "#weightInput", "#activityInput", "#macroGoalInput"].forEach(selector => {
  document.querySelector(selector).addEventListener("input", renderMacroResult);
});

["#barcodeInput", "#productNameInput", "#productKcalInput", "#productProteinInput", "#productSugarInput", "#productSatFatInput", "#productFiberInput", "#productPriceInput"].forEach(selector => {
  document.querySelector(selector).addEventListener("input", renderProducts);
});

document.querySelector("#postcodeInput").value = state.postcode;
document.querySelector("#postcodeInput").addEventListener("input", event => {
  state.postcode = event.target.value;
  localStorage.setItem("postcode", state.postcode);
});

document.querySelector("#budgetInput").value = state.budget;
document.querySelector("#budgetInput").addEventListener("input", event => {
  state.budget = event.target.value;
  localStorage.setItem("budget", state.budget);
  renderApp();
});

let deferredPrompt;
window.addEventListener("beforeinstallprompt", event => {
  event.preventDefault();
  deferredPrompt = event;
  document.querySelector("#installButton").hidden = false;
});

document.querySelector("#installButton").addEventListener("click", async () => {
  if (!deferredPrompt) {
    alert("Para instalar en iPhone: abre la app en Safari con HTTPS, pulsa Compartir y luego 'Añadir a pantalla de inicio'. En Android/Chrome aparecerá Instalar si la app está en HTTPS.");
    return;
  }
  deferredPrompt.prompt();
  await deferredPrompt.userChoice;
  deferredPrompt = null;
  document.querySelector("#installButton").hidden = true;
});

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("./sw.js?v=11");
}

const onboardingSteps = [
  {
    key: "name",
    title: "¿Cuál es tu nombre?",
    subtitle: "Lo usaremos para personalizar tu plan y tus recordatorios.",
    type: "text",
    placeholder: "Pau"
  },
  {
    key: "sex",
    title: "Tu género",
    subtitle: "Para crear un plan que se adapte a ti.",
    type: "options",
    options: [
      ["male", "Hombre"],
      ["female", "Mujer"]
    ]
  },
  {
    key: "age",
    title: "Tu fecha de nacimiento",
    subtitle: "Para calcular tu metabolismo basal.",
    type: "number",
    unit: "años",
    min: 14,
    max: 80,
    defaultValue: 21
  },
  {
    key: "height",
    title: "Tu altura",
    subtitle: "Ajustaremos tus necesidades a tu composición corporal.",
    type: "number",
    unit: "cm",
    min: 140,
    max: 220,
    defaultValue: 175
  },
  {
    key: "weight",
    title: "Tu peso actual",
    subtitle: "Ajusta tu peso actual. Calcularemos tu IMC.",
    type: "number",
    unit: "kg",
    min: 40,
    max: 160,
    defaultValue: 70
  },
  {
    key: "sport",
    title: "¿Con qué frecuencia haces deporte?",
    subtitle: "Calcula tus sesiones semanales de deporte, cardio o fuerza.",
    type: "options",
    options: [
      ["0", "0 sesiones / semana"],
      ["2", "1-3 sesiones / semana"],
      ["5", "4-6 sesiones / semana"],
      ["7", "7+ sesiones / semana"]
    ]
  },
  {
    key: "activity",
    title: "¿Cómo de activo eres en tu día a día?",
    subtitle: "Tu actividad fuera del ejercicio: caminar, recados, trabajo.",
    type: "options",
    options: [
      ["1.2", "Sedentario", "Normalmente menos de 5000 pasos al día"],
      ["1.375", "Ligeramente activo", "Normalmente entre 5000 y 8000 pasos al día"],
      ["1.55", "Activo", "Normalmente entre 8000 y 12 000 pasos al día"],
      ["1.725", "Muy activo", "Normalmente más de 12 000 pasos al día"]
    ]
  },
  {
    key: "goal",
    title: "Tu objetivo",
    subtitle: "Esto nos ayuda a adaptar tus metas.",
    type: "options",
    options: [
      ["lose", "Perder grasa"],
      ["recomp", "Recomposición corporal"],
      ["gain", "Ganar músculo"],
      ["healthy", "Comer más sano"]
    ]
  },
  {
    key: "diet",
    title: "Tu estilo de alimentación",
    subtitle: "FoodTruck usará esto para elegir platos.",
    type: "options",
    options: [
      ["classic", "Clásica"],
      ["pescetarian", "Pescetariana"],
      ["vegetarian", "Vegetariana"],
      ["vegan", "Vegana"]
    ]
  },
  {
    key: "obstacles",
    title: "¿Cuáles son tus obstáculos?",
    subtitle: "Selecciona todos los que apliquen.",
    type: "multi",
    options: [
      ["constancy", "Falta de constancia"],
      ["habits", "Hábitos de alimentación"],
      ["support", "Falta de apoyo"],
      ["schedule", "Horario ajustado"],
      ["ideas", "Falta de ideas para comidas"]
    ]
  },
  {
    key: "pace",
    title: "¿A qué ritmo quieres lograrlo?",
    subtitle: "Se recomienda un ritmo moderado para resultados duraderos.",
    type: "slider",
    min: 0.2,
    max: 0.8,
    defaultValue: 0.4,
    unit: "kg"
  },
  {
    key: "reminders",
    title: "Recordatorios diarios",
    subtitle: "Recibe avisos para registrar tus comidas y mantener el rumbo.",
    type: "reminders"
  }
];

const onboardingDefaults = {
  name: "",
  sex: "male",
  age: 21,
  height: 175,
  weight: 70,
  sport: "2",
  activity: "1.55",
  goal: "gain",
  diet: "classic",
  obstacles: ["schedule", "ideas"],
  pace: 0.4,
  reminders: true
};

let onboardingIndex = 0;
let onboardingAnswers = readJson("foodtruckProfile", onboardingDefaults);

function initOnboarding() {
  if (new URLSearchParams(location.search).get("resetProfile") === "1") {
    localStorage.removeItem("foodtruckOnboardingComplete");
    localStorage.removeItem("foodtruckProfile");
  }
  if (localStorage.getItem("foodtruckOnboardingComplete") === "true") return;
  document.body.insertAdjacentHTML("beforeend", `<section id="onboarding" class="onboarding-flow"></section>`);
  renderOnboarding();
}

function renderOnboarding() {
  const step = onboardingSteps[onboardingIndex];
  const progress = ((onboardingIndex + 1) / onboardingSteps.length) * 100;
  const back = onboardingIndex > 0 ? `<button id="onboardingBack" class="onboarding-back" type="button">‹</button>` : `<span></span>`;
  document.querySelector("#onboarding").innerHTML = `
    <header class="onboarding-top">
      ${back}
      <div class="onboarding-progress"><span style="width:${progress}%"></span></div>
      <button class="language-pill" type="button">🇪🇸</button>
    </header>
    <main class="onboarding-main">
      <h1>${step.title}</h1>
      <p>${step.subtitle}</p>
      ${renderOnboardingControl(step)}
    </main>
    <footer class="onboarding-footer">
      <button id="onboardingNext" class="onboarding-continue" type="button">${onboardingIndex === onboardingSteps.length - 1 ? "Empezar" : "Continuar"} ›</button>
    </footer>
  `;
  document.querySelector("#onboardingBack")?.addEventListener("click", () => {
    onboardingIndex = Math.max(0, onboardingIndex - 1);
    renderOnboarding();
  });
  document.querySelector("#onboardingNext").addEventListener("click", nextOnboardingStep);
  attachOnboardingHandlers(step);
}

function renderOnboardingControl(step) {
  const value = onboardingAnswers[step.key] ?? step.defaultValue;
  if (step.type === "text") {
    return `<input id="onboardingText" class="onboarding-input" value="${value || ""}" placeholder="${step.placeholder || ""}" autocomplete="given-name">`;
  }
  if (step.type === "number") {
    const bmi = step.key === "weight"
      ? `<section class="onboarding-bmi"><span>IMC</span><strong>${(Number(value) / ((Number(onboardingAnswers.height || 175) / 100) ** 2)).toFixed(1)}</strong><em>Normal</em><div></div></section>`
      : "";
    return `
      <section class="onboarding-number">
        <div class="number-badge">${step.key === "height" ? "▥" : step.key === "age" ? "▦" : "▰"}</div>
        <strong>${value} ${step.unit}</strong>
        <input id="onboardingRange" type="range" min="${step.min}" max="${step.max}" value="${value}">
        ${bmi}
      </section>
    `;
  }
  if (step.type === "options" || step.type === "multi") {
    const selected = step.type === "multi" ? onboardingAnswers[step.key] || [] : [String(onboardingAnswers[step.key] ?? step.options[0][0])];
    return `
      <div class="onboarding-options">
        ${step.options.map(([key, label, helper]) => `
          <button class="onboarding-option ${selected.includes(String(key)) ? "is-selected" : ""}" data-value="${key}" type="button">
            <span>${label}</span>
            ${helper ? `<small>${helper}</small>` : ""}
            <b>✓</b>
          </button>
        `).join("")}
      </div>
    `;
  }
  if (step.type === "slider") {
    const label = Number(value).toFixed(1);
    return `
      <section class="onboarding-pace">
        <span>Por semana</span>
        <strong>${label} ${step.unit}</strong>
        <input id="onboardingRange" type="range" min="${step.min}" max="${step.max}" step="0.1" value="${value}">
        <article><span>Fecha objetivo estimada</span><strong>22 de septiembre de 2026</strong><small>Sé constante para alcanzar tu objetivo</small></article>
        <div><span>Lento</span><b>Moderado</b><span>Rápido</span></div>
      </section>
    `;
  }
  return `
    <section class="onboarding-reminders">
      <article><b>i</b><span><strong>Los recordatorios aumentan tus probabilidades de éxito.</strong> Podrás ajustarlos más tarde en Ajustes.</span></article>
      <button class="onboarding-toggle is-selected" data-value="true" type="button"><span>Activar recordatorios</span><b></b></button>
      <div class="meal-times">
        <span>Desayuno <strong>7:30</strong></span>
        <span>Comida <strong>12:30</strong></span>
        <span>Cena <strong>19:30</strong></span>
      </div>
    </section>
  `;
}

function attachOnboardingHandlers(step) {
  document.querySelector("#onboardingText")?.addEventListener("input", event => {
    onboardingAnswers[step.key] = event.target.value.trim();
  });
  document.querySelector("#onboardingRange")?.addEventListener("input", event => {
    onboardingAnswers[step.key] = Number(event.target.value);
    renderOnboarding();
  });
  document.querySelectorAll(".onboarding-option").forEach(button => {
    button.addEventListener("click", () => {
      const value = button.dataset.value;
      if (step.type === "multi") {
        const current = new Set(onboardingAnswers[step.key] || []);
        current.has(value) ? current.delete(value) : current.add(value);
        onboardingAnswers[step.key] = [...current];
      } else {
        onboardingAnswers[step.key] = value;
      }
      renderOnboarding();
    });
  });
}

function nextOnboardingStep() {
  if (onboardingIndex < onboardingSteps.length - 1) {
    onboardingIndex += 1;
    renderOnboarding();
    return;
  }
  completeOnboarding();
}

function completeOnboarding() {
  const goalOffset = onboardingAnswers.goal === "lose" ? -350 : onboardingAnswers.goal === "gain" ? 350 : 0;
  const profile = {
    sex: onboardingAnswers.sex || "male",
    age: Number(onboardingAnswers.age) || 21,
    height: Number(onboardingAnswers.height) || 175,
    weight: Number(onboardingAnswers.weight) || 70,
    activity: Number(onboardingAnswers.activity) || 1.55,
    goalOffset,
    calories: 0,
    protein: 0,
    carbs: 0,
    fat: 0
  };
  const base = 10 * profile.weight + 6.25 * profile.height - 5 * profile.age + (profile.sex === "male" ? 5 : -161);
  profile.calories = Math.round(base * profile.activity + goalOffset);
  profile.protein = Math.round(profile.weight * 1.8);
  profile.fat = Math.round((profile.calories * 0.28) / 9);
  profile.carbs = Math.max(0, Math.round((profile.calories - profile.protein * 4 - profile.fat * 9) / 4));
  state.macros = profile;
  localStorage.setItem("macroProfile", JSON.stringify(profile));
  localStorage.setItem("foodtruckProfile", JSON.stringify(onboardingAnswers));
  localStorage.setItem("foodtruckOnboardingComplete", "true");
  document.querySelector("#onboarding")?.remove();
  loadMacroForm();
  renderApp();
}

function fudAiMacroColumn(type, label, current, target) {
  const progress = Math.max(0.08, Math.min(1, current / (target || 1)));
  return `
    <button class="fud-ai-macro-column macro-${type}" type="button" data-macro-detail="${type === "fiber" ? "carbs" : type}">
      <strong>${current}</strong>
      <div class="fud-ai-macro-tube"><span style="height:${Math.round(progress * 100)}%"></span></div>
      <b>${label}</b>
      <small>/${target}${type === "kcal" ? " kcal" : "g"}</small>
    </button>
  `;
}

function fudAiMealCard(recipe, slot, index) {
  const best = bestPriceFor(recipe.ingredients[0]?.[0]);
  const macros = recipe.macros;
  return `
    <article class="fud-ai-food-card" data-meal-card="${index}" role="button" tabindex="0">
      <img src="${recipeImage(recipe)}" alt="">
      <div>
        <time>${["8:10", "14:25", "20:05"][index] || "12:00"}</time>
        <h3>${recipe.name}</h3>
        <p><strong>${macros.kcal} kcal</strong><span> · ${slot.toLowerCase()} · ${recipe.minutes} min</span></p>
        <div>
          <span>P ${macros.protein}g</span>
          <span>C ${macros.carbs}g</span>
          <span>G ${macros.fat}g</span>
          <span>${storeLogo(best.store)} ${formatCurrency(recipeCost(recipe))}</span>
        </div>
      </div>
    </article>
  `;
}

function showAddSheet() {
  closeFoodTruckModal();
  const actions = [
    ["camera", "Foto y escaneo", "Camara, galeria o codigo de barras", "products"],
    ["mic", "Describir comida", "Escribe o dicta lo que has comido", "products"],
    ["search", "Buscar receta", "Encuentra platos de temporada", "menu"],
    ["star", "Comidas guardadas", "Tus platos y alimentos frecuentes", "menu"],
    ["walk", "Registrar peso", "Actualiza tu progreso", "macros"],
    ["run", "Actividad", "Ajusta el gasto de hoy", "macros"]
  ];
  document.body.insertAdjacentHTML("beforeend", `
    <div class="ft-modal ft-add-modal fud-ai-sheet-modal">
      <button class="ft-modal-scrim" type="button" aria-label="Cerrar"></button>
      <section class="ft-add-sheet fud-ai-add-sheet" role="dialog" aria-modal="true" aria-label="Añadir">
        <button class="ft-sheet-handle" type="button" aria-label="Plegar"></button>
        <h2>Añadir</h2>
        <div class="fud-ai-add-list">
          ${actions.map(([icon, label, helper, tab]) => `
            <button type="button" data-add-target="${tab}">
              <span>${appIcon(icon)}</span>
              <p><strong>${label}</strong><small>${helper}</small></p>
              <b>›</b>
            </button>
          `).join("")}
        </div>
      </section>
    </div>
  `);
  document.body.classList.add("ft-modal-open");
  document.querySelectorAll("[data-add-target]").forEach((button, index) => {
    button.addEventListener("click", () => {
      closeFoodTruckModal();
      activateTab(button.dataset.addTarget);
      if (index === 0) toggleCameraScan();
    });
  });
  document.querySelectorAll(".ft-modal-scrim, .ft-sheet-handle").forEach(button => {
    button.addEventListener("click", closeFoodTruckModal);
  });
}

function renderDashboard(menu) {
  setFoodTruckNav();
  document.body.classList.add("fud-ai-mode");
  document.body.classList.toggle("ft-home-mode", document.querySelector("#dashboard")?.classList.contains("is-active"));

  const targets = {
    kcal: state.macros.calories || 4050,
    protein: state.macros.protein || 194,
    carbs: state.macros.carbs || 616,
    fat: state.macros.fat || 90
  };
  const totals = weeklyMacros(menu);
  const logged = {
    kcal: Math.min(targets.kcal, Math.round(totals.kcal / 14)),
    protein: Math.min(targets.protein, Math.round(totals.protein / 14)),
    carbs: Math.min(targets.carbs, Math.round(totals.carbs / 14)),
    fat: Math.min(targets.fat, Math.round(totals.fat / 14))
  };
  const remaining = Math.max(0, targets.kcal - logged.kcal);
  const todayMeals = [
    displayRecipe(recipes[(state.menuOffset + 2) % recipes.length]),
    displayRecipe(menu[3] || menu[0]),
    displayRecipe(recipes[(state.menuOffset + 11) % recipes.length])
  ];
  const totalToday = todayMeals.reduce((sum, recipe) => sum + recipe.macros.kcal, 0);
  const dayNumbers = [27, 28, 29, 30, 31, 1, 2];
  const dashboard = document.querySelector("#dashboard");

  document.querySelector(".app-header h1").textContent = "FoodTruck";
  document.querySelector(".app-header").classList.add("micron-header");

  dashboard.innerHTML = `
    <section class="fud-ai-home-screen">
      <header class="fud-ai-home-header">
        <h1>FoodTruck</h1>
      </header>
      <div class="fud-ai-week-strip" aria-label="Semana">
        ${["L", "M", "X", "J", "V", "S", "D"].map((letter, index) => `
          <button class="${index === 4 ? "is-today" : ""}" type="button">
            <span>${letter}</span><strong>${dayNumbers[index]}</strong>
          </button>
        `).join("")}
      </div>
      <button class="fud-ai-calorie-hero" type="button" data-macro-detail="kcal" aria-label="Ver detalle de calorías">
        <div class="fud-ai-arc" aria-hidden="true">
          ${Array.from({ length: 66 }, (_, index) => `<i style="--i:${index};--on:${index < Math.round((logged.kcal / targets.kcal) * 66) ? 1 : 0}"></i>`).join("")}
        </div>
        <span>CALORÍAS</span>
        <strong>${remaining}</strong>
        <small>${macroSymbol("kcal")} restantes</small>
      </button>
      <div class="fud-ai-macro-grid">
        ${fudAiMacroColumn("protein", "Proteínas", logged.protein, targets.protein)}
        ${fudAiMacroColumn("carbs", "Carbs", logged.carbs, targets.carbs)}
        ${fudAiMacroColumn("fat", "Grasas", logged.fat, targets.fat)}
        ${fudAiMacroColumn("fiber", "Fibra", 18, 30)}
      </div>
      <button class="fud-ai-view-more" type="button" data-macro-detail="kcal">Ver más <span>›</span></button>
      <section class="fud-ai-meal-section">
        <header>
          <div><span>${appIcon("book")}</span><h2>Menu de hoy</h2></div>
          <button type="button" data-tab-target="menu">Ver semana</button>
          <strong>${totalToday} kcal</strong>
        </header>
        ${todayMeals.map((recipe, index) => fudAiMealCard(recipe, ["Desayuno", "Comida", "Cena"][index], index)).join("")}
      </section>
      <button class="ft-home-add fud-ai-fab" type="button" aria-label="Añadir">${appIcon("plus")}</button>
    </section>
  `;

  document.querySelectorAll("[data-macro-detail]").forEach(button => {
    button.addEventListener("click", () => showMacroDetail(button.dataset.macroDetail));
  });
  document.querySelector(".ft-home-add")?.addEventListener("click", showAddSheet);
  document.querySelectorAll("[data-meal-card]").forEach(card => {
    card.addEventListener("click", () => {
      renderRecipeDetail(todayMeals[Number(card.dataset.mealCard)]);
      activateTab("recipeDetail");
    });
  });
  document.querySelectorAll("[data-tab-target]").forEach(button => {
    button.addEventListener("click", () => activateTab(button.dataset.tabTarget));
  });
}

loadMacroForm();
renderDateLabel();
renderApp();
initOnboarding();

(() => {
  const profileKey = "foodtruckFudProfileV2";
  const entriesKey = "foodtruckFudEntriesV2";

  const icons = {
    home: `<svg viewBox="0 0 24 24"><path d="M3 10.8 12 3l9 7.8"/><path d="M5 10v10h14V10"/><path d="M9 20v-6h6v6"/></svg>`,
    clipboard: `<svg viewBox="0 0 24 24"><path d="M9 4h6l1 3H8l1-3Z"/><path d="M7 6H5v15h14V6h-2"/><path d="M8 12h8M8 16h8"/></svg>`,
    people: `<svg viewBox="0 0 24 24"><path d="M8.5 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z"/><path d="M2.5 21a6 6 0 0 1 12 0"/><path d="M16.5 11.5a3.5 3.5 0 1 0 0-7"/><path d="M15.5 15a5.5 5.5 0 0 1 6 5"/></svg>`,
    book: `<svg viewBox="0 0 24 24"><path d="M4 5.5A3.5 3.5 0 0 1 7.5 2H20v17H7.5A3.5 3.5 0 0 0 4 22V5.5Z"/><path d="M4 5.5A3.5 3.5 0 0 1 7.5 9H20"/></svg>`,
    gear: `<svg viewBox="0 0 24 24"><path d="M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z"/><path d="M19.4 15a8 8 0 0 0 .1-1l2-1.5-2-3.5-2.4 1a8 8 0 0 0-1.7-1L15 6.5h-6L8.6 9a8 8 0 0 0-1.7 1l-2.4-1-2 3.5 2 1.5a8 8 0 0 0 .1 1l-2 1.5 2 3.5 2.4-1a8 8 0 0 0 1.7 1l.4 2.5h6l.4-2.5a8 8 0 0 0 1.7-1l2.4 1 2-3.5-2.2-1.5Z"/></svg>`,
    plus: `<svg viewBox="0 0 24 24"><path d="M12 4v16M4 12h16"/></svg>`,
    flame: `<svg viewBox="0 0 24 24"><path d="M13.5 2S15 6 11 9.5c-2.6 2.3-3.5 4.5-2.1 6.5 1.8 2.6 6.5 2.3 8.1-.7 1.8-3.3-.4-6-2.4-8.2-.5 2-1.5 3-3.1 3.7.8-2.7 2-4.8 2-8.8Z"/></svg>`,
    bolt: `<svg viewBox="0 0 24 24"><path d="m13 2-8 12h6l-1 8 9-13h-6l0-7Z"/></svg>`,
    leaf: `<svg viewBox="0 0 24 24"><path d="M20 4C10 4 5 9 5 17c0 2 1 3 3 3 8 0 12-8 12-16Z"/><path d="M5 19c3-5 7-7 12-8"/></svg>`,
    drop: `<svg viewBox="0 0 24 24"><path d="M12 3s7 7.2 7 12.2A7 7 0 1 1 5 15.2C5 10.2 12 3 12 3Z"/></svg>`,
    camera: `<svg viewBox="0 0 24 24"><path d="M4 8h4l1.5-2h5L16 8h4v11H4V8Z"/><path d="M12 16a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z"/></svg>`,
    mic: `<svg viewBox="0 0 24 24"><path d="M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3Z"/><path d="M5 11a7 7 0 0 0 14 0M12 18v4M8 22h8"/></svg>`,
    search: `<svg viewBox="0 0 24 24"><path d="M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14Z"/><path d="m16 16 5 5"/></svg>`,
    star: `<svg viewBox="0 0 24 24"><path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.2l-5.6 3 1.1-6.2L3 9.6l6.2-.9L12 3Z"/></svg>`,
    walk: `<svg viewBox="0 0 24 24"><path d="M13 4a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z"/><path d="m10 22 2-6-3-3 1.5-3.5L15 12l2 4M8 12l-3 2M15 8l3 2"/></svg>`,
    run: `<svg viewBox="0 0 24 24"><path d="M14 4a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z"/><path d="m6 22 4-5-2-4 3-4 3 3h4M13 17l4 5M5 12l3-2"/></svg>`,
    sun: `<svg viewBox="0 0 24 24"><path d="M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>`,
    moon: `<svg viewBox="0 0 24 24"><path d="M20 15.5A8.5 8.5 0 0 1 8.5 4 8.5 8.5 0 1 0 20 15.5Z"/></svg>`,
    fork: `<svg viewBox="0 0 24 24"><path d="M7 3v8M4 3v8M10 3v8M4 11h6M7 11v10M17 3v18M17 3c3 2 3 8 0 10"/></svg>`
  };

  const meals = [
    { title: "Overnight oats de chía, queso fresco batido y arándanos", text: "Desayuno preparado la noche anterior: saciante, rico en fibra y proteínas.", kcal: 422, protein: 23.4, carbs: 55, fat: 10.9, min: 5, type: "Desayuno", accent: "violet", ingredients: ["60 g copos de avena", "180 g queso fresco batido", "10 g chía", "80 g arándanos", "Canela"], steps: ["Mezcla avena, chía y queso fresco.", "Refrigera durante la noche.", "Añade arándanos y canela al servir."] },
    { title: "Quinoa bowl con pollo, aguacate y feta", text: "Bol moderno, colorido y ultranutritivo con proteína magra y grasas saludables.", kcal: 551, protein: 44.5, carbs: 43.8, fat: 19.9, min: 25, type: "Comida", accent: "green", ingredients: ["160 g pechuga de pollo", "70 g quinoa", "1/2 aguacate", "40 g feta", "Pepino y lima"], steps: ["Cuece la quinoa 15 minutos.", "Marca el pollo a la plancha.", "Monta el bol con verduras y feta.", "Termina con lima y sal."] },
    { title: "Lasaña vegetariana de calabacín y queso de cabra", text: "Una lasaña ligera donde parte de la pasta se cambia por láminas de calabacín.", kcal: 324, protein: 16.9, carbs: 42, fat: 10.1, min: 50, type: "Cena", accent: "amber", ingredients: ["1 calabacín", "120 g tomate triturado", "60 g queso de cabra", "Láminas de lasaña", "Albahaca"], steps: ["Corta el calabacín fino.", "Alterna capas de tomate, pasta y calabacín.", "Añade queso de cabra.", "Hornea 25 minutos."] }
  ];

  const macroData = {
    kcal: { title: "Calorías", unit: "kcal", color: "#ff5a1f", icon: icons.flame, target: 4050, body: "Una caloría es una unidad de energía: el combustible que tu cuerpo extrae de lo que comes. La diferencia entre lo que aportas y gastas marca la trayectoria de tu peso.", tips: ["Prioriza alimentos densos en nutrientes", "Cuida las calorías líquidas", "Ajusta en pasos pequeños"] },
    protein: { title: "Proteínas", unit: "g", color: "#4aa3ff", icon: icons.bolt, target: 194, body: "La proteína construye y repara músculo, enzimas y hormonas. También es el macro que más sacia.", tips: ["Pollo cocinado: 30 g", "Huevos: 19 g", "Yogur griego: 20 g", "Tofu firme: 24 g"] },
    carbs: { title: "Carbohidratos", unit: "g", color: "#33c66a", icon: icons.leaf, target: 616, body: "Los carbohidratos cargan tus entrenos y ayudan a rendir. Prioriza cereales, tubérculos, fruta y legumbres.", tips: ["Avena y arroz para energía estable", "Fruta antes del entrenamiento", "Legumbres para fibra"] },
    fat: { title: "Grasas", unit: "g", color: "#ffc400", icon: icons.drop, target: 90, body: "Las grasas apoyan hormonas, saciedad y absorción de vitaminas. Elige aceite de oliva, frutos secos, aguacate y pescado azul.", tips: ["Aceite de oliva: mide cantidad", "Frutos secos: pequeños puñados", "Pescado azul dos veces por semana"] }
  };

  let screen = "home";
  let sheet = null;

  function hasProfile() {
    return localStorage.getItem(profileKey) === "true";
  }

  function saveProfile() {
    localStorage.setItem(profileKey, "true");
  }

  function renderIcon(name) {
    return icons[name] || "";
  }

  function tabButton(id, label, icon, badge = "") {
    return `<button class="fa-tab ${screen === id ? "is-active" : ""}" data-tab="${id}" type="button">
      <span>${renderIcon(icon)}${badge ? `<b>${badge}</b>` : ""}</span><em>${label}</em>
    </button>`;
  }

  function bottomNav() {
    return `<nav class="fa-bottom-nav">
      ${tabButton("home", "FoodTruck", "home")}
      ${tabButton("progress", "Progreso", "clipboard")}
      ${tabButton("friends", "Amigos", "people", "1")}
      ${tabButton("recipes", "Recetas", "book")}
      ${tabButton("settings", "Ajustes", "gear")}
    </nav>`;
  }

  function weekStrip() {
    return `<div class="fa-week">${["L","M","X","J","V","S","D"].map((d, i) => `<button class="${i === 4 ? "is-today" : ""}" type="button"><strong>${d}</strong><span>${[27,28,29,30,31,1,2][i]}</span></button>`).join("")}</div>`;
  }

  function macroCircle(kind, value, label) {
    const macro = macroData[kind];
    return `<button class="fa-macro-card" data-macro="${kind}" type="button">
      <strong>${value}${kind === "kcal" ? "" : "g"}</strong>
      <span>${label}</span>
      <i style="color:${macro.color}">${macro.icon}</i>
    </button>`;
  }

  function homeScreen() {
    return `<main class="fa-phone fa-home">
      <header class="fa-title"><h1>FoodTruck</h1></header>
      ${weekStrip()}
      <button class="fa-cal-card" data-macro="kcal" type="button">
        <div><strong>4050</strong><span>Calorías restantes</span></div>
        <i>${icons.flame}</i>
      </button>
      <section class="fa-macro-row">
        ${macroCircle("protein", 194, "Proteínas")}
        ${macroCircle("carbs", 616, "Carbohidratos")}
        ${macroCircle("fat", 90, "Grasas")}
      </section>
      <h2>Registrado recientemente</h2>
      <section class="fa-empty-card">
        <strong>Aún no has registrado comidas</strong>
        <p>Pulsa + para añadir tu primera comida del día.</p>
      </section>
      <button class="fa-fab" type="button" aria-label="Añadir">${icons.plus}</button>
      ${bottomNav()}
    </main>`;
  }

  function recipesScreen() {
    return `<main class="fa-phone fa-recipes">
      <h1>Recetas</h1>
      <label class="fa-search">${icons.search}<input placeholder="Buscar recetas..."></label>
      <div class="fa-segment"><button class="is-active">Descubrir</button><button>Mis favoritos</button></div>
      <div class="fa-chips"><button>${icons.sun} Desayuno</button><button>${icons.fork} Comida</button><button>${icons.moon} Cena</button><button>Alto en proteínas</button><button>Rápido</button></div>
      ${meals.map((meal, index) => recipeCard(meal, index)).join("")}
      <button class="fa-fab" type="button" aria-label="Añadir">${icons.plus}</button>
      ${bottomNav()}
    </main>`;
  }

  function recipeCard(meal, index) {
    return `<article class="fa-recipe-card" data-recipe="${index}">
      <div class="fa-food-visual ${meal.accent}"><button>${icons.star}</button></div>
      <section>
        <h2>${meal.title}</h2>
        <p>${meal.text}</p>
        <div class="fa-nutri-row">${nutri("kcal", meal.kcal, "kcal")}${nutri("protein", meal.protein, "g")}${nutri("carbs", meal.carbs, "g")}${nutri("fat", meal.fat, "g")}</div>
        <div class="fa-pills"><span>${icons.clipboard} ${meal.min} min</span><span>Medio</span></div>
      </section>
    </article>`;
  }

  function nutri(kind, value, unit) {
    const macro = macroData[kind];
    return `<span style="--c:${macro.color}"><i>${macro.icon}</i><b>${value}</b><em>${unit}</em></span>`;
  }

  function progressScreen() {
    return `<main class="fa-phone fa-progress">
      <h1>Progreso</h1>
      <h2>Visión general</h2>
      <section class="fa-grid2"><article class="fa-blue-card">Registra tus comidas<br>durante <b>3 días</b></article><article class="fa-stat-card"><span>Peso</span><strong>97,0</strong><em>kg</em><div></div></article></section>
      <h2>Nutrición</h2>
      <section class="fa-wide-stat"><span>${icons.flame} Balance calórico</span><strong>-2011 kcal</strong><div></div></section>
      <button class="fa-fab" type="button" aria-label="Añadir">${icons.plus}</button>
      ${bottomNav()}
    </main>`;
  }

  function placeholderScreen(title) {
    return `<main class="fa-phone">
      <h1>${title}</h1>
      <section class="fa-empty-card"><strong>Disponible en la siguiente fase</strong><p>La navegación ya está montada con la misma estructura visual.</p></section>
      <button class="fa-fab" type="button" aria-label="Añadir">${icons.plus}</button>
      ${bottomNav()}
    </main>`;
  }

  function onboardingScreen() {
    return `<main class="fa-onboarding">
      <header><button type="button">‹</button><div><span></span></div><em>ES</em></header>
      <section>
        <h1>¿Cuál es tu nombre?</h1>
        <p>Lo usaremos para personalizar tu plan y tus recordatorios.</p>
        <input value="Pau" aria-label="Nombre">
      </section>
      <button class="fa-primary" id="finishOnboarding" type="button">Continuar ›</button>
    </main>`;
  }

  function addSheet() {
    return `<div class="fa-overlay" data-close-sheet>
      <section class="fa-add-sheet" role="dialog" aria-modal="true">
        <button class="fa-sheet-handle" data-close-sheet type="button" aria-label="Cerrar"></button><h2>Añadir</h2>
        <div class="fa-add-grid">
          ${[
            ["camera", "Escanear mi comida"],
            ["mic", "Describir mi comida"],
            ["search", "Buscar"],
            ["star", "Mis alimentos"],
            ["walk", "Añadir mi peso"],
            ["run", "Añadir actividad"]
          ].map(([icon, label]) => `<button type="button"><span>${icons[icon]}</span><strong>${label}</strong></button>`).join("")}
        </div>
      </section>
    </div>`;
  }

  function macroSheet(kind) {
    const m = macroData[kind];
    const unit = m.unit;
    return `<div class="fa-overlay fa-detail-overlay" data-close-sheet>
      <section class="fa-detail-sheet" style="--accent:${m.color}" role="dialog" aria-modal="true">
        <button class="fa-sheet-handle" data-close-sheet type="button" aria-label="Cerrar"></button>
        <header><span>${m.icon}</span><b>${m.title}</b></header>
        <strong class="fa-detail-value">0 <em>${unit}</em></strong>
        <div class="fa-chart"><b></b><b></b><b></b><b></b><b></b><span></span></div>
        <h2>Hoy</h2>
        <article class="fa-today-ring"><div><strong>0</strong><span>/ ${m.target} ${unit}</span></div><p><span>Consumidas</span><b>0 ${unit}</b></p><p><span>Restantes</span><b>${m.target} ${unit}</b></p></article>
        <h2>${kind === "kcal" ? "Entiende las calorías" : "Para qué sirven las " + m.title.toLowerCase()}</h2>
        <article class="fa-text-card">${m.body}</article>
        <h2>Consejos</h2>
        <article class="fa-list-card">${m.tips.map(t => `<p><span></span><b>${t}</b></p>`).join("")}</article>
      </section>
    </div>`;
  }

  function recipeDetail(index) {
    const meal = meals[index];
    sheet = `<div class="fa-overlay fa-recipe-overlay" data-close-sheet>
      <section class="fa-recipe-detail">
        <button class="fa-round-back" data-close-sheet type="button">‹</button>
        <div class="fa-food-hero ${meal.accent}"></div>
        <h1>${meal.title}</h1>
        <div class="fa-nutri-row">${nutri("kcal", meal.kcal, "kcal")}${nutri("protein", meal.protein, "g")}${nutri("carbs", meal.carbs, "g")}${nutri("fat", meal.fat, "g")}</div>
        <article class="fa-list-card"><h2>Ingredientes</h2>${meal.ingredients.map(i => `<p><span></span><b>${i}</b></p>`).join("")}</article>
        <article class="fa-steps"><h2>Instrucciones</h2>${meal.steps.map((s, i) => `<p><span>${i + 1}</span><b>${s}</b></p>`).join("")}</article>
        <button class="fa-diary" type="button">${icons.plus} Añadir al diario</button>
      </section>
    </div>`;
    render();
  }

  function render() {
    document.body.className = "foodtruck-fud-clone";
    if (!hasProfile()) {
      document.body.innerHTML = onboardingScreen();
      document.querySelector("#finishOnboarding").addEventListener("click", () => {
        saveProfile();
        render();
      });
      return;
    }
    const page = screen === "home" ? homeScreen()
      : screen === "recipes" ? recipesScreen()
      : screen === "progress" ? progressScreen()
      : screen === "friends" ? placeholderScreen("Amigos")
      : placeholderScreen("Ajustes");
    document.body.innerHTML = page + (sheet || "");
    document.querySelectorAll("[data-tab]").forEach(button => button.addEventListener("click", () => {
      screen = button.dataset.tab;
      sheet = null;
      render();
    }));
    document.querySelectorAll(".fa-fab").forEach(button => button.addEventListener("click", () => {
      sheet = addSheet();
      render();
    }));
    document.querySelectorAll("[data-macro]").forEach(button => button.addEventListener("click", () => {
      sheet = macroSheet(button.dataset.macro);
      render();
    }));
    document.querySelectorAll("[data-recipe]").forEach(card => card.addEventListener("click", () => recipeDetail(Number(card.dataset.recipe))));
    document.querySelectorAll("[data-close-sheet]").forEach(el => el.addEventListener("click", event => {
      if (event.target.closest(".fa-add-sheet, .fa-detail-sheet, .fa-recipe-detail") && !event.target.matches("[data-close-sheet]")) return;
      sheet = null;
      render();
    }));
  }

  window.addEventListener("load", render);
})();
