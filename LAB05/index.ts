/**
 * Exercício 2: Sistema de Gerenciamento de Funcionários
 * 
 * Este programa gerencia o cadastro e salários de colaboradores de uma empresa,
 * aplicando conceitos de encapsulamento e tipagem estática do TypeScript.
 */

// 1. Classe Funcionario: Define os atributos básicos de um empregado
class Funcionario {
    // Propriedades com modificador public conforme solicitado
    public matricula: number;
    public nome: string;
    public cargo: string;
    public salario: number;

    // Construtor para inicializar as propriedades da classe
    constructor(matricula: number, nome: string, cargo: string, salario: number) {
        this.matricula = matricula;
        this.nome = nome;
        this.cargo = cargo;
        this.salario = salario;
    }
}

// 2. Classe Empresa: Gerencia a lista de funcionários
class Empresa {
    // Propriedade privada: encapsula o array para segurança dos dados
    private funcionarios: Funcionario[] = [];

    // Método: Adiciona um novo funcionário à empresa
    public adicionarFuncionario(funcionario: Funcionario): void {
        this.funcionarios.push(funcionario);
        console.log(`Funcionário ${funcionario.nome} cadastrado com sucesso.`);
    }

    // Método: Atualiza o salário buscando pela matrícula
    public atualizarSalario(matricula: number, novoSalario: number): void {
        // Localiza o funcionário no array
        const funcionario = this.funcionarios.find(f => f.matricula === matricula);

        if (funcionario) {
            // Se encontrado, atualiza o salário
            funcionario.salario = novoSalario;
            console.log(`Salário do funcionário ${funcionario.nome} atualizado para R$ ${novoSalario.toFixed(2)}`);
        } else {
            // Tratamento de erro: matrícula não encontrada
            console.error(`Erro: Funcionário com matrícula ${matricula} não encontrado.`);
        }
    }

    // Método: Retorna os dados de um funcionário específico ou undefined
    public consultarFuncionario(matricula: number): Funcionario | undefined {
        return this.funcionarios.find(f => f.matricula === matricula);
    }
}

// 3. Funções para testar o sistema de gerenciamento
function executarTestesRH() {
    console.log("=== SISTEMA DE RH - INICIANDO TESTES ===\n");
    const minhaEmpresa = new Empresa();

    // Tarefa: Cadastrar pelo menos três funcionários
    const f1 = new Funcionario(101, "Alice Silva", "Desenvolvedora Frontend", 4500.00);
    const f2 = new Funcionario(102, "Bruno Costa", "Gerente de Projetos", 8200.00);
    const f3 = new Funcionario(103, "Carla Souza", "Designer UX", 5100.00);

    minhaEmpresa.adicionarFuncionario(f1);
    minhaEmpresa.adicionarFuncionario(f2);
    minhaEmpresa.adicionarFuncionario(f3);

    console.log("\n--- Atualizando Salário ---");
    // Tarefa: Atualizar salário de um funcionário existente
    minhaEmpresa.atualizarSalario(101, 5000.00);
    
    // Teste de erro: matrícula inexistente
    minhaEmpresa.atualizarSalario(999, 1000.00);

    console.log("\n--- Consultando Funcionário ---");
    // Tarefa: Consultar funcionário e imprimir informações
    const funcConsultado = minhaEmpresa.consultarFuncionario(102);
    
    if (funcConsultado) {
        console.log("Informações do Funcionário:");
        console.log(`- Matrícula: ${funcConsultado.matricula}`);
        console.log(`- Nome: ${funcConsultado.nome}`);
        console.log(`- Cargo: ${funcConsultado.cargo}`);
        console.log(`- Salário: R$ ${funcConsultado.salario.toFixed(2)}`);
    }

    console.log("\n=== TESTES FINALIZADOS ===");
}

// Executar os testes
executarTestesRH();