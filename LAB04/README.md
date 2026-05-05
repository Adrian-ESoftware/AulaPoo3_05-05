# Atividades de POO - TypeScript

Este projeto contém as implementações das atividades práticas de Programação Orientada a Objetos com TypeScript.

## Requisitos

- [Node.js](https://nodejs.org/) instalado.
- TypeScript e ts-node instalados (via `npm install`).

## Instalação

1. Abra o terminal na pasta do projeto.
2. Instale as dependências executando o comando:
   ```bash
   npm install
   ```

---

## Exercício 1: Sistema de Gerenciamento de Biblioteca

Este exercício simula o gerenciamento de um acervo de biblioteca, permitindo cadastrar livros, registrar empréstimos e consultar a disponibilidade.

### Como Executar (Ex. 1)

```bash
npx ts-node index.ts
```

### Testes Realizados (Ex. 1)
- **Cadastro:** Instancia 3 livros e adiciona ao acervo.
- **Empréstimo e Consulta:** Registra o empréstimo, testa tentativa de emprestar livros que já estão emprestados e tenta emprestar um código que não existe.

---

## Exercício 2: Sistema de Gerenciamento de Funcionários

Este exercício simula o setor de Recursos Humanos de uma empresa, permitindo gerenciar o cadastro de funcionários, atualização de seus salários e consulta por matrícula.

### Como Executar (Ex. 2)

```bash
npx ts-node exercicio2.ts
```

### Testes Realizados (Ex. 2)
- **Cadastro:** Instancia 3 funcionários com matrícula, nome, cargo e salário.
- **Atualização de Salário:** Atualiza com sucesso o salário de um funcionário válido e testa o tratamento de erros ao tentar atualizar o salário de uma matrícula inexistente.
- **Consulta:** Utiliza o método de buscar o funcionário usando o tipo de retorno `Funcionario | undefined`, tratando quando o mesmo é achado ou não.
