async function buscarCEP() {

    const rua = document.getElementById("rua").value;
    const cidade = document.getElementById("cidade").value;
    const estado = document.getElementById("estado").value;

    const resultado = document.getElementById("resultado");

    if (!rua || !cidade || !estado) {
        resultado.innerHTML = "Preencha todos os campos!";
        return;
    }

    try {

        const response = await fetch(`https://viacep.com.br/ws/${estado}/${cidade}/${rua}/json/`);
        const data = await response.json();

        if (data.length > 0) {
            resultado.innerHTML = `CEP encontrado: ${data[0].cep}`;
        } else {
            resultado.innerHTML = "CEP não encontrado.";
        }

    } catch (error) {
        resultado.innerHTML = "Erro ao buscar o CEP.";
    }
}