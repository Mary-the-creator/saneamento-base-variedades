# Saneamento de base de marcas e variedades

Script com simulação para corrigir nomes, unir duplicados e preservar referências.

**Área:** Qualidade de dados

![Protótipo](tela.png)

## Problema
Cadastro com grafias diferentes e registros repetidos para a mesma variedade.

## Solução
- Modo simulação (dry run) antes de gravar
- Comparação sem diferenciar acento, caixa ou espaços
- Mantém o registro mais usado e reaponta referências, inclusive variáveis de catálogo
- Relatório do que seria corrigido e excluído

## Como funciona
```mermaid
flowchart LR
  L[Ler] --> N[Normalizar] --> G[Agrupar] --> R[Reapontar referências] --> X[Excluir duplicados]
```

## Tecnologias
Background Script · GlideRecord · sys_dictionary · GlideAggregate

## Neste repositório
- `prototipo.html`: protótipo navegável no navegador (baixe e abra)
- `normalizar.js`: trecho resumido da técnica

> Projeto desenvolvido na Agro Amazônia. Telas recriadas para portfólio no padrão visual do ConectAA, com dados fictícios; trechos de código, quando há, foram reescritos e resumidos e não são o código de produção.
