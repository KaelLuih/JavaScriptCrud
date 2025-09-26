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

// Listar livros
function listarLivros() {
    return estoque;
}

// Buscar livro por título
function buscarLivro(titulo) {
    const termo = titulo.toLowerCase(); // corrigido toLowerCase()
    return estoque.filter(l => l.titulo.toLowerCase().includes(termo));
}

// Editar livro
function editarLivro(id, novosDados) {
    const livro = estoque.find(l => l.id === id);
    if (!livro) return false;
    if (novosDados.titulo) livro.titulo = novosDados.titulo;
    if (novosDados.autor) livro.autor = novosDados.autor;
    if (novosDados.anoPublicacao) livro.anoPublicacao = novosDados.anoPublicacao;
    if (novosDados.genero) livro.genero = novosDados.genero;
    return true;
}

// Alterar disponibilidade
function alterarDisponibilidade(id, disponivel) {
    const livro = estoque.find(l => l.id === id);
    if (!livro) return false;
    livro.disponibilidade = disponivel;
    return true;
}

// Remover livro
function removerLivro(id) {
    const indice = estoque.findIndex(l => l.id === id);
    if (indice === -1) return false;
    estoque.splice(indice, 1);
    return true;
}

// Exportar funções
module.exports = {
    adicionarLivro,
    listarLivros,
    buscarLivro,
    editarLivro,
    alterarDisponibilidade,
    removerLivro
};
