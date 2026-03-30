# 🌊 Onda Finance

Aplicação web simulando um app bancário simples, desenvolvida como desafio técnico.

## 🚀 Como Rodar

```bash
# Instalar dependências
npm install

# Rodar em desenvolvimento
npm run dev
```

Acesse: `http://localhost:5173`

## 📦 Stack Utilizada

| Tecnologia            | Finalidade                   |
| --------------------- | ---------------------------- |
| React + TypeScript    | Core da aplicação            |
| Vite                  | Build e dev server           |
| Tailwind + CVA        | Estilização                  |
| Zustand               | Gerenciamento de estado      |
| React Hook Form + Zod | Validação de formulários     |
| React Router          | Navegação e rotas protegidas |
| SweetAlert2           | Feedback visual (toasts)     |

## 🎯 Decisões Técnicas

- **Zustand** para estado global (leve e simples)
- **Zod** para validação de schemas
- **Persistência** de sessão no localStorage
- **Layout responsivo** (Mobile + Desktop)
- **Componentes reutilizáveis** (Button, Input, Card)

## 🔒 Segurança - Proteção contra Vazamento de Dados

| Medida                  | Descrição                              |
| ----------------------- | -------------------------------------- |
| **HTTPS Obrigatório**   | Todas as comunicações criptografadas   |
| **Validação de Inputs** | Zod schema em todos os formulários     |
| **Session Expiration**  | Token expira após inatividade          |
| **Dados Sensíveis**     | Nunca armazenar senhas no localStorage |

## 📱 Funcionalidades

- ✅ Login com persistência de sessão
- ✅ Dashboard com saldo e transações
- ✅ Transferência com validação em tempo real
- ✅ Feedback visual com SweetAlert2 Toast
- ✅ Layout responsivo (Mobile/Desktop)

## 🔮 Melhorias Futuras

- [ ] Autenticação 2FA
- [ ] Biometria para login
- [ ] Exportar extrato em PDF
- [ ] Dark mode
- [ ] Gráficos de gastos

## 📄 Licença

MIT

---

**Desenvolvido para o desafio JobZ Talentos** 🚀
