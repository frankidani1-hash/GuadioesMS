# Guardiões da Semente 🌱

Website do projeto Guardiões da Semente - EE Floriana Lopes, Dourados-MS

## 🚀 Tecnologias Utilizadas

- **HTML5** - Estrutura do site
- **Tailwind CSS** - Estilização responsiva
- **Supabase** - Backend e banco de dados
- **JavaScript** - Interatividade

## 📦 Instalação e Configuração

### 1. Pré-requisitos

- Node.js (v16 ou superior)
- Git
- Conta no GitHub
- Conta no Supabase

### 2. Clonagem do Repositório

```bash
git clone https://github.com/SEU_USERNAME/guardioes-da-semente.git
cd guardioes-da-semente
```

### 3. Instalação das Dependências

```bash
npm install
```

### 4. Configuração do Supabase

1. Acesse [supabase.com](https://supabase.com) e crie um novo projeto
2. No painel do projeto, vá em **Settings > API**
3. Copie a **URL do projeto** e a **chave anônima**
4. Abra o arquivo `supabase-config.js`
5. Substitua:
   ```javascript
   const supabaseUrl = 'https://seu-projeto.supabase.co'
   const supabaseKey = 'sua-chave-anonima'
   ```
   Pelas suas chaves reais

### 5. Estrutura do Banco de Dados

Crie as seguintes tabelas no Supabase:

#### Tabela: `horta`
```sql
CREATE TABLE horta (
  id SERIAL PRIMARY KEY,
  nome_planta VARCHAR(255) NOT NULL,
  data_plantio DATE,
  data_colheita DATE,
  quantidade INTEGER,
  responsavel VARCHAR(255),
  observacoes TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);
```

#### Tabela: `alunos`
```sql
CREATE TABLE alunos (
  id SERIAL PRIMARY KEY,
  nome VARCHAR(255) NOT NULL,
  turma VARCHAR(50),
  email VARCHAR(255),
  ativo BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT NOW()
);
```

#### Tabela: `plantios`
```sql
CREATE TABLE plantios (
  id SERIAL PRIMARY KEY,
  aluno_id INTEGER REFERENCES alunos(id),
  planta_id INTEGER REFERENCES horta(id),
  data_plantio DATE,
  quantidade INTEGER,
  observacoes TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);
```

## 🏃‍♂️ Como Executar

### Desenvolvimento Local

```bash
npm run dev
```

Acesse: `http://localhost:3000`

### Produção

```bash
npm run start
```

## 📁 Estrutura do Projeto

```
guardioes-da-semente/
├── index.html          # Página principal
├── logos.css           # Estilos dos logos
├── supabase-config.js  # Configuração do Supabase
├── package.json        # Dependências
├── assets/             # Logos e imagens
│   ├── Sicredi.jpeg
│   ├── Prefeitura.jpeg
│   ├── Senar.jpeg
│   ├── Sanesul.jpeg
│   └── Unigran.jpeg
└── .vscode/            # Configurações do VS Code
```

## 🌐 Deploy no Supabase

1. Faça push do código para o GitHub
2. No painel do Supabase, vá em **Deploy**
3. Conecte seu repositório GitHub
4. Configure o deploy automático
5. Seu site ficará disponível em: `https://xxxxx.supabase.co`

## 📝 Funcionalidades

- ✅ Carrossel de logos dos apoiadores
- ✅ Design responsivo
- ✅ Integração com Supabase
- 🚧 Sistema de gamificação (em breve)
- 🚧 Mapa GPS das plantas (em breve)
- 🚧 Área administrativa (em breve)

## 🤝 Contribuição

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/nova-feature`)
3. Commit suas mudanças (`git commit -am 'Adiciona nova feature'`)
4. Push para a branch (`git push origin feature/nova-feature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

## 👥 Equipe

- **Desenvolvimento:** bia_m
- **Projeto Educacional:** EE Floriana Lopes
- **Localização:** Dourados, MS - Brasil

---

**Guardiões da Semente** - Cultivando o nosso amanhã! 🌱