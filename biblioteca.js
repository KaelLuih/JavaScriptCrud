const estoque = [];

// Adicionar livro
function adicionarLivro(id, titulo, autor, anoPublicacao, genero, disponivel = true) {
    const livro = {
        id,
        titulo,
        autor,
        anoPublicacao,
        genero,
        disponibilidade: disponivel
    };
    estoque.push(livro);
    return livro;
}


function listarLivros() {
    return estoque;
}

function buscarLivro(titulo) {
    const termo = titulo.toLowerCase(); 
    return estoque.filter(l => l.titulo.toLowerCase().includes(termo));
}


function editarLivro(id, novosDados) {
    const livro = estoque.find(l => l.id === id);
    if (!livro) return false;
    if (novosDados.titulo) livro.titulo = novosDados.titulo;
    if (novosDados.autor) livro.autor = novosDados.autor;
    if (novosDados.anoPublicacao) livro.anoPublicacao = novosDados.anoPublicacao;
    if (novosDados.genero) livro.genero = novosDados.genero;
    return true;
}


function alterarDisponibilidade(id, disponivel) {
    const livro = estoque.find(l => l.id === id);
    if (!livro) return false;
    livro.disponibilidade = disponivel;
    return true;
}

function removerLivro(id) {
    const indice = estoque.findIndex(l => l.id === id);
    if (indice === -1) return false;
    estoque.splice(indice, 1);
    return true;
}

function PesquisarPorGenero(genero){
const termo = genero.toLowerCase();
return estoque.filter(l => l.genero.toLowerCase().includes(genero))

 

    
}



function ordenarLivrosPorAno(ordem = 'crescente'){

    const copia = [...estoque];
    return copia.sort((a,b) => {
        
    
        const ano1 = a.anoPublicacao;
        const ano2 = b.anoPublicacao;

        if(ordem.toLowerCase === a)
            return ano1 - ano2;


    });


}


function listarLivrosDisponiveis() {
    return estoque.filter(livro => livro.disponibilidade);
}
function emprestarLivro(id,nomePessoa,dataDevolucao){
    const livro = estoque.find(l=> l.id=== id);
    if (!livro) return { sucesso: false,msg:'Livro nao foi encontrado'};
    if(!livro.disponibilidade) return{sucesso: false,msg:'Sucesso livro encontrado'}
    livro.disponibilidade = false;
    livro.emprestadoPara = nomePessoa;
    livro.dataEmprestimo = new Date().toLocaleDateString();
    livro.dataDevolucao= dataDevolucao;
    return{sucesso: true, livro}
}

function gerarRelatorios(){
return estoque.filter(l =>l.emprestadoPara);
}
module.exports = {
    adicionarLivro,
    listarLivros,
    buscarLivro,
    editarLivro,
    alterarDisponibilidade,
    removerLivro,
    PesquisarPorGenero,
    listarLivrosDisponiveis,
    emprestarLivro,
    gerarRelatorios
};
