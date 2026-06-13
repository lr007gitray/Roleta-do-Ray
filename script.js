// ========================================
// PRÊMIOS DA ROLETA (ÍCONES CORRIGIDOS)
// ========================================
const premios = [
    { nome: "Oração Especial", icone: "🙏", descricao: "Você Ganhou uma Oração Especial do Ray.", peso: 30 },
    { nome: "Versículo do Dia", icone: "📖", descricao: "Receba um Versículo para Fortalecer Sua Fé.", peso: 20 },
    { nome: "Ovo Cozido", icone: "🥚", descricao: "Pode Vir Buscar Aqui no Mombaça.", peso: 5 },
    { nome: "Meia Furada", icone: "🧦", descricao: "Você Ganhou uma das Minhas Meias Furadas.", peso: 2 },
    { nome: "Chá de Picão", icone: "☕", descricao: "Ótimo pro Seu Fígado.", peso: 10 },
    { nome: "Abraço Virtual", icone: "🤗", descricao: "Um Abraço Caloroso Enviado Digitalmente.", peso: 10 },
    { nome: "Prêmio Misterioso", icone: "🎁", descricao: "Talvez Seja Bom. Talvez Não.", peso: 5 },
    { nome: "Mensagem Motivacional", icone: "💌", descricao: "Uma Mensagem para Alegrar Seu Dia.", peso: 8 },
    { nome: "Prato de Sopa do Chef", icone: "🍲", descricao: "Vem Buscar Aqui Seu Preguiçoso.", peso: 3 }, 
    { nome: "Um Lindo Louvor", icone: "🎵", descricao: "Dance como ninguém está vendo.", peso: 2 }, 
    { nome: "Tu É Pé Frio, Hein!", icone: "🥶", descricao: "Tente Novamente.", peso: 4 }, 
    { nome: "Um Cinto", icone: "👖", descricao: "Sinto Muito, mas estou Liso.", peso: 1 } 
];

// ========================================
// ELEMENTOS
// ========================================
const canvas = document.getElementById("roleta");
const ctx = canvas.getContext("2d");
const btnGirar = document.getElementById("girarBtn");
const modal = document.getElementById("modalResultado");
const fecharModal = document.getElementById("fecharModal");
const premioNome = document.getElementById("premioNome");
const premioDescricao = document.getElementById("premioDescricao");
const premioIcone = document.getElementById("premioIcone");

// ========================================
// CONFIGURAÇÕES
// ========================================
const centroX = canvas.width / 2;
const centroY = canvas.height / 2;
const raio = 270; 
let anguloAtual = 0;
let girando = false;

const cores = [
    "#FF5E7E", "#2A2E45", "#FF9F43", "#23273A",
    "#10AC84", "#1E2235", "#2E86DE", "#141724",
    "#95AFC0", "#54a0ff", "#5f27cd", "#ff6b6b"
];

// ========================================
// DESENHAR ROLETA
// ========================================
function desenharRoleta() {
    const total = premios.length;
    const anguloFatia = (2 * Math.PI) / total;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let i = 0; i < total; i++) {
        const inicio = i * anguloFatia + anguloAtual;
        const fim = inicio + anguloFatia;

        ctx.beginPath();
        ctx.moveTo(centroX, centroY);
        ctx.arc(centroX, centroY, raio, inicio, fim);
        ctx.fillStyle = cores[i % cores.length];
        ctx.fill();

        ctx.strokeStyle = "rgba(255,255,255,0.15)";
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.save();
        ctx.translate(centroX, centroY);
        ctx.rotate(inicio + anguloFatia / 2);

        ctx.textAlign = "right";
        ctx.textBaseline = "middle";
        ctx.fillStyle = "#ffffff";
        ctx.font = "normal 32px Arial"; 

        ctx.fillText(premios[i].icone, raio - 35, 0);
        ctx.restore();
    }

    // Miolo Central
    ctx.beginPath();
    ctx.arc(centroX, centroY, 45, 0, Math.PI * 2);
    ctx.fillStyle = "#1e2235";
    ctx.fill();
    ctx.strokeStyle = "#ff4e50";
    ctx.lineWidth = 4;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(centroX, centroY, 15, 0, Math.PI * 2);
    ctx.fillStyle = "#ffffff";
    ctx.fill();
}

// ========================================
// LÓGICA DE GIRO TOTALMENTE REFORMULADA
// ========================================
function girarRoleta() {
    if (girando) return;
    girando = true;

    // Rotação grande inicial (voltas aleatórias para dar emoção)
    const voltasAleatorias = (8 + Math.random() * 2) * Math.PI * 2;
    const inicio = anguloAtual;
    const destino = voltasAleatorias;

    const duracao = 5000; // 5 segundos rodando
    let inicioTempo = null;

    function animar(timestamp) {
        if (!inicioTempo) inicioTempo = timestamp;
        const progresso = (timestamp - inicioTempo) / duracao;

        if (progresso < 1) {
            const ease = 1 - Math.pow(1 - progresso, 4); // Desaceleração suave
            anguloAtual = inicio + (destino * ease);
            desenharRoleta();
            requestAnimationFrame(animar);
        } else {
            anguloAtual = inicio + destino;
            
            // --- DETECÇÃO REAL BASEADA NO PONTEIRO DO TOPO ---
            const total = premios.length;
            const anguloFatia = (2 * Math.PI) / total;
            
            let anguloNormalizado = anguloAtual % (Math.PI * 2);
            if (anguloNormalizado < 0) anguloNormalizado += Math.PI * 2;

            // Ponteiro fixo no topo (1.5 * Math.PI)
            let indiceGanhador = Math.floor(((1.5 * Math.PI) - anguloNormalizado + (Math.PI * 2)) / anguloFatia) % total;
            if (indiceGanhador < 0) indiceGanhador += total;

            // --- CÁLCULO ANTIDIVISA ---
            const anguloFatiaInicio = (1.5 * Math.PI - anguloNormalizado + (Math.PI * 2)) % (Math.PI * 2);
            const posicaoDentroDaFatia = ((anguloFatiaInicio - (indiceGanhador * anguloFatia)) + (Math.PI * 2)) % anguloFatia;

            // Se parar perto demais da divisa (margem de 15%), empurra pro centro da fatia!
            const margemSeguranca = anguloFatia * 0.15;
            if (posicaoDentroDaFatia < margemSeguranca) {
                anguloAtual += (margemSeguranca - posicaoDentroDaFatia);
            } else if (posicaoDentroDaFatia > (anguloFatia - margemSeguranca)) {
                anguloAtual -= (posicaoDentroDaFatia - (anguloFatia - margemSeguranca));
            }

            // Redesenha na posição perfeita centralizada
            desenharRoleta();

            // Sorteia exatamente o prêmio visual que está embaixo da seta
            const premioEscolhido = premios[indiceGanhador];

            setTimeout(() => {
                mostrarPremio(premioEscolhido);
                girando = false;
            }, 300);
        }
    }
    requestAnimationFrame(animar);
}

// ========================================
// APRESENTAR MODAL
// ========================================
function mostrarPremio(premio) {
    premioNome.textContent = premio.nome;
    premioDescricao.textContent = premio.descricao;
    premioIcone.textContent = premio.icone;
    modal.classList.add("ativo");
}

// ========================================
// ESCUTADORES DE EVENTOS
// ========================================
btnGirar.addEventListener("click", girarRoleta);
fecharModal.addEventListener("click", () => modal.classList.remove("ativo"));

// Inicialização da tela
desenharRoleta();

