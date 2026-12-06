/* List of parties. "wiki" is the name of the party's page on English Wikipedia */
const parties = [
    { id: "PP", name: "Partido Popular", wiki: "People's_Party_(Spain)", color: "#1d84ce" },
    { id: "PSOE", name: "Partido Socialista Obrero Español", wiki: "Spanish_Socialist_Workers'_Party", color: "#e30613" },
    { id: "Vox", name: "Vox", wiki: "Vox_(political_party)", color: "#63be21" },
    { id: "Sumar", name: "Sumar", wiki: "Sumar_(electoral_platform)", color: "#e51c55" },
    { id: "Podemos", name: "Podemos", wiki: "Podemos_(Spanish_political_party)", color: "#6b2e68" },
    { id: "SALF", name: "Se Acabó La Fiesta", wiki: "Se_Acabó_La_Fiesta", color: "#5b5b5b" },
    { id: "ERC", name: "Esquerra Republicana de Catalunya", wiki: "Republican_Left_of_Catalonia", color: "#ffb232" },
    { id: "Junts", name: "Junts per Catalunya", wiki: "Together_for_Catalonia_(2020)", color: "#00b7a8" },
    { id: "EH Bildu", name: "EH Bildu", wiki: "EH_Bildu", color: "#a3c940" },
    { id: "PNV", name: "Partido Nacionalista Vasco", wiki: "Basque_Nationalist_Party", color: "#2e7d32" },
    { id: "BNG", name: "Bloque Nacionalista Galego", wiki: "Galician_Nationalist_Bloc", color: "#76b3dd" },
    { id: "CC", name: "Coalición Canaria", wiki: "Canarian_Coalition", color: "#f2c200" },
    { id: "Blank", name: "Blank vote (voto en blanco)", wiki: null, color: "#ffffff" }
];

const regions = [
    "Andalusia", "Aragon", "Asturias", "Balearic Islands", "Basque Country",
    "Canary Islands", "Cantabria", "Castile and León", "Castilla-La Mancha",
    "Catalonia", "Ceuta", "Extremadura", "Galicia", "La Rioja", "Madrid",
    "Melilla", "Murcia", "Navarre", "Valencian Community", "Abroad"
];

const ageGroups = ["18-24", "25-34", "35-44", "45-54", "55-64", "65+"];

module.exports = { parties, regions, ageGroups };
