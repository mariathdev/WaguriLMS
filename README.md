<h1 align="center">
  <img src="docs/images/banner.svg" width="100%" alt="Waguri LMS">
</h1>

<p align="center">
  <strong>Gerencie treinamentos de várias organizações, cada uma com seus cursos, participantes e identidade visual.</strong>
</p>

<p align="center">
  <a href="#primeiros-passos">Primeiros passos</a> ·
  <a href="#interface">Interface</a> ·
  <a href="#arquitetura">Arquitetura</a> ·
  <a href="#guias">Guias</a> ·
  <a href="#referências">Referências</a>
</p>

O aluno pode pausar uma aula no computador e retomá-la no celular. O instrutor acompanha até onde a turma avançou, e o gestor identifica quem ainda precisa concluir o treinamento antes do prazo.

[![Painel do aluno no tema escuro com a aula atual, o progresso em quatro cursos e um curso concluído](docs/images/dashboard.webp)](docs/images/dashboard.webp)

<details>
<summary>Como retomar uma aula</summary>

Quando o aluno volta alguns minutos no vídeo para rever um trecho, o sistema preserva o ponto mais avançado que ele já alcançou.

[Regras de progresso](packages/core/src/courses/progress-update.ts) · [Testes da posição de reprodução](apps/backend/src/courses/progress-position.test.ts)

</details>

## Primeiros passos

| Objetivo | Por onde começar |
| --- | --- |
| Explorar a interface com dados fictícios | [Executar a demonstração local](#demonstração-local) com Node.js 22 ou superior. |
| Entrar como aluno, instrutor, gestor ou administrador | [Instalar com Docker](docs/operator-guide.md#local-installation) e [criar as contas de demonstração](docs/operator-guide.md#demo-accounts). |
| Oferecer treinamentos à sua organização | [Implantar a plataforma](docs/DEPLOY.md) e [configurar o domínio e a identidade visual](WHITELABEL.md). |

### Demonstração local

```bash
git clone https://github.com/mariathdev/WaguriLMS.git
cd WaguriLMS
npm ci
npm run preview
npm run serve
```

Abra o [painel do aluno](http://localhost:4173/dashboard.html), selecione **Continuar aula** e expanda um módulo para consultar as aulas. No [editor do instrutor](http://localhost:4173/editor.html), confira como o mesmo curso está organizado. Para parar o servidor, pressione Ctrl+C.

A demonstração usa dados fictícios e os estilos da aplicação para gerar 21 páginas sem banco de dados. Use a instalação com Docker para testar autenticação, envio de arquivos, correção de provas e validação de certificados.

## Interface

As capturas mostram um curso de desenvolvimento web com dados de exemplo. Selecione uma imagem para ampliá-la.

| Encontrar um curso | Retomar um módulo |
| :--- | :--- |
| [![Catálogo com busca, filtros e percentuais de conclusão](docs/images/catalog.webp)](docs/images/catalog.webp) | [![Módulos do curso e aulas de JavaScript concluídas](docs/images/course.webp)](docs/images/course.webp) |
| **Preparar um curso** | **Acompanhar o progresso da equipe** |
| [![Edição do resumo, dos módulos e da ordem das aulas](docs/images/editor.webp)](docs/images/editor.webp) | [![Matrículas e conclusões na unidade do gestor](docs/images/team.webp)](docs/images/team.webp) |

### No celular

| Retomar uma aula | Seguir uma trilha | Conferir conquistas |
| :--- | :--- | :--- |
| [![Aula atual e progresso do aluno](docs/images/dashboard-mobile.webp)](docs/images/dashboard-mobile.webp) | [![Trilha com pré-requisitos dos cursos](docs/images/tracks-mobile.webp)](docs/images/tracks-mobile.webp) | [![Distintivos e progresso até o próximo nível](docs/images/rewards-mobile.webp)](docs/images/rewards-mobile.webp) |

## Como funciona o treinamento

- **Alunos** salvam cursos, seguem trilhas e retomam a última aula. Ao concluir as aulas, podem fazer a prova do curso.
- **Instrutores** publicam aulas, corrigem respostas discursivas e decidem se autorizam uma nova tentativa.
- **Gestores** acompanham as pessoas e os resultados dos cursos de sua unidade. [Administradores](docs/images/admin.webp) gerenciam perfis, planos de treinamento e relatórios de toda a organização.

Quando alguém consulta um certificado em `/validar`, a plataforma verifica novamente a matrícula, a conclusão do curso e a nota mínima.
[Entenda os critérios de conclusão e validação](docs/operator-guide.md#how-progress-is-measured)

## Configuração

Uma instalação pode atender a várias organizações. O domínio de acesso determina qual delas aparece na tela de entrada. Siga o [guia de personalização](WHITELABEL.md) para configurar os logotipos dos temas claro e escuro, a cor principal e o remetente de e-mail de cada cliente.

Se já tiver materiais de treinamento, consulte o [guia de importação e autenticação](docs/operator-guide.md#interoperability). A plataforma oferece suporte a SCORM, H5P e xAPI.

## Arquitetura

O Next.js serve a interface em React e as rotas HTTP. O backend gerencia sessões, armazenamento e integrações. O pacote central define as regras de progresso, notas e acesso. O PostgreSQL guarda os registros, e um serviço compatível com S3 armazena os arquivos.

[Camadas da aplicação](docs/operator-guide.md#architecture) · [Isolamento entre organizações](docs/operator-guide.md#multi-tenant-from-the-schema-up) · [Implantação](docs/operator-guide.md#deploying)

## Testes

```bash
npm test             # Núcleo, backend e frontend
npm run test:a11y    # Contraste nos dois temas e verificações estáticas de acessibilidade
npm run typecheck    # Tipos nos três pacotes
npm run build        # Compilação para produção
```

Consulte as [verificações de qualidade](docs/operator-guide.md#quality) para validar as prévias, testar no navegador e conferir o banco de dados.

## Guias

| Assunto | Guias |
| --- | --- |
| Configuração | [Instalação local](docs/operator-guide.md#local-installation) · [Contas de demonstração](docs/operator-guide.md#demo-accounts) · [Comandos](docs/operator-guide.md#command-reference) |
| Treinamento | [Perfis](docs/operator-guide.md#roles) · [Progresso e certificados](docs/operator-guide.md#how-progress-is-measured) · [Integrações](docs/operator-guide.md#interoperability) |
| Operação | [Identidade visual](WHITELABEL.md) · [Implantação](docs/DEPLOY.md) · [Política de segurança](SECURITY.md) |
| Desenvolvimento | [Arquitetura](docs/operator-guide.md#architecture) · [Como contribuir](CONTRIBUTING.md) |

## Referências

- A [licença](LICENSE.md) descreve o uso interno, a oferta de serviços comerciais e a transição para a Apache 2.0.
- A fonte [Inter](apps/frontend/public/fonts/OFL.txt) acompanha o projeto sob a licença SIL Open Font License.

<p align="center"><a href="https://waguri.dev/"><img src="docs/brand/waguri-mark.svg" alt="" width="17" height="19"></a> &nbsp;<sub>Desenvolvido por <a href="https://waguri.dev/">Waguri.dev</a></sub></p>
