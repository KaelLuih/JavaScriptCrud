const input = require('prompt-sync')();
const biblioteca = require('./biblioteca.js');

console.log('Bem-vindo ao sistema de biblioteca');

while (true) {
    console.log(`
1 - Adicionar livro
2 - Listar livros
3 - Buscar livro por título
4 - Editar livro
5 - Alterar disponibilidade
6 - Remover livro
7 - Busca por Genero
8 - ordenar por Ano (decresente ou crescente)
9 - Listar apenas disponiveis 
10 - Registrar emprestimos de livros
11 - Gerar Relatorio de Emprestimos   
0 - Sair
`);

    const opcaoMenu = parseInt(input('Escolha uma opção: '));

    switch (opcaoMenu) {
        case 1: {
            const id = parseInt(input('Digite o ID do livro: '));
            const titulo = input('Digite o título do livro: ');
            const autor = input('Digite o autor: ');
            const ano = input('Digite o ano de publicação: ');
            const genero = input('Digite o gênero: ');
            biblioteca.adicionarLivro(id, titulo, autor, ano, genero);
            console.log('Livro adicionado com sucesso!\n');
            break;
        }

        case 2: {
            const lista = biblioteca.listarLivros();
            if (lista.length === 0) console.log("Não há livros cadastrados.\n");
            else {
                lista.forEach(l => console.log(
                    `ID: ${l.id} | Título: ${l.titulo} - Autor: ${l.autor} - Ano: ${l.anoPublicacao} - Gênero: ${l.genero} - Disponível: ${l.disponibilidade ? 'Sim' : 'Não'}`
                ));
            }
            break;
        }

        case 3: {
            const termo = input('Digite o título do livro para buscar: ');
            const encontrados = biblioteca.buscarLivro(termo);
            if (encontrados.length === 0) console.log("Livro não encontrado.\n");
            else {
                console.log("Livro(s) encontrado(s):");
                encontrados.forEach(l => console.log(
                    `ID: ${l.id} | Título: ${l.titulo} - Autor: ${l.autor} - Ano: ${l.anoPublicacao} - Gênero: ${l.genero} - Disponível: ${l.disponibilidade ? 'Sim' : 'Não'}`
                ));
            }
            break;
        }

        case 4: {
            const id = parseInt(input('Digite o ID do livro que deseja editar: '));
            const novoTitulo = input('Novo título (Enter para manter): ');
            const novoAutor = input('Novo autor (Enter para manter): ');
            const novoAno = input('Novo ano (Enter para manter): ');
            const novoGenero = input('Novo gênero (Enter para manter): ');

            const sucesso = biblioteca.editarLivro(id, {
                titulo: novoTitulo || undefined,
                autor: novoAutor || undefined,
                anoPublicacao: novoAno || undefined,
                genero: novoGenero || undefined
            });

            console.log(sucesso ? "Livro atualizado!\n" : "Livro não encontrado.\n");
            break;
        }

        case 5: {
            const id = parseInt(input('Digite o ID do livro para alterar disponibilidade: '));
            const resp = input('Disponível? (s/n): ').toLowerCase();
            const sucesso = biblioteca.alterarDisponibilidade(id, resp === 's');
            console.log(sucesso ? "Disponibilidade alterada!\n" : "Livro não encontrado.\n");
            break;
        }

        case 6: {
            const id = parseInt(input('Digite o ID do livro que deseja remover: '));
            const sucesso = biblioteca.removerLivro(id);
            console.log(sucesso ? "Livro removido com sucesso!\n" : "Livro não encontrado.\n");
            break;
        }
        case 7:{
            const genero = input('Digite o nome do genero que deseja que liste os livros: ');
            const encontrado = biblioteca.PesquisarPorGenero(genero);
            if(encontrado.length===0)console.log('Nao possui nenhum livro com esse genero');
        else{
             console.log("Livro(s) encontrado(s):");
                encontrado.forEach(l => console.log(
                    `ID: ${l.id} | Título: ${l.titulo} - Autor: ${l.autor} - Ano: ${l.anoPublicacao} - Gênero: ${l.genero} - Disponível: ${l.disponibilidade ? 'Sim' : 'Não'}`
                )); 
        }
        break;
        }

        case 8:{
            const tipo = input('Digite o se deseja ver como crescente digite "crescente" caso queira ver em ordem decrescente digite "decrescente" ').toLowerCase();
            const ordenado = biblioteca.ordenarLivrosPorAno(tipo);
            if(ordenado.length===0)console.log('Não há livros para listar')
                else{
                    console.log("Livros listados em ordem");
                    ordenado.forEach(l => console.log(
                            `ID: ${l.id} | Título: ${l.titulo} - Autor: ${l.autor} - Ano: ${l.anoPublicacao} - Gênero: ${l.genero} - Disponível: ${l.disponibilidade ? 'Sim' : 'Não'}`
                
                    ));
                    
                }
        }
        case 9:{
         const disponiveis = biblioteca.listarLivrosDisponiveis(); // agora vai retornar array
    if (disponiveis.length === 0) {
        console.log('Não há livros disponíveis no momento.\n');
    } else {
        console.log("Livros disponíveis:");
        disponiveis.forEach(l => console.log(
            `ID: ${l.id} | Título: ${l.titulo} - Autor: ${l.autor} - Ano: ${l.anoPublicacao} - Gênero: ${l.genero}`
        ));
    }
    break;
        }


    case 10: {
    const id = parseInt(input('Digite o ID do livro que deseja fazer emprestimo: '));
    const nome = input('Digite seu nome: ');
    const dataDevolucao = input('Digite a data de entrega: ');

    const resultado = biblioteca.emprestarLivro(id, nome, dataDevolucao);

    console.log(resultado.sucesso ? `Livro emprestado para ${nome} até ${dataDevolucao}` : resultado.msg);
}
break;

case 11: {
    const emprestimos = biblioteca.gerarRelatorios();

    if (!emprestimos || emprestimos.length === 0) {
        console.log('Nenhum empréstimo registrado.');
        break;
    }

    console.log("---- Relatório de Empréstimos ----");
    emprestimos.forEach(l => {
        console.log(`Título: ${l.titulo}`);
        console.log(`Emprestado para: ${l.emprestadoPara}`);
        console.log(`Data do empréstimo: ${l.dataEmprestimo}`);
        console.log(`Data de devolução: ${l.dataDevolucao}`);
        console.log(`Disponível: ${l.disponibilidade ? 'Sim' : 'Não'}`);
        console.log('---------------------------');
    });
}
break;


        case 0:
            console.log("Saindo do sistema...");
            process.exit(0);

        default:
            console.log("Opção inválida. Tente novamente.\n");
    }
}
