# Minha casa 2027

PWA que acende uma luz da casa a cada aporte do ano. Funciona sem internet e guarda os dados só no aparelho (`localStorage`). Nenhum valor pessoal fica no código.

## Publicar
- **GitHub Pages:** em Settings > Pages, escolha a fonte "GitHub Actions". Cada push na `main` publica a pasta `app/`.
- **Netlify:** arraste a pasta `app/` para https://app.netlify.com/drop.

## Instalar no iPhone
Abra o endereço no Safari, toque em Compartilhar e em Adicionar à Tela de Início. Abra sempre pelo ícone.

## Atualizar
Edite `app/index.html` e publique. O app busca a versão nova quando abre com internet. Ao trocar ícones ou fonte, mude `VERSAO` em `app/sw.js`.

## Dados
Use Ajustes e backup para exportar e importar um `.json`. Apagar o ícone apaga os dados. Não coloque o backup no repositório.
