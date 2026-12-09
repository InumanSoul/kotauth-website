import type { Translations } from './en';

// TRANSLATION: Brazilian Portuguese, machine-assisted from the approved English. Needs Anderson's
// review (everything except meta.notFound, meta.privacy and meta.terms, which are unchanged).

const pt: Translations = {
  meta: {
    home: {
      title: 'Kotauth: um login para cada cliente que você integra',
      description:
        'Identidade open source para SaaS B2B. Cada cliente ganha um workspace com seus próprios usuários, marca, domínio e login único.',
    },
    features: {
      title: 'Recursos: tudo já vem incluído',
      description: 'Uma imagem, um banco de dados. Sem edição paga, sem recursos bloqueados. Login, workspaces por cliente, segurança e APIs no Kotauth.',
    },
    security: {
      title: 'Segurança que você pode conferir',
      description: 'O Kotauth é open source. Esta página mostra o que protege seus usuários e onde erramos.',
    },
    roadmap: {
      title: 'Roadmap: o que vamos construir a seguir',
      description: 'As prioridades seguem o que as equipes B2B nos pedem. Conte o que está travando você.',
    },
    changelog: {
      title: 'Changelog: cada versão, inclusive o que quebrou',
      description: 'Cada versão do Kotauth, gerada a partir do CHANGELOG.md do repositório, para nunca se afastar do código.',
    },
    contact: {
      title: 'Contato: fale com quem constrói',
      description: 'O Kotauth é mantido pela equipe da Oriana no Paraguai. Respondemos em inglês, espanhol e português.',
    },
    notFound: {
      title: 'Página Não Encontrada | Kotauth',
      description: 'A página que você procura não existe.',
      heading: 'Página não encontrada',
      body: 'A página que você procura não existe ou foi movida.',
      backToHome: 'Voltar ao início',
    },
    privacy: {
      title: 'Política de Privacidade | Kotauth',
      description:
        'Política de privacidade do Kotauth. Usamos o OpenPanel para analytics sem cookies e que respeitam a privacidade. Nenhum dado pessoal é vendido ou compartilhado com terceiros.',
    },
    terms: {
      title: 'Termos de Serviço | Kotauth',
      description:
        'Termos de serviço do Kotauth. O Kotauth é um software de código aberto fornecido sob a Licença MIT. Revise os termos que regem o uso do site kotauth.com e dos serviços relacionados.',
    },
  },

  common: {
    skipToContent: 'Pular para o conteúdo',
    nav: {
      label: 'Principal',
      home: 'Início do Kotauth',
      features: 'Recursos',
      security: 'Segurança',
      changelog: 'Changelog',
      docs: 'Docs',
      github: 'GitHub',
      getStarted: 'Começar',
    },
    header: {
      changeLanguage: 'Mudar idioma',
      switchTheme: 'Alternar entre tema claro e escuro',
    },
    closing: {
      title: 'Dê ao seu próximo cliente o próprio login dele.',
      sub: 'Open source sob MIT · Rodando em menos de dois minutos',
      getStarted: 'Começar',
      viewOnGithub: 'Ver no GitHub',
    },
    footer: {
      taglineBefore: 'Identidade open source para SaaS B2B. Mantido pela ',
      taglineAfter: '.',
      license: 'Licença MIT',
      product: 'Produto',
      features: 'Recursos',
      security: 'Segurança',
      roadmap: 'Roadmap',
      changelog: 'Changelog',
      resources: 'Recursos',
      documentation: 'Documentação',
      apiReference: 'Referência da API',
      mcpDocs: 'Docs do MCP',
      github: 'GitHub',
      company: 'Empresa',
      contact: 'Contato',
      privacy: 'Privacidade',
      terms: 'Termos',
    },
  },

  home: {
    hero: {
      title: 'Um login para cada cliente que você integra.',
      lede: 'Identidade open source para SaaS B2B. Cada cliente ganha um workspace com seus próprios usuários, marca, domínio e login único.',
      getStarted: 'Começar',
      viewOnGithub: 'Ver no GitHub',
      note: 'Auto-hospedado e gratuito para qualquer número de usuários. Sem conta para criar.',
      shotAlt:
        'Console de administração do Kotauth, visão geral do workspace: uma lista de pendências, totais de usuários, aplicações, sessões e logins, a atividade recente e a lista de aplicações',
    },
    trust: {
      text: 'Criado e mantido pela Oriana. Cuida do login em produção em todo o ecossistema Oriana.',
    },
    start: {
      title: 'Rode com dois comandos.',
      lede: 'Ele já vem com dois workspaces de exemplo, para você comparar dois clientes lado a lado antes de escrever qualquer código.',
      copy: 'Copiar os comandos',
      copied: 'Copiado',
      quickstart: 'Ler o guia rápido →',
      needs: 'Requer Docker e Docker Compose.',
    },
    signin: {
      title: 'Começa com uma página de login para cada cliente.',
      lede: 'Cores, logo e layout são definidos no console e visualizados na página real. Cada workspace da instância tem a sua.',
      previous: 'Tela anterior',
      next: 'Próxima tela',
      slides: [
        {
          title: 'Acme Corp.',
          caption: 'Tema escuro predefinido, layout centralizado.',
          alt: 'Página de login do workspace Acme Corp: tema escuro, cartão centralizado com usuário, senha e um botão de passkey',
        },
        {
          title: 'Startup Labs.',
          caption: 'Cores próprias, layout dividido com um slogan. Mesma instância.',
          alt: 'Página de login do workspace Startup Labs: tema claro com destaque laranja, layout dividido com um painel de slogan',
        },
        {
          title: 'O editor.',
          caption: 'Defina no console, com a página real como pré-visualização.',
          alt: 'Editor de marca no console de administração, com controles de tema, níveis de contraste e uma pré-visualização da página de login real',
        },
      ],
      points: [
        { title: 'O provedor de identidade deles', body: 'Qualquer provedor OpenID Connect por workspace. SAML está no roadmap.' },
        { title: 'O diretório deles', body: 'SCIM 2.0 para usuários e grupos, com notas de configuração no console para Okta e Microsoft Entra ID.' },
        { title: 'O domínio deles', body: 'Páginas de login, o issuer e cada link enviado por email no domínio do próprio cliente.' },
      ],
    },
    more: {
      title: 'E não para no login.',
      learnMore: 'Saiba mais →',
      tiles: [
        {
          title: 'Passkeys, senhas, códigos por email',
          body: 'Uma chave por método em cada workspace, com segundo fator em todos os caminhos.',
          alt: 'Página de métodos de login com a escolha do fluxo e chaves para senha e passkey',
        },
        {
          title: 'Papéis e grupos',
          body: 'Veja quem tem acesso e por quê. Sua API lê os papéis do token.',
          alt: 'A página de um grupo com seus membros e os papéis que cada membro recebe',
        },
        {
          title: 'Log de auditoria e webhooks',
          body: 'Cada login e alteração administrativa registrados e enviados aos seus sistemas com novas tentativas.',
          alt: 'Log de auditoria com filtros e linhas de eventos de login e de tokens',
        },
        {
          title: 'Portal da conta',
          body: 'Os usuários gerenciam as próprias passkeys, app autenticador e sessões.',
          alt: 'Portal da conta no tema próprio de um workspace, na página de autenticação em dois fatores',
        },
      ],
    },
    stack: {
      title: 'Funciona com o que você já usa.',
      lede: 'Protocolos padrão, então nada na sua stack precisa de um SDK do Kotauth.',
      chips: [
        'Qualquer biblioteca OIDC',
        'OAuth 2.0',
        'SCIM 2.0',
        'Login com Google',
        'Login com GitHub',
        'Webhooks',
        'API REST',
        'MCP para Claude e Cursor',
        'Docker',
        'PostgreSQL',
        'Redis, opcional',
      ],
    },
    openSource: {
      title: 'Open source, tudo.',
      lede: 'Licença MIT, sem edição paga segurando recursos. Leia o código, abra uma issue ou envie um pull request.',
      star: 'Dar uma estrela no GitHub',
      contribute: 'Como contribuir →',
    },
  },

  features: {
    title: 'Tudo já vem incluído.',
    lede: 'Uma imagem, um banco de dados. Sem edição paga, sem recursos bloqueados.',
    sections: {
      signin: {
        title: 'Login',
        lede: 'Baseado em padrões, então qualquer cliente OIDC funciona.',
        cards: [
          { title: 'OAuth 2.0 e OpenID Connect', body: 'Authorization Code com PKCE, client credentials, rotação de refresh, introspecção, revogação e discovery.' },
          { title: 'Passkeys', body: 'Digital, rosto ou chave de segurança. Uma passkey também conta como segundo fator.' },
          { title: 'Link e código por email', body: 'Sem senha, por email, com uma validade do link que você define por workspace.' },
          { title: 'MFA e step-up', body: 'Apps autenticadores e códigos de recuperação em todos os caminhos de login, com acr_values para step-up.' },
          { title: 'Provedores sociais e OIDC', body: 'Google, GitHub ou qualquer provedor OpenID Connect, com contas criadas no primeiro login se você permitir.' },
          { title: 'Fluxo de login', body: 'Uma página só ou identificador primeiro, por usuário, email ou ambos, escolhido por workspace.' },
        ],
      },
      customer: {
        title: 'Por cliente',
        lede: 'Uma instância, muitos clientes, cada um separado.',
        shotAlt: 'Editor de marca com controles de tema, níveis de contraste e uma pré-visualização da página de login real',
        shotCaption: 'Configurações → Marca, v1.37.0 com dados de exemplo.',
        cards: [
          { title: 'Workspaces', body: 'Usuários, chaves de assinatura, políticas e log de auditoria separados para cada cliente.' },
          { title: 'Marca', body: 'Cores, layout, logo enviado e emails por workspace, visualizados na página real.' },
          { title: 'Domínio do workspace', body: 'Sirva um workspace a partir do domínio do próprio cliente.' },
          { title: 'SCIM 2.0', body: 'Provisionamento de usuários e grupos, com notas de configuração no console para Okta e Microsoft Entra ID.' },
          { title: 'Papéis e grupos', body: 'Papéis compostos e grupos aninhados, com uma visão de quem tem cada papel e por quê.' },
          { title: 'Claims do token', body: 'Claim mappers colocam atributos do usuário nos tokens.' },
          { title: 'Tela de consentimento', body: 'Os usuários aprovam os scopes que uma aplicação pede.' },
          { title: 'Portal da conta', body: 'Os usuários gerenciam as próprias passkeys, app autenticador, códigos de recuperação e sessões.' },
        ],
      },
      security: {
        title: 'Segurança',
        lede: 'Ativa por padrão.',
        cards: [
          { title: 'Criptografia em repouso', body: 'AES-256-GCM para segredos. Os backups derivam chaves com PBKDF2.' },
          { title: 'Senhas vazadas', body: 'Ative por workspace para recusar senhas comprometidas no cadastro e na redefinição.' },
          { title: 'Detecção de reuso de refresh', body: 'Um refresh token reutilizado encerra todas as sessões do usuário no workspace.' },
          { title: 'Log de auditoria', body: 'Encadeado com HMAC por workspace, então uma entrada editada ou apagada aparece.' },
          { title: 'Limite de sessões', body: 'Um teto de sessões por usuário em cada aplicação.' },
          { title: 'Personificação', body: 'Sessões de suporte auditadas que levam o claim act da RFC 8693.' },
        ],
      },
      build: {
        title: 'Construir e operar',
        lede: 'Automatizável desde o primeiro dia.',
        shotAlt: 'Um endpoint de webhook com seu estado, histórico de entregas e segredo de assinatura',
        shotCaption: 'Configurações → Webhooks → um endpoint, v1.37.0 com dados de exemplo.',
        cards: [
          { title: 'API REST', body: 'Chaves de API com scopes por workspace e um documento OpenAPI que cobre a API inteira.' },
          { title: 'Servidor MCP', body: '56 ferramentas para assistentes de IA, limitadas pelos scopes da chave de API.' },
          { title: 'Webhooks', body: 'Entregas assinadas com HMAC, com histórico, novas tentativas e rotação do segredo.' },
          { title: 'Docker', body: 'Imagem sem root e somente leitura, com migrações automáticas.' },
          { title: 'Backup e restauração', body: 'Exportação e importação criptografadas do workspace, imagens enviadas incluídas.' },
          { title: 'Escalar', body: 'Redis para sessões e limites compartilhados entre réplicas.' },
        ],
      },
    },
    notYet: {
      label: 'Ainda não:',
      text: 'SAML 2.0 e LDAP. Se um cliente precisa de algum deles neste trimestre, o Keycloak é a melhor escolha.',
      link: 'Ver o roadmap →',
    },
  },

  security: {
    title: 'Segurança que você pode conferir.',
    lede: 'O Kotauth é open source. Esta página mostra o que protege seus usuários e onde erramos.',
    protects: {
      title: 'O que protege seus usuários',
      cards: [
        { title: 'Senhas', body: 'Hash com bcrypt. Senhas vazadas podem ser recusadas por workspace.' },
        { title: 'Tokens', body: 'Access tokens de curta duração, refresh tokens rotativos e detecção de reuso.' },
        { title: 'Segundo fator', body: 'Obrigatório em todos os caminhos de login quando o workspace exige.' },
        { title: 'Separação de workspaces', body: 'Cada workspace tem seu próprio diretório e chaves RS256. Tokens são recusados fora do seu workspace.' },
        { title: 'Limites e bloqueio', body: 'Limites por IP nos endpoints de login, token, MFA e código por email, e um bloqueio de conta que você pode ativar.' },
        { title: 'Log de auditoria', body: 'Encadeado com HMAC, então uma entrada editada ou apagada aparece. Consultável pela API.' },
      ],
    },
    shipped: {
      title: 'Protegido desde a instalação',
      lede: 'O contêiner, antes de você configurar qualquer coisa.',
      rows: [
        { title: 'Sem root', body: 'Roda como UID 10001.' },
        { title: 'Sistema de arquivos somente leitura', body: 'Apenas montagens graváveis explícitas.' },
        { title: 'Sem novos privilégios', body: 'Definido nos dois arquivos compose.' },
        { title: 'Funciona offline', body: 'Desligue a verificação de atualizações em redes isoladas.' },
      ],
    },
    found: {
      title: 'O que encontramos e quando corrigimos',
      reviewTitle: 'Revisão interna de junho de 2026',
      reviewBody: '7 achados altos, todos corrigidos até a v1.16.',
      reviewLink: 'As correções no changelog →',
      fixesTitle: 'Correções de segurança no changelog',
      fixesBody: 'Cada correção tem a etiqueta Security e a versão que a traz.',
      policyTitle: 'Política de atualização',
      policyBody: 'As versões seguem o SemVer e mudanças incompatíveis são marcadas no changelog. Só a versão mais recente recebe correções, então atualize para recebê-las.',
    },
    report: {
      title: 'Relatar uma vulnerabilidade',
      lede: 'Por favor, não abra uma issue pública. Use um aviso privado no GitHub. Respondemos em até 2 dias úteis.',
      cta: 'Abrir um aviso privado',
    },
  },

  roadmap: {
    title: 'O que vamos construir a seguir.',
    lede: 'As prioridades seguem o que as equipes B2B nos pedem. Conte o que está travando você.',
    groups: [
      {
        title: 'Acabou de sair',
        note: 'Da v1.31 à v1.37.',
        items: [
          { title: 'Console de administração redesenhado', body: 'Visão geral, Diretório, Autenticação, Logs e Configurações reconstruídos em torno de cinco tipos de página.' },
          { title: 'Domínios de workspace', body: 'As páginas de login e o issuer de um cliente no próprio domínio dele.' },
          { title: 'Tela de consentimento', body: 'Os usuários aprovam os scopes que uma aplicação pede.' },
          { title: 'Identificador primeiro', body: 'Um fluxo de login que você escolhe por workspace.' },
          { title: 'Passkey como segundo fator', body: 'Com códigos de recuperação para usuários de passkey.' },
          { title: 'Envio de imagens', body: 'Logo, favicon, fundo e ícones de aplicação.' },
          { title: 'Histórico de entregas de webhooks', body: 'Páginas por endpoint com nova tentativa, eventos de teste e rotação do segredo.' },
        ],
      },
      {
        title: 'Próximos',
        note: 'Em ordem de prioridade. Nada aqui tem data.',
        items: [
          { title: 'SAML 2.0', body: 'Para clientes cujo provedor de identidade não oferece OIDC.' },
          { title: 'LDAP e Active Directory', body: 'Ler usuários e grupos de um diretório local.' },
          { title: 'Mapeamento de claims para papéis', body: 'Transformar claims do provedor de identidade em papéis e grupos.' },
          { title: 'Métricas e chart do Helm', body: 'Métricas do Prometheus e manifestos do Kubernetes.' },
          { title: 'Exportação do log de auditoria', body: 'Exportação agendada para armazenamento ou um SIEM.' },
        ],
      },
      {
        title: 'Depois',
        note: 'Avise se você precisa disso antes.',
        items: [
          { title: 'SDK tipado', body: 'Primeiro um cliente JVM, envolvendo a API REST e os fluxos OIDC.' },
          { title: 'Templates de email por workspace', body: 'Templates HTML que compartilham o tema do workspace.' },
          { title: 'Operações em massa de usuários', body: 'Pela API de administração.' },
        ],
      },
      {
        title: 'Fora do escopo',
        note: 'Para você saber com o que combinar o Kotauth.',
        items: [
          { title: 'Gerenciador de segredos', body: 'Use o Vault ou o serviço de segredos da sua nuvem.' },
          { title: 'Servidor de diretório', body: 'A sincronização com LDAP está planejada. Servir LDAP, não.' },
          { title: 'CDN ou WAF', body: 'O Kotauth espera um reverse proxy na frente.' },
        ],
      },
    ],
    say: {
      title: 'Opine sobre o que sai a seguir.',
      discussion: 'Participar da discussão',
      request: 'Pedir um recurso →',
    },
  },

  changelog: {
    title: 'Cada versão, inclusive o que quebrou.',
    lede: 'Gerado a partir do CHANGELOG.md do repositório, para nunca se afastar do código.',
    languageNote: 'As notas de versão estão em inglês.',
    current: 'Atual',
    older: 'Versões anteriores no GitHub →',
    tags: {
      Added: 'Novo',
      Changed: 'Alterado',
      Fixed: 'Corrigido',
      Security: 'Segurança',
      Removed: 'Removido',
      Breaking: 'Incompatível',
    },
  },

  contact: {
    title: 'Fale com quem constrói.',
    lede: 'O Kotauth é mantido pela equipe da Oriana no Paraguai. Respondemos em inglês, espanhol e português.',
    cards: {
      bug: { title: 'Encontrou um bug', body: 'Abra uma issue com os passos para reproduzir.', link: 'GitHub Issues →' },
      question: { title: 'Tem uma pergunta', body: 'Pergunte onde outras pessoas possam achar a resposta depois.', link: 'GitHub Discussions →' },
      security: { title: 'Relato de segurança', body: 'Por favor, relate em privado.', link: 'Como falar com a gente →' },
    },
    write: {
      title: 'Escreva para a equipe',
      lede: 'Para avaliações, ajuda com integração e parcerias. Respondemos em até 2 dias úteis.',
    },
    form: {
      name: 'Nome',
      email: 'Email de trabalho',
      topic: 'Sobre o que é?',
      topics: ['Avaliando o Kotauth para o nosso produto', 'Ajuda com integração', 'Parceria', 'Outro assunto'],
      message: 'Mensagem',
      send: 'Enviar mensagem',
      sending: 'Enviando…',
      sent: 'Obrigado. Sua mensagem está a caminho, e respondemos em até 2 dias úteis.',
      error: 'Não foi possível enviar a mensagem. Tente de novo ou abra uma discussão no GitHub.',
    },
  },
};

export default pt;
