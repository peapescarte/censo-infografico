import os
from flask import Flask, jsonify, request
from flask_cors import CORS
import pandas as pd
import chardet


app = Flask(__name__)
CORS(app)  # Habilita CORS para todas as rotas

# Detectar a codificação do arquivo Excel
with open('CensoNew.csv', 'rb') as f:
    result = chardet.detect(f.read())
encoding = result['encoding']

# Carregar o arquivo CSV com a codificação detectada, ignorando linhas com erros
df = pd.read_csv('CensoNew.csv', encoding=encoding, on_bad_lines='skip')

@app.route('/')
def healthCheckRoot():
    return "OK"

@app.route('/health')
def healthCheck():
    return "OK"

@app.route('/get_total_pescadores', methods=['GET'])
def totalPescadores():
    cidade = request.args.get('cidade')
    idade = request.args.get('idade')
    cor = request.args.get('cor')
    profissao = request.args.get('profissao')

    # Filtrar os dados com base nos parâmetros fornecidos
    filtered_df = df
    if cidade and cidade != '-1':
        filtered_df = filtered_df[filtered_df['RD.0'] == int(cidade)]
    if idade and idade != '-1':
        filtered_df = filtered_df[filtered_df['CF.5.0.1'] == int(idade)]
    if cor and cor != '-1':
        filtered_df = filtered_df[filtered_df['CF.6'] == int(cor)]
    if profissao and profissao != '-1':
        filtered_df = filtered_df[filtered_df['CF.27'] == int(profissao)]

    count_vivem_pesca = filtered_df['CF.26'].value_counts().get(1, 0)
    total_pescadores = filtered_df['CF.25'].value_counts().get(1, 0)
    
    mulheres_pescadoras = filtered_df[(filtered_df['CF.25'] == 1) & (filtered_df['CF.4'] == 2)].shape[0]
    homens_pescadores = filtered_df[(filtered_df['CF.25'] == 1) & (filtered_df['CF.4'] == 1)].shape[0]
    
    return jsonify({
        'countVivemDaPesca': int(count_vivem_pesca),
        'countTotalPescadores': int(total_pescadores),
        'countMulheresPescadoras': int(mulheres_pescadoras),
        'countHomensPescadores': int(homens_pescadores)
    })

@app.route('/get_total_rendimento', methods=['GET'])
def rendimentoMensal():
    cidade = request.args.get('cidade')
    idade = request.args.get('idade')
    cor = request.args.get('cor')
    profissao = request.args.get('profissao')

    # Filtrar os dados com base nos parâmetros fornecidos
    filtered_df = df
    if cidade and cidade != '-1':
        filtered_df = filtered_df[filtered_df['RD.0'] == int(cidade)]
    if idade and idade != '-1':
        filtered_df = filtered_df[filtered_df['CF.5.0.1'] == int(idade)]
    if cor and cor != '-1':
        filtered_df = filtered_df[filtered_df['CF.6'] == int(cor)]
    if profissao and profissao != '-1':
        filtered_df = filtered_df[filtered_df['CF.27'] == int(profissao)]

    # Converter a coluna CF.28 para numérico, forçando erros para NaN
    filtered_df['CF.28'] = pd.to_numeric(filtered_df['CF.28'], errors='coerce')
    
    # Filtrar valores maiores que 0
    total_rendimento = filtered_df[(filtered_df['CF.25'] == 1) & (filtered_df['CF.28'] > 0)]['CF.28'].mean()
    rendimento_mulheres = filtered_df[(filtered_df['CF.25'] == 1) & (filtered_df['CF.4'] == 2) & (filtered_df['CF.28'] > 0)]['CF.28'].mean()
    rendimento_homens = filtered_df[(filtered_df['CF.25'] == 1) & (filtered_df['CF.4'] == 1) & (filtered_df['CF.28'] > 0)]['CF.28'].mean()
    
    # Substituir NaN por 0
    total_rendimento = 0 if pd.isna(total_rendimento) else total_rendimento
    rendimento_mulheres = 0 if pd.isna(rendimento_mulheres) else rendimento_mulheres
    rendimento_homens = 0 if pd.isna(rendimento_homens) else rendimento_homens
    
    return jsonify({
        'mediaTotalRendimento': float(total_rendimento),
        'mediaRendimentoMulheres': float(rendimento_mulheres),
        'mediaRendimentoHomens': float(rendimento_homens)
    })

@app.route('/get_total_agua', methods=['GET'])
def totalAgua():
    cidade = request.args.get('cidade')
    idade = request.args.get('idade')
    cor = request.args.get('cor')
    profissao = request.args.get('profissao')

    # Filtrar os dados com base nos parâmetros fornecidos
    filtered_df = df
    if cidade and cidade != '-1':
        filtered_df = filtered_df[filtered_df['RD.0'] == int(cidade)]
    if idade and idade != '-1':
        filtered_df = filtered_df[filtered_df['CF.5.0.1'] == int(idade)]
    if cor and cor != '-1':
        filtered_df = filtered_df[filtered_df['CF.6'] == int(cor)]
    if profissao and profissao != '-1':
        filtered_df = filtered_df[filtered_df['CF.27'] == int(profissao)]

    # Contar valores de água salgada
    agua_salgada = filtered_df['CAP.1'].isin([1, 2, 6, 7]).sum()
    
    # Contar valores de água doce
    agua_doce = filtered_df['CAP.1'].isin([3, 4, 5]).sum()
    
    return jsonify({
        'countAguaSalgada': int(agua_salgada),
        'countAguaDoce': int(agua_doce)
    })

def extrair_dado(df, start_row, end_row):
    # Filtra as linhas que têm valores nas colunas de ID e nome (índice 1 e 2)
    filtered_data = df.iloc[start_row:end_row].dropna(subset=[df.columns[1], df.columns[2]])
    
    # Mapeia para obter objetos com ID e nome
    result = filtered_data.apply(lambda row: {'id': row[df.columns[1]], 'label': row[df.columns[2]]}, axis=1).tolist()
    
    # Adiciona a opção "todos" com id -1 no início da lista
    result.insert(0, {'id': '-1', 'label': 'Todos'})
    
    return result

@app.route('/get_filters', methods=['GET'])
def getFilters():
    file_name = 'CodigosCenso.xlsx'
    df_sheet0 = pd.read_excel(file_name, sheet_name=0, usecols='A:C')
    df_sheet1 = pd.read_excel(file_name, sheet_name=1, usecols='A:C')
    
    filtros = {
        'cidades': {
            'filtroLabel': 'cidade',
            'codigo': 'RD.0',
            'valores': extrair_dado(df_sheet0, 95, 106),  # A96:C106 / Código correspondente da coluna das cidades
        },
        'idades': {
            'filtroLabel': 'idade',
            'codigo': 'CF.5.0.1',
            'valores': extrair_dado(df_sheet1, 111, 121),  # A112:C121 / Código correspondente à coluna das idades
        },
        'cor': {
            'filtroLabel': 'cor',
            'codigo': 'CF.6',
            'valores': extrair_dado(df_sheet1, 125, 130),  # A126:C130 / Código correspondente à coluna das cores
        },
        'profissao': {
            'filtroLabel': 'profissao',
            'codigo': 'CF.27',
            'valores': extrair_dado(df_sheet1, 450, 464)  # A451:C464 / Código correspondente à coluna das profissões
        },
    }
    
    response = jsonify(filtros)
    response.headers['Content-Type'] = 'application/json; charset=utf-8'
    return response

if __name__ == "__main__":
    port = int(os.environ.get("PORT", 10000))  # Obter a porta da variável de ambiente, usar 8000 localmente
    print(f'Starting the application on port {port}...')
    app.run(host="0.0.0.0", port=port)