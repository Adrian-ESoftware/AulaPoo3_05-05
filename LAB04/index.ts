/**
 * Exercício 1: Sistema de Gerenciamento de Biblioteca
 */

// 1. Crie uma classe Livro
class Livro {
    public codigo: number;
    public titulo: string;
    public autor: string;
    public disponivel: boolean;

    constructor(codigo: number, titulo: string, autor: string) {
        this.codigo = codigo;
        this.titulo = titulo;
        this.autor = autor;
        this.disponivel = true;
    }
}

// 2. Crie uma classe Biblioteca que gerencie os livros
class Biblioteca {
    // Propriedade privada: lista de livros disponíveis na biblioteca
    private acervo: Livro[] = [];

    // Adiciona um novo livro ao acervo
    public adicionarLivro(livro: Livro): void {
        this.acervo.push(livro);
        console.log(`Livro "${livro.titulo}" adicionado ao acervo com sucesso.`);
    }

    // Marca o livro com o código especificado como indisponível
    public registrarEmprestimo(codigo: number): void {
        const livro = this.acervo.find(l => l.codigo === codigo);

        if (!livro) {
            console.error(`Erro: Livro com código ${codigo} não encontrado no acervo.`);
            return;
        }

        if (!livro.disponivel) {
            console.error(`Erro: O livro "${livro.titulo}" já está emprestado.`);
            return;
        }

        livro.disponivel = false;
        console.log(`Empréstimo do livro "${livro.titulo}" registrado com sucesso.`);
    }

    // Retorna true se o livro estiver disponível, ou false caso contrário
    public consultarDisponibilidade(codigo: number): boolean {
        const livro = this.acervo.find(l => l.codigo === codigo);

        if (!livro) {
            console.error(`Erro na consulta: Livro com código ${codigo} não existe no acervo.`);
            return false;
        }

        return livro.disponivel;
    }
}

// 3. Implemente funções para testar o sistema
function testarSistema() {
    console.log("=== INICIANDO SISTEMA DE BIBLIOTECA ===\n");
    const minhaBiblioteca = new Biblioteca();

    // Função para cadastrar livros
    console.log("--- Cadastrando Livros ---");
    const livro1 = new Livro(1, "O Senhor dos Anéis", "J.R.R. Tolkien");
    const livro2 = new Livro(2, "1984", "George Orwell");
    const livro3 = new Livro(3, "Dom Quixote", "Miguel de Cervantes");

    minhaBiblioteca.adicionarLivro(livro1);
    minhaBiblioteca.adicionarLivro(livro2);
    minhaBiblioteca.adicionarLivro(livro3);
    console.log("\n");

    // Função para consultar disponibilidade (Antes do empréstimo)
    console.log("--- Consultando Disponibilidade ---");
    const disp1 = minhaBiblioteca.consultarDisponibilidade(1);
    console.log(`O livro "O Senhor dos Anéis" (código 1) está disponível? ${disp1 ? 'Sim' : 'Não'}`);
    console.log("\n");

    // Função para registrar empréstimo
    console.log("--- Registrando Empréstimo ---");
    minhaBiblioteca.registrarEmprestimo(1); // Emprestando com sucesso
    minhaBiblioteca.registrarEmprestimo(1); // Tentando emprestar novamente (deve falhar)
    minhaBiblioteca.registrarEmprestimo(99); // Tentando emprestar livro inexistente (deve falhar)
    console.log("\n");

    // Função para consultar disponibilidade (Após do empréstimo)
    console.log("--- Consultando Disponibilidade (Após empréstimo) ---");
    const disp2 = minhaBiblioteca.consultarDisponibilidade(1);
    console.log(`O livro "O Senhor dos Anéis" (código 1) está disponível? ${disp2 ? 'Sim' : 'Não'}`);
    console.log("\n");

    console.log("=== FIM DOS TESTES ===");
}

// Executa os testes
testarSistema();
