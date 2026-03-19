from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
import re
from datetime import date

app = FastAPI(title="Bot Financeiro - Integração Telegram")

# ==========================================
# MODELOS DE DADOS (Pydantic)
# ==========================================
class TelegramChat(BaseModel):
    id: int

class TelegramMessage(BaseModel):
    message_id: int
    text: str
    date: int
    chat: TelegramChat

class TelegramUpdate(BaseModel):
    update_id: int
    message: TelegramMessage

# Configuração (Para produção puxar do .env)
TELEGRAM_TOKEN = "MEU_TOKEN_TELEGRAM"

# ==========================================
# FUNÇÕES DE LÓGICA DE NEGÓCIO
# ==========================================
def process_gasto_command(text: str, user_id: int) -> str:
    """
    Processa o comando no formato: /gasto [valor] [local/descrição] [pagamento]
    Exemplo: '/gasto 45.50 Padaria Central nubank_credito'
    """
    if not text.startswith("/gasto"):
        return "⚠️ Comando não reconhecido.\nUso correto: `/gasto [valor] [local] [pagamento]`"
    
    # Remover a string "/gasto "
    content = text[7:].strip()
    
    # Regex para capturar: Valor Decimal (1 ou mais), Descrição (qualquer coisa), Método Pagto (última palavra alfanumérica)
    # Ex: (45,50) (Padaria Central do João) (nubank_credito)
    pattern = r"^([\d\,\.]+)\s+(.+)\s+([\w\_]+)$"
    match = re.match(pattern, content)
    
    if not match:
        return "⚠️ Formato incorreto!\nExemplo: `/gasto 45.50 Padaria pix`"
    
    amount_str, description, payment_method = match.groups()
    
    try:
        # Trocar vírgula por ponto para parse Float corretamente (cenário BR)
        amount = float(amount_str.replace(',', '.'))
    except ValueError:
        return "⚠️ Valor inválido! Use apenas números."
    
    # ---------------------------------------------------------
    # TODO: Inserir no Banco de Dados (ex: SQLAlchemy + Postgres)
    # transaction = Transaction(
    #     user_id=user_id,
    #     amount=-amount, # Negativo pois é um gasto
    #     description=description.strip(),
    #     payment_method=payment_method.upper(),
    #     date=date.today()
    # )
    # db.add(transaction)
    # db.commit()
    # ---------------------------------------------------------

    # Resposta de confirmação para o Telegram
    return f"✅ **Gasto Registrado!**\n\n💰 **Valor**: R$ {amount:.2f}\n📍 **Local**: {description.strip()}\n💳 **Pagamento**: {payment_method.upper()}\n📅 **Data**: {date.today().strftime('%d/%m/%Y')}"

# ==========================================
# ROTAS DA API
# ==========================================
@app.post("/webhook/telegram")
async def telegram_webhook(update: TelegramUpdate):
    """
    Endpoint principal que o Telegram irá dar 'POST' a cada nova mensagem enviada ao Bot.
    """
    try:
        message_text = update.message.text
        chat_id = update.message.chat.id
        
        # Simula a extração de ID de usuário interno associado ao chat_id do Telegram
        user_id = 1 
        
        # Processamento e Resposta
        response_text = process_gasto_command(message_text, user_id)
        
        # TODO: Para enviar de fato de volta pro app do telegram:
        # url = f"https://api.telegram.org/bot{TELEGRAM_TOKEN}/sendMessage"
        # payload = {"chat_id": chat_id, "text": response_text, "parse_mode": "Markdown"}
        # requests.post(url, json=payload)
        
        # Retorno HTTP rápido (Boa prática para webhooks)
        return {"status": "success", "reply": response_text}

    except Exception as e:
        print(f"Erro processando webhook: {e}")
        raise HTTPException(status_code=500, detail="Erro interno no servidor do bot.")

@app.get("/")
def health_check():
    return {"status": "ok", "service": "Finance API + Bot webhook running!"}
