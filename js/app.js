function comprar(){
    let tipo = document.getElementById('tipo-ingresso').value;
    let quantidade = parseInt(document.getElementById('qtd').value);

    if (isNaN(quantidade) || quantidade <= 0) {
        alert('Escolha uma quantidade disponível de ingressos.');
        return;
    }
    
    let campo = document.getElementById(`qtd-${tipo}`);
    let disponivel = parseInt(campo.textContent);

    if (quantidade > disponivel) {
        alert(`Só restam ${disponivel} ingressos.`);
        return;
    }

    campo.textContent = disponivel - quantidade;
    alert('Compra realizada!');
}