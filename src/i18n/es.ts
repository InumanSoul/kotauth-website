import type { Translations } from './en';

// TRANSLATION: Spanish, machine-assisted from the approved English. Needs Anderson's review
// (everything except meta.notFound, meta.privacy and meta.terms, which are unchanged).

const es: Translations = {
  meta: {
    home: {
      title: 'Kotauth: un inicio de sesión para cada cliente que sumas',
      description:
        'Identidad open source para SaaS B2B. Cada cliente recibe un workspace con sus propios usuarios, marca, dominio e inicio de sesión único.',
    },
    features: {
      title: 'Funciones: todo viene incluido',
      description: 'Una imagen, una base de datos. Sin edición paga, sin funciones bloqueadas. Inicio de sesión, workspaces por cliente, seguridad y APIs en Kotauth.',
    },
    security: {
      title: 'Seguridad que puedes comprobar',
      description: 'Kotauth es open source. Esta página detalla qué protege a tus usuarios y en qué nos equivocamos.',
    },
    roadmap: {
      title: 'Hoja de ruta: lo que construimos a continuación',
      description: 'Las prioridades siguen lo que nos piden los equipos B2B. Cuéntanos qué te está frenando.',
    },
    changelog: {
      title: 'Historial de cambios: cada versión, incluido lo que se rompió',
      description: 'Cada versión de Kotauth, generada a partir de CHANGELOG.md en el repositorio, para que nunca se aleje del código.',
    },
    contact: {
      title: 'Contacto: habla con quienes lo construyen',
      description: 'Kotauth lo mantiene el equipo de Oriana en Paraguay. Respondemos en inglés, español y portugués.',
    },
    notFound: {
      title: 'Página No Encontrada | Kotauth',
      description: 'La página que buscas no existe.',
      heading: 'Página no encontrada',
      body: 'La página que buscas no existe o fue movida.',
      backToHome: 'Volver al inicio',
    },
    privacy: {
      title: 'Política de Privacidad | Kotauth',
      description:
        'Política de privacidad de Kotauth. Usamos OpenPanel para analíticas sin cookies y respetuosas con la privacidad. No se venden ni comparten datos personales con terceros.',
    },
    terms: {
      title: 'Términos de Servicio | Kotauth',
      description:
        'Términos de servicio de Kotauth. Kotauth es software de código abierto bajo la Licencia MIT. Revisa los términos que rigen el uso del sitio web kotauth.com y servicios relacionados.',
    },
  },

  common: {
    skipToContent: 'Ir al contenido',
    nav: {
      label: 'Principal',
      home: 'Inicio de Kotauth',
      features: 'Funciones',
      security: 'Seguridad',
      changelog: 'Cambios',
      docs: 'Docs',
      github: 'GitHub',
      getStarted: 'Empezar',
    },
    header: {
      changeLanguage: 'Cambiar idioma',
      switchTheme: 'Cambiar entre tema claro y oscuro',
    },
    closing: {
      title: 'Dale a tu próximo cliente su propio inicio de sesión.',
      sub: 'Open source bajo MIT · Funcionando en menos de dos minutos',
      getStarted: 'Empezar',
      viewOnGithub: 'Ver en GitHub',
    },
    footer: {
      taglineBefore: 'Identidad open source para SaaS B2B. Mantenido por ',
      taglineAfter: '.',
      license: 'Licencia MIT',
      product: 'Producto',
      features: 'Funciones',
      security: 'Seguridad',
      roadmap: 'Hoja de ruta',
      changelog: 'Historial de cambios',
      resources: 'Recursos',
      documentation: 'Documentación',
      apiReference: 'Referencia de la API',
      mcpDocs: 'Docs de MCP',
      github: 'GitHub',
      company: 'Empresa',
      contact: 'Contacto',
      privacy: 'Privacidad',
      terms: 'Términos',
    },
  },

  home: {
    hero: {
      title: 'Un inicio de sesión para cada cliente que sumas.',
      lede: 'Identidad open source para SaaS B2B. Cada cliente recibe un workspace con sus propios usuarios, marca, dominio e inicio de sesión único.',
      getStarted: 'Empezar',
      viewOnGithub: 'Ver en GitHub',
      note: 'Autoalojado y gratis con cualquier cantidad de usuarios. Sin cuentas que crear.',
      shotAlt:
        'Consola de administración de Kotauth, resumen del workspace: una lista de pendientes, totales de usuarios, aplicaciones, sesiones e inicios de sesión, la actividad reciente y la lista de aplicaciones',
    },
    trust: {
      text: 'Creado y mantenido por Oriana. Gestiona el inicio de sesión en producción en todo el ecosistema Oriana.',
    },
    start: {
      title: 'Ejecútalo con dos comandos.',
      lede: 'Arranca con dos workspaces de ejemplo, para que compares dos clientes lado a lado antes de escribir código.',
      copy: 'Copiar los comandos',
      copied: 'Copiado',
      quickstart: 'Leer la guía rápida →',
      needs: 'Requiere Docker y Docker Compose.',
    },
    signin: {
      title: 'Empieza con una página de inicio de sesión para cada cliente.',
      lede: 'Los colores, el logo y el diseño se configuran en la consola y se previsualizan en la página real. Cada workspace de la instancia tiene la suya.',
      previous: 'Pantalla anterior',
      next: 'Pantalla siguiente',
      slides: [
        {
          title: 'Acme Corp.',
          caption: 'Tema oscuro predefinido, diseño centrado.',
          alt: 'Página de inicio de sesión del workspace Acme Corp: tema oscuro, tarjeta centrada con usuario, contraseña y un botón de passkey',
        },
        {
          title: 'Startup Labs.',
          caption: 'Sus propios colores, diseño dividido con un eslogan. La misma instancia.',
          alt: 'Página de inicio de sesión del workspace Startup Labs: tema claro con acento naranja, diseño dividido con un panel de eslogan',
        },
        {
          title: 'El editor.',
          caption: 'Se configura en la consola, con la página real como vista previa.',
          alt: 'Editor de marca en la consola de administración, con controles del tema, niveles de contraste y una vista previa de la página de inicio de sesión real',
        },
      ],
      points: [
        { title: 'Su proveedor de identidad', body: 'Cualquier proveedor OpenID Connect por workspace. SAML está en la hoja de ruta.' },
        { title: 'Su directorio', body: 'SCIM 2.0 para usuarios y grupos, con notas de configuración en la consola para Okta y Microsoft Entra ID.' },
        { title: 'Su dominio', body: 'Las páginas de inicio de sesión, el issuer y cada enlace enviado por email en el dominio propio del cliente.' },
      ],
    },
    more: {
      title: 'Y no termina en el inicio de sesión.',
      learnMore: 'Más información →',
      tiles: [
        {
          title: 'Passkeys, contraseñas, códigos por email',
          body: 'Un interruptor por método en cada workspace, con segundo factor en cada camino.',
          alt: 'Página de métodos de inicio de sesión con la elección del flujo e interruptores para contraseña y passkey',
        },
        {
          title: 'Roles y grupos',
          body: 'Mira quién tiene acceso y por qué. Tu API lee los roles del token.',
          alt: 'La página de un grupo con sus miembros y los roles que recibe cada miembro',
        },
        {
          title: 'Registro de auditoría y webhooks',
          body: 'Cada inicio de sesión y cambio administrativo queda registrado y se envía a tus sistemas con reintentos.',
          alt: 'Registro de auditoría con filtros y filas de eventos de inicio de sesión y de tokens',
        },
        {
          title: 'Portal de cuenta',
          body: 'Los usuarios gestionan sus propias passkeys, app de autenticación y sesiones.',
          alt: 'Portal de cuenta con el tema propio de un workspace, en la página de autenticación en dos pasos',
        },
      ],
    },
    stack: {
      title: 'Funciona con lo que ya usas.',
      lede: 'Protocolos estándar, así que nada en tu stack necesita un SDK de Kotauth.',
      chips: [
        'Cualquier librería OIDC',
        'OAuth 2.0',
        'SCIM 2.0',
        'Inicio con Google',
        'Inicio con GitHub',
        'Webhooks',
        'API REST',
        'MCP para Claude y Cursor',
        'Docker',
        'PostgreSQL',
        'Redis, opcional',
      ],
    },
    openSource: {
      title: 'Open source, todo.',
      lede: 'Licencia MIT, sin una edición paga que se guarde funciones. Lee el código, abre un issue o envía un pull request.',
      star: 'Dar una estrella en GitHub',
      contribute: 'Cómo contribuir →',
    },
  },

  features: {
    title: 'Todo viene incluido.',
    lede: 'Una imagen, una base de datos. Sin edición paga, sin funciones bloqueadas.',
    sections: {
      signin: {
        title: 'Inicio de sesión',
        lede: 'Basado en estándares, así que cualquier cliente OIDC funciona.',
        cards: [
          { title: 'OAuth 2.0 y OpenID Connect', body: 'Authorization Code con PKCE, client credentials, rotación de refresh, introspección, revocación y discovery.' },
          { title: 'Passkeys', body: 'Huella, rostro o llave de seguridad. Una passkey también cuenta como segundo factor.' },
          { title: 'Enlace y código por email', body: 'Sin contraseña, por email, con una duración del enlace que defines por workspace.' },
          { title: 'MFA y step-up', body: 'Apps de autenticación y códigos de recuperación en cada camino de inicio de sesión, con acr_values para step-up.' },
          { title: 'Proveedores sociales y OIDC', body: 'Google, GitHub o cualquier proveedor OpenID Connect, con cuentas creadas en el primer inicio de sesión si lo permites.' },
          { title: 'Flujo de inicio de sesión', body: 'Una sola página o identificador primero, por usuario, email o ambos, elegido por workspace.' },
        ],
      },
      customer: {
        title: 'Por cliente',
        lede: 'Una instancia, muchos clientes, cada uno por separado.',
        shotAlt: 'Editor de marca con controles del tema, niveles de contraste y una vista previa de la página de inicio de sesión real',
        shotCaption: 'Ajustes → Marca, v1.37.0 con datos de ejemplo.',
        cards: [
          { title: 'Workspaces', body: 'Usuarios, claves de firma, políticas y registro de auditoría separados para cada cliente.' },
          { title: 'Marca', body: 'Colores, diseño, logo subido y emails por workspace, con vista previa en la página real.' },
          { title: 'Dominio del workspace', body: 'Sirve un workspace desde el dominio propio del cliente.' },
          { title: 'SCIM 2.0', body: 'Aprovisionamiento de usuarios y grupos, con notas de configuración en la consola para Okta y Microsoft Entra ID.' },
          { title: 'Roles y grupos', body: 'Roles compuestos y grupos anidados, con una vista de quién tiene cada rol y por qué.' },
          { title: 'Claims del token', body: 'Los claim mappers llevan atributos del usuario a los tokens.' },
          { title: 'Pantalla de consentimiento', body: 'Los usuarios aprueban los scopes que pide una aplicación.' },
          { title: 'Portal de cuenta', body: 'Los usuarios gestionan sus propias passkeys, app de autenticación, códigos de recuperación y sesiones.' },
        ],
      },
      security: {
        title: 'Seguridad',
        lede: 'Activa por defecto.',
        cards: [
          { title: 'Cifrado en reposo', body: 'AES-256-GCM para secretos. Las copias de seguridad derivan claves con PBKDF2.' },
          { title: 'Contraseñas filtradas', body: 'Actívalo por workspace para rechazar contraseñas comprometidas al registrarse y al restablecerlas.' },
          { title: 'Detección de reutilización', body: 'Un refresh token reutilizado cierra todas las sesiones del usuario en el workspace.' },
          { title: 'Registro de auditoría', body: 'Encadenado con HMAC por workspace, así se nota cualquier entrada editada o borrada.' },
          { title: 'Límite de sesiones', body: 'Un tope de sesiones por usuario en cada aplicación.' },
          { title: 'Suplantación', body: 'Sesiones de soporte auditadas que llevan el claim act de RFC 8693.' },
        ],
      },
      build: {
        title: 'Construir y operar',
        lede: 'Automatizable desde el primer día.',
        shotAlt: 'Un endpoint de webhook con su estado, historial de entregas y secreto de firma',
        shotCaption: 'Ajustes → Webhooks → un endpoint, v1.37.0 con datos de ejemplo.',
        cards: [
          { title: 'API REST', body: 'Claves de API con scopes por workspace y un documento OpenAPI que cubre toda la API.' },
          { title: 'Servidor MCP', body: '56 herramientas para asistentes de IA, limitadas por los scopes de la clave de API.' },
          { title: 'Webhooks', body: 'Entregas firmadas con HMAC, con historial, reintentos y rotación del secreto.' },
          { title: 'Docker', body: 'Imagen sin root y de solo lectura, con migraciones automáticas.' },
          { title: 'Copia de seguridad', body: 'Exportación e importación cifrada del workspace, imágenes subidas incluidas.' },
          { title: 'Escalar', body: 'Redis para sesiones y límites compartidos entre réplicas.' },
        ],
      },
    },
    notYet: {
      label: 'Todavía no:',
      text: 'SAML 2.0 y LDAP. Si un cliente necesita alguno este trimestre, Keycloak es la mejor opción.',
      link: 'Ver la hoja de ruta →',
    },
  },

  security: {
    title: 'Seguridad que puedes comprobar.',
    lede: 'Kotauth es open source. Esta página detalla qué protege a tus usuarios y en qué nos equivocamos.',
    protects: {
      title: 'Qué protege a tus usuarios',
      cards: [
        { title: 'Contraseñas', body: 'Hash con bcrypt. Las contraseñas filtradas se pueden rechazar por workspace.' },
        { title: 'Tokens', body: 'Access tokens de vida corta, refresh tokens rotativos y detección de reutilización.' },
        { title: 'Segundo factor', body: 'Obligatorio en cada camino de inicio de sesión cuando el workspace lo pide.' },
        { title: 'Separación de workspaces', body: 'Cada workspace tiene su propio directorio y claves RS256. Los tokens se rechazan fuera de su workspace.' },
        { title: 'Límites y bloqueo', body: 'Límites por IP en los endpoints de inicio de sesión, token, MFA y código por email, y un bloqueo de cuenta que puedes activar.' },
        { title: 'Registro de auditoría', body: 'Encadenado con HMAC, así se nota cualquier entrada editada o borrada. Consultable por API.' },
      ],
    },
    shipped: {
      title: 'Cerrado desde el inicio',
      lede: 'El contenedor, antes de que configures nada.',
      rows: [
        { title: 'Sin root', body: 'Se ejecuta como UID 10001.' },
        { title: 'Sistema de archivos de solo lectura', body: 'Solo montajes con escritura explícitos.' },
        { title: 'Sin nuevos privilegios', body: 'Definido en ambos archivos compose.' },
        { title: 'Funciona sin conexión', body: 'Desactiva la búsqueda de actualizaciones en redes aisladas.' },
      ],
    },
    found: {
      title: 'Qué encontramos y cuándo lo corregimos',
      reviewTitle: 'Revisión interna de junio de 2026',
      reviewBody: '7 hallazgos altos, todos corregidos en la v1.16.',
      reviewLink: 'Las correcciones en el historial →',
      fixesTitle: 'Correcciones de seguridad en el historial',
      fixesBody: 'Cada corrección lleva la etiqueta Security y la versión que la incluye.',
      policyTitle: 'Política de actualización',
      policyBody: 'Las versiones siguen SemVer y los cambios incompatibles se marcan en el historial. Solo la última versión recibe correcciones, así que actualiza para obtenerlas.',
    },
    report: {
      title: 'Reportar una vulnerabilidad',
      lede: 'Por favor, no abras un issue público. Usa un aviso privado en GitHub. Respondemos en 2 días hábiles.',
      cta: 'Abrir un aviso privado',
    },
  },

  roadmap: {
    title: 'Lo que construimos a continuación.',
    lede: 'Las prioridades siguen lo que nos piden los equipos B2B. Cuéntanos qué te está frenando.',
    groups: [
      {
        title: 'Recién lanzado',
        note: 'De la v1.31 a la v1.37.',
        items: [
          { title: 'Consola de administración rediseñada', body: 'Resumen, Directorio, Autenticación, Registros y Ajustes reconstruidos sobre cinco tipos de página.' },
          { title: 'Dominios de workspace', body: 'Las páginas de inicio de sesión y el issuer de un cliente en su propio dominio.' },
          { title: 'Pantalla de consentimiento', body: 'Los usuarios aprueban los scopes que pide una aplicación.' },
          { title: 'Identificador primero', body: 'Un flujo de inicio de sesión que eliges por workspace.' },
          { title: 'Passkey como segundo factor', body: 'Con códigos de recuperación para usuarios con passkey.' },
          { title: 'Subida de imágenes', body: 'Logo, favicon, fondo e íconos de aplicación.' },
          { title: 'Historial de entregas de webhooks', body: 'Páginas por endpoint con reintento, eventos de prueba y rotación del secreto.' },
        ],
      },
      {
        title: 'Siguiente',
        note: 'En orden de prioridad. Nada de esto tiene fecha.',
        items: [
          { title: 'SAML 2.0', body: 'Para clientes cuyo proveedor de identidad no ofrece OIDC.' },
          { title: 'LDAP y Active Directory', body: 'Leer usuarios y grupos de un directorio local.' },
          { title: 'Mapeo de claims a roles', body: 'Convertir claims del proveedor de identidad en roles y grupos.' },
          { title: 'Métricas y chart de Helm', body: 'Métricas de Prometheus y manifiestos de Kubernetes.' },
          { title: 'Exportación del registro de auditoría', body: 'Exportación programada a almacenamiento o a un SIEM.' },
        ],
      },
      {
        title: 'Más adelante',
        note: 'Avísanos si los necesitas antes.',
        items: [
          { title: 'SDK tipado', body: 'Primero un cliente JVM que envuelva la API REST y los flujos OIDC.' },
          { title: 'Plantillas de email por workspace', body: 'Plantillas HTML que comparten el tema del workspace.' },
          { title: 'Operaciones masivas de usuarios', body: 'Mediante la API de administración.' },
        ],
      },
      {
        title: 'Fuera de alcance',
        note: 'Para que sepas con qué combinar Kotauth.',
        items: [
          { title: 'Gestor de secretos', body: 'Usa Vault o el servicio de secretos de tu nube.' },
          { title: 'Servidor de directorio', body: 'La sincronización con LDAP está planeada. Servir LDAP no.' },
          { title: 'CDN o WAF', body: 'Kotauth espera un reverse proxy delante.' },
        ],
      },
    ],
    say: {
      title: 'Opina sobre lo que viene.',
      discussion: 'Unirse a la conversación',
      request: 'Pedir una función →',
    },
  },

  changelog: {
    title: 'Cada versión, incluido lo que se rompió.',
    lede: 'Generado a partir de CHANGELOG.md en el repositorio, para que nunca se aleje del código.',
    languageNote: 'Las notas de versión están en inglés.',
    current: 'Actual',
    older: 'Versiones anteriores en GitHub →',
    tags: {
      Added: 'Nuevo',
      Changed: 'Cambiado',
      Fixed: 'Corregido',
      Security: 'Seguridad',
      Removed: 'Eliminado',
      Breaking: 'Incompatible',
    },
  },

  contact: {
    title: 'Habla con quienes lo construyen.',
    lede: 'Kotauth lo mantiene el equipo de Oriana en Paraguay. Respondemos en inglés, español y portugués.',
    cards: {
      bug: { title: 'Encontraste un error', body: 'Abre un issue con los pasos para reproducirlo.', link: 'GitHub Issues →' },
      question: { title: 'Tienes una pregunta', body: 'Pregunta donde otros puedan encontrar la respuesta después.', link: 'GitHub Discussions →' },
      security: { title: 'Reporte de seguridad', body: 'Por favor, repórtalo en privado.', link: 'Cómo contactarnos →' },
    },
    write: {
      title: 'Escribe al equipo',
      lede: 'Para evaluaciones, ayuda con la integración y alianzas. Respondemos en 2 días hábiles.',
    },
    form: {
      name: 'Nombre',
      email: 'Email de trabajo',
      topic: '¿Sobre qué es?',
      topics: ['Evaluamos Kotauth para nuestro producto', 'Ayuda con la integración', 'Alianza', 'Otra cosa'],
      message: 'Mensaje',
      send: 'Enviar mensaje',
      sending: 'Enviando…',
      sent: 'Gracias. Tu mensaje está en camino y respondemos en 2 días hábiles.',
      error: 'No se pudo enviar el mensaje. Inténtalo de nuevo o abre una conversación en GitHub Discussions.',
    },
  },
};

export default es;
