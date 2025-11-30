const botaoGerar = document.getElementById('btn-gerar');
const botaoCopiar = document.getElementById('btn-copiar');
const textoAtividade = document.getElementById('texto-atividade');
const cardAtividade = document.getElementById('card-atividade');
const infoAtividade = document.getElementById('info-atividade');
const numeroConselho = document.getElementById('numero-conselho');
const loading = document.getElementById('loading');
const contadorElemento = document.getElementById('contador');


let contador = 0;
let ultimoConselho = '';


async function buscarConselho() {
  loading.style.display = 'block';
  cardAtividade.style.display = 'none';
 
  try {
    const resposta = await fetch('https://api.adviceslip.com/advice');
    const dados = await resposta.json();
   
    loading.style.display = 'none';
    cardAtividade.style.display = 'flex';
   
    cardAtividade.classList.add('animate__animated', 'animate__bounceIn');
   
    textoAtividade.textContent = dados.slip.advice;
    ultimoConselho = dados.slip.advice;
   
    numeroConselho.textContent = dados.slip.id;
   
    infoAtividade.style.display = 'flex';
   
    contador++;
    contadorElemento.textContent = contador;
   
  } catch (erro) {
    loading.style.display = 'none';
    cardAtividade.style.display = 'flex';
    textoAtividade.textContent = 'Ops! Algo deu errado. Tente novamente.';
    infoAtividade.style.display = 'none';
    console.error('Erro ao buscar conselho:', erro);
  }
}


async function copiarConselho() {
  if (ultimoConselho) {
    try {
      await navigator.clipboard.writeText(ultimoConselho);
     
      botaoCopiar.textContent = '✓ Copiado!';
      botaoCopiar.style.background = '#4caf50';
     
      setTimeout(() => {
        botaoCopiar.textContent = '📋 Copiar';
        botaoCopiar.style.background = '';
      }, 2000);
     
    } catch (erro) {
      console.error('Erro ao copiar:', erro);
      alert('Não foi possível copiar o conselho');
    }
  } else {
    alert('Gere um conselho primeiro!');
  }
}


botaoGerar.addEventListener('click', buscarConselho);
botaoCopiar.addEventListener('click', copiarConselho);



