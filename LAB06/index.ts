/**
 * Exercício 3: Sistema de Reservas de Hotel
 * 
 * Este código gerencia reservas de quartos, permitindo registrar, 
 * cancelar e consultar o status de disponibilidade.
 */

// 1. Classe Reserva: Armazena os dados de uma reserva individual
class Reserva {
    // Propriedades públicas para que o Hotel possa acessar os dados
    public numeroQuarto: number;
    public nomeHospede: string;
    public dataEntrada: Date;
    public dataSaida: Date;

    // Construtor que inicializa todas as propriedades
    constructor(numeroQuarto: number, nomeHospede: string, dataEntrada: Date, dataSaida: Date) {
        this.numeroQuarto = numeroQuarto;
        this.nomeHospede = nomeHospede;
        this.dataEntrada = dataEntrada;
        this.dataSaida = dataSaida;
    }
}

// 2. Classe Hotel: Gerencia o conjunto de reservas
class Hotel {
    // Propriedade privada para garantir o encapsulamento do array de reservas
    private reservas: Reserva[] = [];

    // Método: Registrar nova reserva (deve receber um objeto do tipo Reserva)
    public registrarReserva(reserva: Reserva): void {
        this.reservas.push(reserva);
        console.log(`Reserva registrada para ${reserva.nomeHospede} no quarto ${reserva.numeroQuarto}.`);
    }

    // Método: Cancelar reserva (remove pelo número do quarto)
    public cancelarReserva(numeroQuarto: number): void {
        const index = this.reservas.findIndex(r => r.numeroQuarto === numeroQuarto);
        
        if (index !== -1) {
            // Remove a reserva e armazena o objeto removido para feedback
            const [removida] = this.reservas.splice(index, 1);
            if (removida) {
                console.log(`Reserva do quarto ${numeroQuarto} (Hóspede: ${removida.nomeHospede}) foi cancelada.`);
            }
        } else {
            // Tratamento de erro: tentativa de cancelar reserva inexistente
            console.error(`Erro: Não foi encontrada nenhuma reserva ativa para o quarto ${numeroQuarto}.`);
        }
    }

    // Método: Consultar status (Retorna obrigatoriamente uma string conforme o enunciado)
    public consultarStatusQuarto(numeroQuarto: number): string {
        const encontrada = this.reservas.some(r => r.numeroQuarto === numeroQuarto);
        return encontrada ? "Reservado" : "Disponível";
    }

    // Método auxiliar para facilitar a visualização nos testes
    public listarReservas(): void {
        console.log("\n--- Mapa de Reservas Atuais ---");
        if (this.reservas.length === 0) {
            console.log("Nenhuma reserva ativa.");
        } else {
            this.reservas.forEach(r => {
                console.log(`Quarto ${r.numeroQuarto}: ${r.nomeHospede} [${r.dataEntrada.toLocaleDateString()} - ${r.dataSaida.toLocaleDateString()}]`);
            });
        }
    }
}

// 3. Funções para testar o sistema
function executarTestesHotel() {
    console.log("=== INICIANDO TESTES DO SISTEMA DE HOTEL ===\n");
    const meuHotel = new Hotel();

    // Tarefa: Criar pelo menos duas instâncias de Reserva e registrar
    const reserva1 = new Reserva(101, "Alice Oliveira", new Date("2024-06-10"), new Date("2024-06-15"));
    const reserva2 = new Reserva(202, "Bruno Souza", new Date("2024-07-01"), new Date("2024-07-05"));

    meuHotel.registrarReserva(reserva1);
    meuHotel.registrarReserva(reserva2);

    // Consulta de status inicial
    console.log(`Status do Quarto 101: ${meuHotel.consultarStatusQuarto(101)}`);
    console.log(`Status do Quarto 303 (Vazio): ${meuHotel.consultarStatusQuarto(303)}`);

    meuHotel.listarReservas();

    console.log("\n--- Realizando Cancelamento ---");
    // Tarefa: Cancelar a reserva de um dos quartos
    meuHotel.cancelarReserva(101);

    // Tarefa: Consultar status após cancelamento e imprimir
    console.log(`Status do Quarto 101 após cancelamento: ${meuHotel.consultarStatusQuarto(101)}`);

    // Teste de erro: tentar cancelar quarto que não existe ou já foi cancelado
    meuHotel.cancelarReserva(101);

    meuHotel.listarReservas();
    console.log("\n=== TESTES FINALIZADOS ===");
}

// Executar os testes
executarTestesHotel();