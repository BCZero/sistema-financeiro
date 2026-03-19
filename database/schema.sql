-- ==========================================
-- SCHEMA SQL: SISTEMA DE GESTÃO FINANCEIRA
-- Banco de Dados: PostgreSQL
-- ==========================================

-- 1. Tabela de Usuários (Autenticação Simples)
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. Tabela de Contas e Cartões
-- 'type' pode ser 'CHECKING' (Corrente), 'SAVINGS' (Poupança) ou 'CREDIT_CARD' (Cartão de Crédito)
CREATE TABLE accounts (
    id SERIAL PRIMARY KEY,
    user_id INT REFERENCES users(id) ON DELETE CASCADE,
    name VARCHAR(100) NOT NULL, -- Ex: Nubank, Itaú, Carteira
    type VARCHAR(50) NOT NULL, 
    closing_day INT, -- Dia de fechamento da fatura (apenas para cartões)
    due_day INT,     -- Dia de vencimento da fatura/conta
    balance DECIMAL(12, 2) DEFAULT 0.00,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 3. Tabela de Categorias
-- 'type' pode ser 'INCOME' (Receita) ou 'EXPENSE' (Despesa)
-- 'expense_type' categoriza o custo em 'FIXED', 'VARIABLE' ou 'EXTRAORDINARY'
CREATE TABLE categories (
    id SERIAL PRIMARY KEY,
    user_id INT REFERENCES users(id) ON DELETE CASCADE,
    name VARCHAR(100) NOT NULL,
    type VARCHAR(50) NOT NULL, 
    expense_type VARCHAR(50), 
    monthly_budget DECIMAL(12, 2) DEFAULT 0.00, -- Orçamento mensal planejado
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 4. Tabela de Transações / Lançamentos
CREATE TABLE transactions (
    id SERIAL PRIMARY KEY,
    user_id INT REFERENCES users(id) ON DELETE CASCADE,
    account_id INT REFERENCES accounts(id),
    category_id INT REFERENCES categories(id),
    amount DECIMAL(12, 2) NOT NULL, -- Valores reais (positivos para receita, negativos para despesa)
    date DATE NOT NULL,
    description TEXT NOT NULL,
    payment_method VARCHAR(50) NOT NULL, -- Ex: 'PIX', 'CREDIT', 'DEBIT', 'CASH'
    is_installment BOOLEAN DEFAULT FALSE,
    installment_number INT,
    total_installments INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Índices de Otimização (Para Dashboards e Buscas Rápidas)
CREATE INDEX idx_transactions_user_date ON transactions(user_id, date);
CREATE INDEX idx_transactions_account ON transactions(account_id);
CREATE INDEX idx_transactions_category ON transactions(category_id);
