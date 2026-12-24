# README da API

## Pré-requisitos
- [PostgreSQL](https://www.postgresql.org/download/) 16 ou superior (testado 16)
- [NodeJS](https://nodejs.org/pt-br/download) 18 ou superior (testado 24)
- [Git](https://git-scm.com/install/)

## Instalação

1. Clone o repositório: 
    ``` bash
    git clone https://github.com/Diego-Galante/BarberHub
    ```
2. Entre na pasta do backend (barberhub_API):
    ``` bash
    cd BarberHub/barberhub_API
    ```
3. Instalar dependências do projeto:
    ``` bash
    npm install
    ```
## Configuração

1. Copie o .env.example para .env:
    - Powershell:
        ``` bash
        Copy-Item ".env.example" ".env"
        ```
    - Linux e Mac:
        ``` bash
        cp .env.example .env
        ```
2. Altere variáveis de acordo com suas credenciais:
    | Campo | O que é | Exemplo
    |---|---|---|
    | PORT  | Porta que aplicação roda |3000
    | DB_HOST | Endereço máquina que banco roda | 'localhost'
    | DB_PORT | Porta que o banco roda | 5432
    | DB_USER | Usuário dono do banco, use 'postgres' | 'postgres'
    | DB_PASSWORD | Senha, definida na abertura do PostgreSQl pela primeira vez | 
    | DB_NAME | Nome do banco a se criar | 'barberhub_dev'
    | DB_NAME_TEST | Nome do banco de teste a se criar, não precisa criar por enquanto | 'barberhub_test'

## Banco de Dados

1. Crie o banco de dados:
    ``` bash
    npx sequelize-cli db:create
    ```
2. Crie as tabelas:
    ``` bash
    npx sequelize-cli db:migrate
    ```
3. Insira os dados de exemplos:
    ``` bash
    npm run seed
    ```

## Rodando

1. Inicie o servidor:
    ``` bash
    npm run dev
    ```
2. Veja se o servidor subiu digitando no navegador o endereço e a porta configurada por você + /health. Exemplo: http://localhost:3000/health
3. Verificar se aparece {"status": "ok"} na página

## Scripts
| Script | O que faz
|---|---|
|npm run dev| Inicia o servidor no modo de desenvolvimento
|npx sequelize-cli db:migrate| Cria as tabelas do banco
|npx sequelize-cli db:migrate:undo| Desfaz a última tabela criada
|npm run seed| Adiciona dados de exemplo no banco
|npm run seed:undo| Remove os dados de exemplo do banco