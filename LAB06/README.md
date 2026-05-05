# Exercício 3: Sistema de Reservas de Hotel

Este projeto implementa um sistema de gerenciamento de reservas para um hotel, utilizando TypeScript e Programação Orientada a Objetos.

## Funcionalidades

- **Registro de Reservas**: Permite cadastrar novas reservas contendo o número do quarto, nome do hóspede e as datas de entrada e saída.
- **Cancelamento de Reservas**: Permite remover uma reserva ativa através do número do quarto.
- **Consulta de Status**: Informa se um quarto específico está "Reservado" ou "Disponível".

## Como Executar

### Pré-requisitos
- Node.js instalado.
- TypeScript e ts-node configurados na pasta.

### Passos para rodar
1. No terminal, dentro da pasta `LAB06`, instale as dependências:
   ```bash
   npm install
   ```
2. Execute o programa:
   ```bash
   npx ts-node index.ts
   ```

## Testes Realizados
O arquivo `index.ts` executa automaticamente os seguintes testes:
1. Registro de duas reservas distintas (Quartos 101 e 202).
2. Consulta de status de quartos ocupados e vagos.
3. Cancelamento de uma reserva existente.
4. Verificação da mudança de status do quarto após o cancelamento.
5. Tratamento de erro ao tentar cancelar uma reserva para um quarto que não possui reserva ativa.
