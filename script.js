async function chama_back() {
    const campoTexto = document.getElementById('Resposta');
    campoTexto.innerText = "Carregando";

    try{
       const respostaServidor = await fetch ( '127.0.0.1.3000');
       const dados = await respostaServidor.json();
       campoTexto.innerText = dados.mensagem;

    } catch (err) {
        campoTexto.innerText = "erro ao tentar servidor";
            console.error(erro);
        }
    
}