# Projeto-integrado-cognosis

`gamificação` `aprendizagem` `educação` `mapa interativo` `UFC` `Sistemas e Mídias Digitais`
 
---
 
## Índice
 
1. [Sobre](#sobre)
2. [Imagens e Vídeos Ilustrativos](#imagens-e-vídeos-ilustrativos)
3. [Equipe](#equipe)
4. [Tecnologias](#tecnologias)
5. [Licença](#licença)
6. [Como Rodar](#como-rodar)
7. [Requisitos Funcionais](#requisitos-funcionais)
8. [Link para o Relatório](#link-para-o-relatório-final)
---
 
## Sobre
 
O objetivo do nosso projeto é a modernização do site (Cognosis) estático da disciplina de Cognição e Tecnologias Digitais (curso de Sistemas e Mídias Digitais, UFC), transformando um repositório de arquivos em uma aplicação web interativa e gamificada.
 
Os conteúdos teóricos são apresentados por meio de reinos temáticos: o usuário escolhe um reino em um carrossel e explora o mapa dele, clicando em pontos de interesse para ver textos e vídeos. O acesso dos alunos matriculados é validado e registrado em uma planilha controlada pelo professor.

## Imagens e Vídeos Ilustrativos

Abaixo encontram-se algumas das telas presentes na aplicação:

 Tela de Login
<p align="center">
  <img src="img/Login.png" alt="Tela de Login" width="700">
</p>

Livro interativo
<p align="center">
  <img src="img/Livro.png" alt="Livro interativo" width="700">
</p>

Mapa da jornada
<p align="center">
  <img src="img/Mapa.png" alt="Mapa da jornada" width="700">
</p>

Missão Linha do tempo
<p align="center">
  <img src="img/L_Tempo.png" alt="Linha do tempo" width="700">
</p>


## Equipe
 
| Nome | Função |
|---|---|
| Anna Clara | Designer |
| Gustavo Marques | Gerente de projeto |
| Jonas Ferreira | Designer |
| José Eduardo | Programador |
| José Guilherme | Programador |
| Yuri Holanda | Engenheiro UX/UI |
 
## Tecnologias

Front-end:
- HTML: Utilizado para a construção do esqueleto da aplicação.
- CSS: Utilizado para estilização de todas as páginas da aplicação.
- JavaScript: Utilizado para gerar a interatividade da aplicação.
- Biblioteca Turn.JS: Utilizada para fazer um livro digital interativo.
  
Back-end:
- Google Sheets + Google Apps Script (validação de matrícula e registro de acessos)

## Licença
 
Este projeto está sob a licença GPL v3 [LICENSE](LICENSE).

Imagens, logotipos e demais materiais visuais (como os brasões da CTD e da UFC, além das artes da equipe) não são cobertos por esta licença e pertencem aos seus respectivos autores.

## Como Rodar

### Pré-requisitos
 
- Um navegador atual (Chrome, Edge, Firefox...)
- Uma das opções para servir os arquivos localmente: a extensão **Live Server** do VS Code ou [Python 3](https://www.python.org/)
- Uma conta Google, para criar a planilha usada no login (passo 2)
  
### Passo a passo
 
1. Clonar o repositório

Abra o terminal e clone o repositório do projeto:

```bash
git clone https://github.com/gustavomqrz/Projeto-integrado-cognosis
```
ou

Faça o download dos arquivos diretamente pela página do repositório no github clicando no botão verde escrito <>code e então na opção Download ZIP, assim você terá o arquivo compactado.

2. Abrir no editor

Abra a pasta raiz do projeto no seu editor de código (por exemplo, o VS Code). A estrutura principal deve exibir a pasta projeto_int1/, contendo seus diretórios.

3. Configurar o back-end (planilha de acessos - opcional)

Para habilitar o registro automático de logins e acessos dos alunos através do Google Sheets:
 
1. Crie uma nova planilha no Google Sheets com duas abas de nomes exatos:
   - `Alunos`: linha 1 com o cabeçalho (`Matrícula` e `Aluno`). A partir da linha 2, insira na coluna A a matrícula e na coluna B o nome do aluno.
   - `Acessos`: mantenha vazia, apenas com o cabeçalho na linha 1 (`Nome`, `Matrícula`, `Tipo`, `Data`, `Horário`). O script gravará cada novo acesso a partir da linha 2.
2. Na planilha, acesse **Extensões > Apps Script**, apague qualquer código padrão e cole o conteúdo do arquivo `login.gs` (localizado dentro da pasta `login/` do projeto).
3. Clique em **Implantar > Nova implantação**, selecione o tipo **App da Web** e configure **Executar como: Eu** e **Quem pode acessar: Qualquer pessoa**.
4. Copie a URL gerada pelo Google Apps Script (que termina em `/exec`) e cole-a na constante `URL_SCRIPT_LOGIN`, localizada no topo do arquivo `login/login.js`.


4. Executar a aplicação
No VS Code, acesse a pasta projeto_int1/login.
Abra o arquivo login.html.
Use a extensão Live Server do VS Code para iniciar o servidor local, clicando em Go Live.
O navegador abrirá automaticamente na página de login, permitindo realizar o acesso, assistir ao vídeo de abertura integrado e navegar pelo livro interativo, pelos reinos e pelo mapa da jornada.
   
Pronto: a aplicação estará rodando e a planilha registrará os acessos.

> **Observações:**
>  Não abra os arquivos com duplo clique. O site usa módulos JavaScript (`import`), que os navegadores bloqueiam quando a página não está hospedada em um servidor.
>  sempre que alterar o `login.gs`, publique uma **nova versão** da implantação no Apps Script para a mudança valer na URL, ou então a aplicação continuará usando o script antigo.

## Requisitos Funcionais

## Requisitos Funcionais

| Código | Requisito Funcional | Descrição | Prioridade | Estado |
| :--- | :--- | :--- | :--- | :--- |
| **RF01** | Autenticação por matrícula | Valida a matrícula informada na tela de login por meio de planilha automatizada do Google Sheets (via Google Apps Script), liberando o acesso para matrículas cadastradas pelo docente. | Alta | Implementado |
| **RF02** | Acesso como visitante | Permite que usuários sem matrícula cadastrada acessem a plataforma na modalidade de visitante. | Alta | Implementado |
| **RF03** | Registro automatizado de acessos | Registra automaticamente na planilha do Google Sheets os acessos ao site, diferenciando entradas por matrícula e como visitante. | Alta | Implementado |
| **RF04** | Encerramento de sessão (Sair) | Disponibiliza botão "Sair" nas telas principais (livro interativo e mapa da jornada) para retornar à tela de login. | Média | Implementado |
| **RF05** | Vídeo introdutório com opção de pular | Exibe vídeo de introdução antes do livro interativo com controle explícito para pular a reprodução. | Média | Implementado |
| **RF06** | Navegação em livro interativo | Apresenta livro digital com efeito de virar páginas, botões de navegação, indicador de leitura e atalho para pular direto ao mapa da jornada. | Alta | Implementado |
| **RF07** | Transição interativa para o mapa | Conduz ao mapa da jornada ao final do livro por meio de portal interativo com animação de transição. | Média | Implementado |
| **RF08** | Mapa central da jornada | Exibe mapa interativo com acesso aos quatro destinos: Missão Linha do Tempo, Reino de Walden II, Reino de Prägnanz e Reino de Orsha. | Alta | Implementado |
| **RF09** | Rastreamento de destinos visitados | Registra no navegador (`localStorage`) os destinos acessados e exibe no mapa selos de "Visitado" / "Não visitado" e contador geral. | Alta | Implementado |
| **RF10** | Missão Linha do Tempo | Disponibiliza atividade interativa baseada em linha do tempo histórica para explorar marcos e tarefas da disciplina. | Alta | Implementado |
| **RF11** | Capítulos do Reino de Walden II | Estrutura o conteúdo de Behaviorismo em capítulos sequenciais, com comparação entre condicionamento clássico e operante e esquemas de reforçamento. | Alta | Implementado |
| **RF12** | Seleção de conceitos operantes | Permite alternar entre Punição Negativa, Punição Positiva, Reforço Positivo e Reforço Negativo, exibindo o vídeo e o quadrinho correspondentes. | Média | Implementado |
| **RF13** | Carrossel de quadrinhos educativos | Fornece controles (anterior, próximo e indicadores de quadro) e contador visual para leitura sequencial das histórias em quadrinhos. | Média | Implementado |
| **RF14** | Incorporação de recursos audiovisuais | Integra vídeos explicativos externos às telas de conteúdo para apoiar o estudo dos conceitos. | Baixa | Implementado |
| **RF15** | Navegação entre salas em Prägnanz | Permite navegar entre as salas temáticas da Gestalt (Entrada, Percepção, Resolução de problemas e Exemplos e missão) via barra superior e portas. | Alta | Implementado |
| **RF16** | Laboratórios interativos da Gestalt | Disponibiliza experimentos manipuláveis, incluindo partes ao todo, alternância figura-fundo e ajuste de intervalo no simulador do fenômeno phi. | Alta | Implementado |
| **RF17** | Trilha interativa das Leis da Gestalt | Permite explorar as seis Leis da Gestalt por seletor dedicado, demonstrações visuais interativas, quadrinhos e transcrição textual. | Média | Implementado |
| **RF18** | Lâmpadas de *insight* e missão final | Contabiliza e exibe as 4 lâmpadas de *insight* conquistadas no Reino de Prägnanz, desbloqueando a conclusão da missão final. | Alta | Implementado |
| **RF19** | Exploração narrativa no Reino de Orsha | Apresenta os conteúdos da abordagem sociocultural por meio de interfaces de diálogos, vozes e etapas progressivas de mediação. | Alta | Implementado |
| **RF20** | Persistência local do progresso | Armazena localmente no navegador (`localStorage`) o estado de exploração e progresso da sessão durante a navegação entre páginas. | Alta | Implementado |

## Link para o Relatório Final

https://docs.google.com/document/d/1e3qBtxmdxjI8yMTQEbWckYufQoZUKaCx/edit?pli=1

