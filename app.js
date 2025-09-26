// Seleciona os elementos HTML
const abrirDialogoBtn = document.getElementById('abrirDialogo');
const fecharDialogoBtn = document.getElementById('fecharDialogo');
const dialogo = document.getElementById('minhaCaixaDialogo');

// Adiciona um "ouvinte" de evento (event listener) ao botão de abrir
abrirDialogoBtn.addEventListener('click', () => {
  dialogo.showModal(); // Abre a caixa de diálogo
});

// Adiciona um "ouvinte" de evento ao botão de fechar
fecharDialogoBtn.addEventListener('click', () => {
  dialogo.close(); // Fecha a caixa de diálogo
});