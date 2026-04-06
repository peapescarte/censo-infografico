# Pescarte

Infográfico dinâmico com dados do Censo PESCARTE (2023), composto por:

- API em Flask para leitura, filtragem e agregação dos dados.
- Frontend em Angular para visualização interativa com gráficos.

## Estrutura do repositório

```text
.
├── API/   # backend Flask + arquivos de dados do censo
└── FE/    # frontend Angular
```

## Tecnologias

- Backend: Python, Flask, Flask-CORS, Pandas, OpenPyXL, Gunicorn
- Frontend: Angular 17, Angular Material, Tailwind CSS, Chart.js

## Pré-requisitos

- Python 3.10+ (recomendado)
- Node.js 18+ (recomendado)
- npm 9+ (recomendado)

## Como rodar localmente

### 1) Subir a API

```bash
cd API
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
python app.py
```

A API sobe por padrão em `http://localhost:10000`.

### 2) Subir o Frontend

Em outro terminal:

```bash
cd FE
npm install
npm start
```

O frontend sobe por padrão em `http://localhost:4200`.

## Configuração da URL da API no frontend

Atualmente, o frontend usa uma API publicada em Azure no arquivo:

`FE/src/app/core/services/data.service.ts`

Se quiser apontar para sua API local, altere:

```ts
private baseUrl = 'https://pescarte-api-bxarashqehbghsdh.eastus-01.azurewebsites.net';
```

para:

```ts
private baseUrl = 'http://localhost:10000';
```

## Endpoints da API

- `GET /` e `GET /health`: health check
- `GET /get_filters`: retorna opções de filtros (cidade, idade, cor e profissão)
- `GET /get_total_pescadores`: retorna totais de pescadores e recorte por gênero
- `GET /get_total_rendimento`: retorna médias de rendimento total e por gênero
- `GET /get_total_agua`: retorna distribuição entre pesca em água doce e salgada

Parâmetros de filtro aceitos pelos endpoints de dados:

- `cidade`
- `idade`
- `cor`
- `profissao`

Use `-1` para representar "Todos".

## Dados utilizados

- `API/CensoNew.csv`: base principal do censo
- `API/CodigosCenso.xlsx`: tabela de códigos para montar os filtros

## Scripts úteis (Frontend)

```bash
npm start   # servidor de desenvolvimento
npm run build
npm test
```

## Execução em produção (API)

Existe `Procfile` configurado para Gunicorn:

```bash
gunicorn app:app --bind 0.0.0.0:$PORT
```
