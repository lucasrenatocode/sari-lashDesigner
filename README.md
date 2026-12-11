# Sari Duarte Lash — Site Wonderland

React 19 + Vite + TypeScript + GSAP. Site 100% estático: sem backend, sem banco de dados.

## Rodar
```bash
npm install
npm run dev      # desenvolvimento
npm run build    # gera dist/
```

## Deploy (Vercel)
Importe o repositório. Não há variáveis de ambiente. `vercel.json` já traz o rewrite de SPA e cabeçalhos de segurança.

## Como a ficha de anamnese funciona
1. A cliente preenche 3 etapas, com validação e aceite do consentimento.
2. Ao concluir, o site monta a ficha em texto e abre o WhatsApp da Sari (`wa.me`) com a mensagem pronta.
3. A ficha só chega à Sari quando a cliente aperta enviar. Nada é gravado em servidor.
4. O site não diagnostica nem libera procedimento: a avaliação é sempre da profissional.

### Atenção (LGPD)
As respostas são dados de saúde (sensíveis) e ficam na conversa de WhatsApp da Sari. Recomenda-se: proteger o celular (bloqueio + backup criptografado), definir prazo para apagar as fichas e revisar `/privacidade` com um advogado antes de publicar. Defina também a regra para menores de 18 (LGPD art. 14); hoje a ficha aceita de 12 a 100 anos.

## Conteúdo editável
- Técnicas e preços: `src/data/techniques.ts`
- FAQ: `src/data/faq.ts` · Cuidados: `src/data/care.ts`
- WhatsApp / Instagram: `src/config.ts` (confirmar o @ do Instagram)
