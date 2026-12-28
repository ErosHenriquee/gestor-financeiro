# 💰 Gestor Financeiro Pessoal

Aplicação web para controle financeiro pessoal. O usuário registra receitas e despesas, classifica cada uma por categoria, data e valor, visualiza tudo em uma lista, filtra por categoria e acompanha o saldo.

O projeto é dividido em duas partes:

- **Back-end:** API REST em Java com Spring Boot, que salva os dados no MongoDB.
- **Front-end:** aplicação em Angular, que consome a API.

## Funcionalidades

- Cadastrar movimentações (receitas e despesas) com descrição, valor, tipo, categoria e data
- Listar todas as movimentações
- Filtrar a lista por categoria
- Cores diferentes para cada categoria (receitas em verde e despesas em vermelho)
- Mostrar o saldo (soma das receitas menos a soma das despesas)
- Excluir movimentações

## Tecnologias

| Parte | Tecnologias |
|---|---|
| Back-end | Java 21, Spring Boot 4, Spring Web, Spring Data MongoDB, Lombok, Maven |
| Banco de dados | MongoDB (Atlas ou local) |
| Front-end | Angular, TypeScript, HTML e CSS |

## Estrutura do repositório

```
gestor-financeiro/
├── gestor-financeiro-backend/    # API Spring Boot
│   └── src/main/java/br/com/eros/gestor_financeiro/
│       ├── model/                # Movimentacao e TipoMovimentacao
│       ├── repository/           # acesso ao MongoDB
│       ├── service/              # regras (inclui o cálculo do saldo)
│       └── controller/           # rotas da API
└── gestor-financeiro-frontend/   # aplicação Angular
    └── src/app/
        ├── cadastrar-movimentacao/   # formulário
        ├── lista-movimentacoes/      # lista, filtro e saldo
        └── services/                 # serviço que consome a API
```

## Como rodar

### Pré-requisitos

- Java 21
- Node.js e Angular CLI (`npm install -g @angular/cli`)
- Um banco MongoDB: conta gratuita no [MongoDB Atlas](https://www.mongodb.com/atlas) ou MongoDB instalado localmente

### 1. Baixar o projeto

```bash
git clone https://github.com/ErosHenriquee/gestor-financeiro.git
cd gestor-financeiro
```

### 2. Configurar e rodar o back-end

A string de conexão com o banco **não está no repositório**, porque contém usuário e senha. Cada pessoa cria o seu arquivo local:

1. Entre em `gestor-financeiro-backend/src/main/resources/`.
2. Copie o arquivo `application-local.properties.example` e renomeie a cópia para `application-local.properties`.
3. Abra o arquivo e troque os dados de exemplo pelos seus:

```properties
spring.mongodb.uri=mongodb+srv://USUARIO:SENHA@SEU_CLUSTER.mongodb.net/gestor_financeiro?retryWrites=true&w=majority
```

Para MongoDB local, a string é `mongodb://localhost:27017/gestor_financeiro`.

Depois, rode a API:

```bash
cd gestor-financeiro-backend
./mvnw spring-boot:run
```

A API fica disponível em `http://localhost:8080`. No Windows, se o comando não for reconhecido, use `mvnw spring-boot:run`.

### 3. Rodar o front-end

Em **outro terminal**:

```bash
cd gestor-financeiro-frontend
npm install
ng serve
```

Abra `http://localhost:4200` no navegador. Deixe os dois terminais abertos: a tela só funciona com a API no ar.

## Endpoints da API

Base: `http://localhost:8080/movimentacoes`

| Método | Rota | Descrição |
|---|---|---|
| POST | `/movimentacoes` | Cria uma movimentação |
| GET | `/movimentacoes` | Lista todas |
| GET | `/movimentacoes?categoria=Lazer` | Lista filtrando por categoria |
| GET | `/movimentacoes/saldo` | Retorna o saldo (receitas − despesas) |
| PUT | `/movimentacoes/{id}` | Atualiza uma movimentação |
| DELETE | `/movimentacoes/{id}` | Exclui uma movimentação |

Exemplo de corpo para o `POST`:

```json
{
  "descricao": "Salário",
  "valor": 3000,
  "tipo": "RECEITA",
  "categoria": "Trabalho",
  "data": "2026-12-17"
}
```

O campo `tipo` aceita apenas `RECEITA` ou `DESPESA`.

## Observações

- O CORS da API está liberado para `http://localhost:4200`, o endereço do Angular em desenvolvimento.
- No Spring Boot 4, a propriedade de conexão com o MongoDB é `spring.mongodb.uri` (e não `spring.data.mongodb.uri`).
- O filtro por categoria compara o texto exato, incluindo maiúsculas e acentos.
- Nunca envie o arquivo `application-local.properties` para o GitHub. Ele já está no `.gitignore`.

## Autor

Eros Henrique Ferreira Vasconcelos — [GitHub](https://github.com/ErosHenriquee)
