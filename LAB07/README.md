# Exercício 4: Sistema de Gestão de Tarefas

Este projeto implementa um gestor de tarefas para equipes de desenvolvimento, utilizando TypeScript e Programação Orientada a Objetos.

## Funcionalidades

- **Cadastro de Tarefas**: Permite adicionar tarefas vinculadas a projetos específicos.
- **Atualização de Status**: Permite mudar o estado de uma tarefa (Pendente, Em Andamento, Concluída) através de seu ID único.
- **Filtro por Projeto**: Permite listar todas as tarefas que pertencem a um projeto específico.

## Como Executar

### Pré-requisitos
- Node.js instalado.
- Dependências instaladas na pasta `LAB07`.

### Passos para rodar
1. No terminal, dentro da pasta `LAB07`, instale as dependências:
   ```bash
   npm install
   ```
2. Execute o programa:
   ```bash
   npx ts-node index.ts
   ```

## Testes Realizados
O arquivo `index.ts` realiza os seguintes testes:
1. Adição de 3 tarefas divididas em dois projetos ("App Mobile" e "E-commerce").
2. Atualização de status da tarefa ID 1 de "Pendente" para "Concluída".
3. Validação de erro ao tentar atualizar uma tarefa com ID inexistente (ID 99).
4. Consulta e listagem de todas as tarefas vinculadas ao projeto "App Mobile".
