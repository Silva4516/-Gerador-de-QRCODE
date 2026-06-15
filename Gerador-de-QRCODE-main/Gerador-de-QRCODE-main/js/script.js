// Seleção dos elementos do DOM
const btnGerar = document.querySelector('#btn-gerar');
const campoQR = document.querySelector('#campoQR');
const box = document.querySelector('.box');
const divQRCode = document.querySelector('.qrcode');
const btnDownload = document.querySelector('#download');

// Vincula a função ao evento de clique do botão
btnGerar.addEventListener('click', gerarCodigoQR);

function gerarCodigoQR() {
    // Captura o valor removendo espaços em branco extras
    const valorInput = campoQR.value.trim();

    // Validação: Se estiver vazio, esconde o componente e avisa o utilizador
    if (valorInput === "") {
        divQRCode.classList.remove('display-visible');
        box.innerHTML = "";
        alert("Por favor, digite um campo válido!");
        return;
    }

    // Limpa renderizações anteriores dentro da box
    box.innerHTML = "";

    // Instancia a classe da biblioteca externa injetando o QR Code na box
    new QRCode(box, {
        text: valorInput,
        width: 300,
        height: 300
    });

    // Torna visível a div que contém o QR Code e o botão de download
    divQRCode.classList.add('display-visible');

    // Timeout necessário para esperar a biblioteca injetar a tag <img> no DOM
    setTimeout(() => {
        const imgGerada = box.querySelector('img');
        if (imgGerada) {
            // Atribui o endereço base64 da imagem gerada ao link de download
            btnDownload.href = imgGerada.src;
        }
    }, 300);
}