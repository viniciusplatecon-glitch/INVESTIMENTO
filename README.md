# Comparativo de Investimentos

Simulador interativo comparando **Poupança**, **Tesouro Selic**, **CDI (100%)** e **CDB** para aportes mensais recorrentes, com desconto automático do Imposto de Renda regressivo sobre os produtos tributados.

## O que ele faz

- Você define o **aporte mensal** e o **prazo** (em meses).
- Você pode ajustar a **taxa mensal** de cada produto (já vem preenchido com valores de mercado aproximados).
- O simulador calcula, mês a mês, o valor líquido acumulado de cada produto — já descontando o IR regressivo (22,5% → 15%, conforme o tempo de cada aporte).
- Mostra o resultado em gráficos de pizza (capital investido vs. rendimento líquido) para cada produto.

## Rodando localmente

Pré-requisito: [Node.js](https://nodejs.org/) instalado (versão 18 ou superior).

```bash
npm install
npm run dev
```

Isso abre o projeto em `http://localhost:5173`.

## Publicando no GitHub

```bash
git init
git add .
git commit -m "Simulador de investimentos"
git branch -M main
git remote add origin https://github.com/SEU_USUARIO/comparativo-investimentos.git
git push -u origin main
```

(Troque `SEU_USUARIO` pelo seu usuário do GitHub, depois de criar o repositório vazio por lá.)

## Publicando online (opcional)

Depois de subir pro GitHub, dá pra publicar de graça em serviços como [Vercel](https://vercel.com) ou [Netlify](https://netlify.com) — basta conectar o repositório e usar:

- **Build command:** `npm run build`
- **Output directory:** `dist`

## Ajustando as taxas no futuro

As taxas de CDI, Selic e poupança mudam com o tempo (seguem decisões do Copom). Edite os valores padrão diretamente no início do componente `src/InvestmentComparator.jsx`, nas linhas dos `useState` (`poupancaRate`, `selicRate`, `cdiRate`, `cdbRate`) — ou simplesmente ajuste pela interface, já que os campos são editáveis.

## Aviso

Esse simulador é uma ferramenta educacional para planejamento pessoal. Rentabilidades passadas não garantem rentabilidades futuras, e não substitui orientação de um profissional de investimentos.
