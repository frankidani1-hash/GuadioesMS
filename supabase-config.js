// Configuração do Supabase para o projeto Guardiões da Semente

// Importar o Supabase
import { createClient } from '@supabase/supabase-js'

// Configurações do Supabase (substitua pelas suas chaves reais do painel do Supabase)
const supabaseUrl = 'https://seu-projeto.supabase.co'
const supabaseKey = 'sua-chave-anonima'

// Criar cliente do Supabase
const supabase = createClient(supabaseUrl, supabaseKey)

// Exemplo de função para buscar dados da horta
async function buscarDadosHorta() {
  const { data, error } = await supabase
    .from('horta')
    .select('*')

  if (error) {
    console.error('Erro ao buscar dados da horta:', error)
    return null
  }

  return data
}

// Exemplo de função para inserir dados de plantio
async function inserirPlantio(dados) {
  const { data, error } = await supabase
    .from('plantios')
    .insert([dados])

  if (error) {
    console.error('Erro ao inserir plantio:', error)
    return null
  }

  return data
}

// Exemplo de função para buscar alunos participantes
async function buscarAlunos() {
  const { data, error } = await supabase
    .from('alunos')
    .select('*')

  if (error) {
    console.error('Erro ao buscar alunos:', error)
    return null
  }

  return data
}

// Exportar funções e cliente para uso em outros arquivos
export { supabase, buscarDadosHorta, inserirPlantio, buscarAlunos }

// Para usar no navegador, você pode adicionar ao HTML:
// <script type="module" src="supabase-config.js"></script>