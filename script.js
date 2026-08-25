const turma = [];
const btnCadastrar = document.querySelector('#btnCadastrar');
const sltFiltro = document.querySelector('#sltFiltro');

const txtTotalAlunos = document.querySelector('#txtTotalAlunos');
const txtMediaGeral = document.querySelector('#txtMediaGeral');
const txtMaiorMedia = document.querySelector('#txtMaiorMedia');
function calcularMedia(n1, n2) {
    return (Number(n1) + Number(n2)) / 2;
}

function definirSituacao(media) {
    if (media >= 7.0) {
        return "Aprovado";
    } else if (media >= 5.0 && media < 7,0) {
        return "Recuperação";
    } else {
        return "Reprovado";
    }
}

function renderizarTabela(filtro){
    const tblAlunos = document.querySelector('#tblAlunos');
    
    tblAlunos.innerHTML = '';
    
    turma.filter((valor) => filtro !== 'todos' ? valor.situacao === filtro : valor).map((aluno) => {
       const tr = document.createElement('tr');
       const tdNome = document.createElement('td');
       const tdNota1 = document.createElement('td');
       const tdNota2 = document.createElement('td');
       const tdMedia = document.createElement('td');
       const tdSituacao = document.createElement('td');

       tdNome.textContent = aluno.nome;
       tdNota1.textContent = String(aluno.nota1);
       tdNota2.textContent = String(aluno.nota2);
       tdMedia.textContent = String(aluno.media);
       tdSituacao.textContent = String(aluno.situacao);

       tr.appendChild(tdNome);
       tr.appendChild(tdNota1);
       tr.appendChild(tdNota2);
       tr.appendChild(tdMedia);
       tr.appendChild(tdSituacao);

       tblAlunos.appendChild(tr);
       atualizarEstatisticas();
    });

}

function cadastrarAluno() {
    const nome = document.querySelector("#iptNome");
    const nota1 = document.querySelector("#iptNota1");
    const nota2 = document.querySelector("#iptNota2");

    if (!nome.value || nome.value.trim() === "") {
        return window.alert("Erro: O nome não pode estar vazio!");
    }

    if ( nota1.value < 0 || nota1.value > 10 || nota2.value < 0 || nota2.value > 10 ){
        return window.alert("Erro: Os números devem estar entre 0 e 10!");
    }

    const media = calcularMedia(nota1.value, nota2.value);
    const situacao = definirSituacao(media);

    turma.push({
        nome: nome.value,
        nota1: nota1.value,
        nota2: nota2.value,
        media,
        situacao
    });

    nome.value = '';
    nota1.value = '';
    nota2.value = '';

    renderizarTabela(sltFiltro.value);
    atualizarEstatisticas();
}

function atualizarEstatisticas(){
    const totalAlunos = turma.length;
    let somaMedia = 0;
    let maiorMedia = 0;
    let alunoMaiorMedia = {};
    turma.map((aluno) => {
        somaMedia += aluno.media;
        if(aluno.media > maiorMedia){
            maiorMedia = aluno.media;
            alunoMaiorMedia = aluno;
        }
    });

    txtTotalAlunos.textContent = `Total de Alunos: ${String(totalAlunos)}`;
    txtMediaGeral.textContent = `Média Geral da Turma: ${String(somaMedia / totalAlunos)}`;
    txtMaiorMedia.textContent = `Melhor Desempenho: ${String(alunoMaiorMedia.nome)}`;
}

btnCadastrar.addEventListener('click', () => cadastrarAluno());

sltFiltro.addEventListener('change', () => renderizarTabela(sltFiltro.value));