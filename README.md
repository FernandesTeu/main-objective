# Minha casa

PWA que acende uma luz da casa a cada aporte, de 2027 a agosto de 2032. A barra mede só os aportes; a meta de cada ano é a soma deles, com correção anual. Funciona sem internet e guarda os dados no aparelho (`localStorage`, cifrados pelo PIN). Com login, sincroniza com o Firestore. Nenhum valor pessoal fica no código.

## Publicar
- **GitHub Pages:** em Settings > Pages, escolha a fonte "GitHub Actions". Cada push na `main` publica a pasta `app/`.
- **Netlify:** arraste a pasta `app/` para https://app.netlify.com/drop.

## Instalar no iPhone
Abra o endereço no Safari, toque em Compartilhar e em Adicionar à Tela de Início. Abra sempre pelo ícone.

## Atualizar
Edite `app/index.html`, mude `VERSAO_APP` e publique. Quem estiver com a versão antiga vê o aviso "Atualizar agora". O app busca a versão nova quando abre com internet. Ao trocar ícones ou fonte, mude `VERSAO` em `app/sw.js`.

## Histórias e extras
Cada ano tem um tema em `TEMA` (casa, jardim, vida, futuro, balões, mudança), com um desenho por mês. A cena acumula o que foi marcado nos anos anteriores; `SO` lista os itens que só aparecem no próprio ano e `MOVE` ajusta posições. Aportes extras ficam em `anos[ano].ext` e contam na barra do ano.

## Nuvem
Firebase por REST, sem SDK. A `apiKey` é pública; quem protege é o login (e-mail/senha) com `firestore.rules`. Estrutura: `usuarios/{uid}/app/estado` e `usuarios/{uid}/relatorios/{AAAA-MM}`, cada um com um campo `json`. Se aparelho e nuvem mudarem ao mesmo tempo, o app pergunta quais dados ficam. Nunca crie nem publique chave de conta de serviço.

## Carteira
A aba importa um `.json` por mês (`tipo: "relatorio-carteira"`, `mes`, `data`, `total`, `classes[{n,v,alvo}]`, `ativos[{n,c,v,var}]`, `rent12`, `cdi12`, `ipca12`, `pontos`, `fontes`, `aporte{ano,itens[{n,m,r}]}`, em que `m` e `r` são os pesos da divisão do aporte mensal e dos reforços). Não coloque esses arquivos no repositório.

## PIN
O PIN não é gravado. Ele gera uma chave (PBKDF2-SHA-256, 600 mil iterações, sal aleatório) que cifra os dados com AES-GCM. PIN errado não decifra. Após 5 erros, há uma espera crescente. Sem o PIN, só um backup recupera os dados.

## Dados
Use Ajustes e backup para exportar e importar um `.json`. Apagar o ícone apaga os dados. Não coloque o backup no repositório.
