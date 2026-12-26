# Calculadora de impressão 3D

Calcula o custo e o preço de venda de peças impressas em 3D. Aplicação estática em React, sem login, backend ou banco de dados.

## Cálculo

| Item | Fórmula |
| --- | --- |
| Filamento | preço por kg × gramas ÷ 1000 |
| Impressão (energia) | horas de impressão × energia por hora |
| Mão de obra | horas de trabalho × valor da hora |
| Embalagem | valor informado |
| Preço de venda | custo total + percentual de ganho (padrão 100%) |

## Comandos

```bash
npm install
npm run dev      # desenvolvimento
npm test         # testes do cálculo
npm run build    # gera a pasta dist/, pronta para qualquer hospedagem estática
```

## Onde alterar

- Filamentos e preços: `src/domain/filaments.ts`
- Regra de cálculo: `src/domain/pricing.ts`
- Valores iniciais dos campos: `INITIAL_FORM` em `src/App.tsx`

## Deploy na DigitalOcean (App Platform)

A configuração está em `.do/app.yaml`. Cada push na `main` roda os testes, gera o build e publica. Se um teste falhar, a versão anterior continua no ar.

Pelo painel, crie um app do tipo **Static Site** a partir deste repositório com:

| Campo | Valor |
| --- | --- |
| Branch | `main` |
| Build command | `npm ci --include=dev && npm test && npm run build` |
| Output directory | `dist` |

Pela linha de comando: `doctl apps create --spec .do/app.yaml`
