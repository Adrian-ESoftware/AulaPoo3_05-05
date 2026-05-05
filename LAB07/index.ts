/**
 * Exercício 4: Sistema de Gestão de Tarefas
 * 
 * Este programa permite gerenciar tarefas de diferentes projetos,
 * controlando seu status e permitindo filtragem por projeto.
 */

// 1. Classe Tarefa: Representa uma unidade de trabalho
class Tarefa {
    // Propriedades com modificador public para acesso externo
    public id: number;
    public descricao: string;
    public status: string;
    public projeto: string;

    // Construtor que inicializa todas as propriedades
    constructor(id: number, descricao: string, status: string, projeto: string) {
        this.id = id;
        this.descricao = descricao;
        this.status = status;
        this.projeto = projeto;
    }
}

// 2. Classe GestorTarefas: Gerencia o ciclo de vida das tarefas
class GestorTarefas {
    // Propriedade privada: lista de tarefas protegida (encapsulamento)
    private tarefas: Tarefa[] = [];

    // Método: Adiciona uma nova tarefa ao sistema
    public adicionarTarefa(tarefa: Tarefa): void {
        this.tarefas.push(tarefa);
        console.log(`Tarefa "${tarefa.descricao}" adicionada ao projeto ${tarefa.projeto}.`);
    }

    // Método: Atualiza o status de uma tarefa buscando pelo ID
    public atualizarStatus(id: number, novoStatus: string): void {
        const tarefa = this.tarefas.find(t => t.id === id);

        if (tarefa) {
            const statusAntigo = tarefa.status;
            tarefa.status = novoStatus;
            console.log(`Status da tarefa ID ${id} atualizado de "${statusAntigo}" para "${novoStatus}".`);
        } else {
            // Tratamento de erro: ID não encontrado
            console.error(`Erro: Tarefa com ID ${id} não encontrada no sistema.`);
        }
    }

    // Método: Retorna todas as tarefas de um projeto específico
    public consultarTarefasPorProjeto(projeto: string): Tarefa[] {
        const tarefasFiltradas = this.tarefas.filter(t => t.projeto === projeto);
        
        if (tarefasFiltradas.length === 0) {
            console.warn(`Aviso: Nenhuma tarefa encontrada para o projeto "${projeto}".`);
        }
        
        return tarefasFiltradas;
    }
}

// 3. Funções para testar o sistema de gestão de tarefas
function executarTestesGestao() {
    console.log("=== SISTEMA DE GESTÃO DE TAREFAS - INICIANDO TESTES ===\n");
    const gestor = new GestorTarefas();

    // Tarefa: Criar pelo menos três instâncias de Tarefa e adicionar ao sistema
    const t1 = new Tarefa(1, "Criar protótipo de UI", "Pendente", "App Mobile");
    const t2 = new Tarefa(2, "Configurar Banco de Dados", "Em Andamento", "E-commerce");
    const t3 = new Tarefa(3, "Implementar Login", "Pendente", "App Mobile");

    gestor.adicionarTarefa(t1);
    gestor.adicionarTarefa(t2);
    gestor.adicionarTarefa(t3);

    console.log("\n--- Atualizando Status ---");
    // Tarefa: Atualizar o status de uma das tarefas existentes
    gestor.atualizarStatus(1, "Concluída");
    
    // Teste de erro: tentar atualizar ID inexistente
    gestor.atualizarStatus(99, "Concluída");

    console.log("\n--- Consultando Tarefas por Projeto ---");
    // Tarefa: Consultar tarefas de um projeto específico e imprimir
    const projetoBusca = "App Mobile";
    const tarefasDoProjeto = gestor.consultarTarefasPorProjeto(projetoBusca);

    console.log(`Tarefas do projeto "${projetoBusca}":`);
    tarefasDoProjeto.forEach(t => {
        console.log(`- ID: ${t.id} | Descrição: ${t.descricao} | Status: ${t.status}`);
    });

    console.log("\n=== TESTES FINALIZADOS ===");
}

// Executar os testes
executarTestesGestao();
