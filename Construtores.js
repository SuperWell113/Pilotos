const container = document.getElementById("construtores-container");

const construtores = [
    {
        nome: "Ferrari",
        descricao: "Escuderia tradicional e com mais títulos da F1.",
        logo: "img/ferrari.png",
        cor: "#b30000" 
    },
    {
        nome: "Mercedes",
        descricao: "Domínio recente da era híbrida, campeã múltipla.",
        logo: "img/mercedes.png",
        cor: "#808080" // cinza em hexadecimal
    },
    {
        nome: "Red Bull Racing",
        descricao: "Equipe jovem e dominante, com Verstappen.",
        logo: "img/redbull.png",
        cor: "rebeccapurple"
    },
    {
        nome: "McLaren",
        descricao: "Tradicional, grande história com pilotos lendários.",
        logo: "img/mclaren.png",
        cor: "orangered"
    },
    {
        nome: "Aston Martin",
        descricao: "Investimentos recentes, foco no futuro.",
        logo: "img/astonmartin.png",
        cor: "#006F62"
    },
    {
        nome: "Alpine",
        descricao: "Equipe francesa, antiga Renault, competitiva.",
        logo: "img/alpine.png",
        cor: "rgb(238,7,142)"
    },
    {
        nome: "Haas",
        descricao: "Equipe americana, parceira técnica da Ferrari.",
        logo: "img/haas.png",
        cor: "rgb(41,41,41)"
    },
    {
        nome: "Williams",
        descricao: "Tradicional da F1, em reconstrução nos últimos anos.",
        logo: "img/williams.png",
        cor: "#0000FF" // azul em hexadecimal
    },
    {
        nome: "kick Sauber",
        descricao: "Equipe suíça com parceria da Sauber, história rica.",
        logo: "img/kick-sauber.png",
        cor: "#008000" // verde em hexadecimal
    },
    {
        nome: "Racing bulls",
        descricao: "Equipe jovem, base da Red Bull para jovens talentos.",
        logo: "img/racing-bulls.png",
        cor: "darkblue"
    }
];

construtores.forEach(team => {
    const card = document.createElement("div");
    card.className = "construtor-card";
    card.style.backgroundColor = team.cor;
    card.style.borderLeft = `5px solid ${darkenColor(team.cor, 0.7)}`;

    card.innerHTML = `
        <img class="construtor-logo" src="${team.logo}" alt="Logo ${team.nome}">
        <div class="construtor-info">
            <h2>${team.nome}</h2>
            <p>${team.descricao}</p>
        </div>
    `;

    container.appendChild(card);
});

function darkenColor(col, amt) {
    // Converte HEX para rgb mais escuro
    if(col.startsWith("#")){
        col = col.replace(/^#/, '');
        if(col.length === 3){
            col = col.split('').map(c => c+c).join('');
        }
        let num = parseInt(col,16);
        let r = (num >> 16) & 0xFF;
        let g = (num >> 8) & 0xFF;
        let b = num & 0xFF;

        r = Math.floor(r * amt);
        g = Math.floor(g * amt);
        b = Math.floor(b * amt);

        return `rgb(${r},${g},${b})`;
    }

    // Caso a cor esteja em rgb() ou nome de cor, retornar original (pode melhorar depois)
    return col;
}
