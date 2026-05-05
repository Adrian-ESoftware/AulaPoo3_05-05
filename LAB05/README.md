# Exercício 2: Sistema de Gerenciamento de Funcionários

Este projeto implementa um sistema simples de RH para gerenciar funcionários, utilizando TypeScript e conceitos de Programação Orientada a Objetos.

## Funcionalidades

- **Cadastro de Funcionários**: Permite adicionar novos colaboradores com matrícula única, nome, cargo e salário.
- **Atualização Salarial**: Permite alterar o salário de um funcionário buscando por sua matrícula.
- **Consulta de Informações**: Permite buscar e exibir os dados de um funcionário específico.

## Como Executar

### Pré-requisitos
- Node.js instalado.
- Dependências instaladas (TypeScript e ts-node).

### Passos para rodar
1. No terminal, dentro da pasta `LAB05`, instale as dependências:
   ```bash
   npm install
   ```
2. Execute o programa usando `ts-node`:
   ```bash
   npx ts-node index.ts
   ```

## Testes Realizados
O código inclui uma função `executarTestes()` que valida automaticamente:
1. O cadastro de 3 funcionários diferentes.
2. A atualização de salário de um funcionário existente.
3. O tratamento de erro ao tentar atualizar um funcionário inexistente.
4. A consulta de dados de um funcionário pela matrícula.
5. O tratamento de consulta para matrículas não cadastradas.
