// =============================================================
//  CONTENIDO DEL PORTAFOLIO (ES / EN) — edita aquí y corre: npm run build
//  🔒 Dental Network: solo método y escala técnica. Nunca cifras del negocio,
//  nombres de personas o proveedores, servidores, dominios, rutas ni capturas.
// =============================================================
const t = (es, en) => ({ es, en: en ?? es });

export const site = {
  name: 'Juan Montes Sabogal',
  short: 'Juan Montes',
  url: 'https://juanmontessabogal.github.io/',
  email: 'montessabogaljuan@icloud.com',
  linkedin: 'https://www.linkedin.com/in/juan-montes-sabogal-8b3b33260',
  github: 'https://github.com/juanmontessabogal',
  cv: { es: 'cv/Juan-Montes-Sabogal-HV-ES.pdf', en: 'cv/Juan-Montes-Sabogal-CV-EN.pdf' },
  cvPage: { es: 'cv/es.html', en: 'cv/en.html' },
};

export const home = {
  title: t('Juan Montes Sabogal — Datos, BI y software', 'Juan Montes Sabogal — Data, BI & Software'),
  description: t(
    'Portafolio de Juan Montes Sabogal: analista de datos y BI en formación (Python, SQL, Power BI), estudiante de último año de Ingeniería Informática en Bogotá. Bilingüe ES/EN.',
    'Portfolio of Juan Montes Sabogal: data and BI analyst (Python, SQL, Power BI), final-year Informatics Engineering student in Bogotá. Bilingual ES/EN.'
  ),
  kicker: t('Portafolio · Bogotá, Colombia', 'Portfolio · Bogotá, Colombia'),
  available: t('Disponible desde marzo de 2027', 'Available from March 2027'),
  lead: t(
    'Convierto datos desordenados en <em>informes confiables</em> que los equipos usan todos los días.',
    'I turn messy data into <em>reliable reporting</em> that teams use every day.'
  ),
  role: t(
    'Analista de datos y BI · Python · SQL · Power BI. Estudiante de último año de Ingeniería Informática, con énfasis en Analítica de Datos.',
    'Data & BI analyst · Python · SQL · Power BI. Final-year Informatics Engineering student with an emphasis in Data Analytics.'
  ),
  whoami: [
    { k: t('rol', 'role'), v: t('datos · BI · software', 'data · BI · software') },
    { k: t('idiomas', 'languages'), v: t('español · inglés C1', 'Spanish · English C1') },
    { k: t('base', 'based in'), v: t('Bogotá ⇄ Hershey, PA', 'Bogotá ⇄ Hershey, PA') },
    { k: t('foto', 'photo'), v: t('Miami, FL', 'Miami, FL') },
  ],
  stats: [
    { big: '2', unit: t('países', 'countries'), label: t('con informes que construyo y opero a diario: Colombia y México', 'with reporting I build and run daily: Colombia and Mexico') },
    { big: '85', unit: '%', label: t('de los clientes que abandonan, detectados por mi modelo de churn (el modelo base: 47 %)', 'of churning customers caught by my churn model (baseline: 47%)') },
    { big: 'C1', unit: '', label: t('de inglés en 4 de 5 secciones del iTEP Academic', 'English level in 4 of 5 iTEP Academic sections') },
    { big: '2', unit: t('veranos', 'summers'), label: t('en Hersheypark, EE. UU., con ascenso a sublíder de equipo', 'at Hersheypark, USA, promoted to assistant team leader') },
  ],
  stack: ['Python', 'SQL', 'Power BI', 'DAX', 'pandas', 'scikit-learn', 'FastAPI', 'Linux', 'Docker', 'GitHub Actions', 'Next.js', 'React', 'Java'],
};

export const filters = [
  { id: 'all', label: t('Todos', 'All') },
  { id: 'data', label: t('Datos y BI', 'Data & BI') },
  { id: 'ml', label: t('Machine learning', 'Machine learning') },
  { id: 'software', label: t('Software y DevOps', 'Software & DevOps') },
  { id: 'web', label: t('Web', 'Web') },
];

/* ---------------- PROYECTOS ---------------- */
export const projects = [
  {
    slug: 'informes-automaticos',
    figure: 'pipeline',
    cats: ['data', 'ml'],
    year: '2026',
    tag: t('Práctica profesional', 'Professional internship'),
    title: t('Informes diarios que se publican solos', 'Daily reports that publish themselves'),
    category: t('Datos y BI · Dental Network', 'Data & BI · Dental Network'),
    teaser: t(
      'Pasé un informe de Power BI a una aplicación web en Python que da las mismas cifras, revisa sus fuentes y se publica cada mañana.',
      'I moved a Power BI report to a Python web app that returns the same figures, checks its sources and publishes every morning.'
    ),
    stack: ['Python', 'SQL', 'Power BI · DAX', 'ETL', 'Linux'],
    sub: t(
      'Cómo pasé el informe principal de un grupo de clínicas dentales de Power BI a una aplicación web en Python: mismas cifras, fuentes validadas y publicación automática cada mañana.',
      'How I moved the main report of a dental clinic group from Power BI to a Python web app: same figures, validated sources and automatic publishing every morning.'
    ),
    meta: [
      { k: t('Rol', 'Role'), v: t('Practicante de TI – Datos e Inteligencia de Negocios', 'IT Intern – Data & Business Intelligence') },
      { k: t('Dónde', 'Where'), v: t('Dental Network · Bogotá, con operación en Colombia y México', 'Dental Network · Bogotá, operating in Colombia and Mexico') },
      { k: t('Cuándo', 'When'), v: t('ago. 2026 – feb. 2027', 'Aug 2026 – Feb 2027') },
      { k: t('Stack', 'Stack'), v: t('Python, SQL, Power BI, DAX, Linux', 'Python, SQL, Power BI, DAX, Linux') },
    ],
    confidential: t(
      'Por confidencialidad no muestro datos, capturas, cifras del negocio ni nombres internos. Los diagramas son una versión simplificada de la arquitectura.',
      'For confidentiality I don’t show data, screenshots, business figures or internal names. The diagrams are a simplified version of the architecture.'
    ),
    challenge: t(
      'Los informes de la empresa vivían en tableros de Power BI alimentados por procesos manuales o semiautomáticos, para equipos en dos países. La meta: llevarlos a una plataforma web propia, automática y verificable, <em>sin que ninguna cifra cambiara</em>.',
      'The company’s reporting lived in Power BI dashboards fed by manual or semi-automatic processes, for teams in two countries. The goal: move it to an in-house web platform that is automatic and verifiable, <em>without changing a single figure</em>.'
    ),
    did: [
      t('Reconstruí el informe principal de Power BI como una <b>aplicación web en Python</b> que recalcula sus medidas DAX y da las mismas cifras que Power BI.', 'Rebuilt the main Power BI report as a <b>Python web app</b> that recalculates its DAX measures and returns the same figures as Power BI.'),
      t('Automaticé el <b>ETL diario</b> desde varios sistemas del negocio por APIs y SQL, con controles que detienen la publicación si una fuente llega tarde o incompleta: el informe nunca sale a medias.', 'Automated the <b>daily ETL</b> from several business systems through APIs and SQL, with checks that stop publishing if a source arrives late or incomplete: the report never goes out half-done.'),
      t('Monté una <b>comparación automática diaria</b> contra el Power BI publicado, que solo avisa cuando aparece una diferencia nueva.', 'Set up an <b>automatic daily comparison</b> against the published Power BI that only alerts when a new difference appears.'),
      t('Acordé con los líderes de ambos países cómo se cuenta cada métrica y dejé cada decisión documentada, con fecha y motivo.', 'Agreed with managers in both countries how each metric is counted, and documented every decision with its date and reason.'),
      t('Llevé los informes de varias clínicas a una sola plataforma, con <b>acceso por permisos</b> y los datos de contacto de los pacientes ocultos desde el servidor.', 'Brought the reports of several clinics onto one platform, with <b>permission-based access</b> and patients’ contact details hidden at the server.'),
      t('Construí un tablero en tiempo real y un <b>pronóstico mensual con machine learning</b> (Random Forest, gradient boosting).', 'Built a real-time dashboard and a <b>monthly machine-learning forecast</b> (Random Forest, gradient boosting).'),
      t('Atendí soporte técnico: instalación de programas, problemas de red y VPN, servidores y accesos, explicando cada solución en lenguaje sencillo.', 'Handled IT support: software installation, network and VPN issues, servers and user access, explaining each fix in plain language.'),
    ],
    result: t(
      'El informe se calcula y se publica solo cada mañana con los datos hasta el día anterior, cuadra con Power BI y, si una fuente falla, <em>lo dice</em> en lugar de mostrar un número equivocado.',
      'The report is calculated and published every morning with data up to the previous day, matches Power BI and, if a source fails, <em>says so</em> instead of showing a wrong number.'
    ),
    tools: ['Python', 'pandas', 'FastAPI', 'SQL (MySQL)', 'Power BI', 'DAX', 'Power Query', 'ETL', 'REST APIs', 'OAuth', 'Linux', 'cron', 'Docker', 'scikit-learn'],
    figures: ['pipeline', 'gate', 'privacy'],
    links: [],
  },
  {
    slug: 'churn-bancario',
    figure: 'bars',
    cats: ['ml', 'data'],
    year: '2026',
    tag: t('Proyecto académico', 'Academic project'),
    title: t('Predicción de abandono de clientes bancarios', 'Bank customer churn prediction'),
    category: t('Machine learning · Universidad de La Sabana', 'Machine learning · Universidad de La Sabana'),
    teaser: t(
      'Un modelo LightGBM que detecta al 85 % de los clientes que se van, frente al 47 % del modelo base, con un tablero en Streamlit.',
      'A LightGBM model that catches 85% of the customers who leave, against 47% for the baseline, with a Streamlit dashboard.'
    ),
    stack: ['Python', 'LightGBM', 'SMOTE', 'Streamlit'],
    sub: t(
      '¿Qué clientes de un banco están a punto de irse? Un modelo que encuentra 8 de cada 10, explicado en un tablero que cualquier gerente entiende.',
      'Which bank customers are about to leave? A model that finds 8 in 10 of them, explained in a dashboard any manager can follow.'
    ),
    meta: [
      { k: t('Rol', 'Role'), v: t('Coautor (proyecto en pareja)', 'Co-author (pair project)') },
      { k: t('Equipo', 'Team'), v: 'Juan Montes Sabogal · Nicolás Almonacid Muñoz' },
      { k: t('Año', 'Year'), v: '2026' },
      { k: t('Datos', 'Data'), v: t('10.127 clientes · 23 variables', '10,127 customers · 23 variables') },
    ],
    challenge: t(
      'De 10.127 clientes, el 16 % (1.627) abandonó el banco. Con clases tan desbalanceadas, un modelo que diga «nadie se va» acierta el 84 % de las veces <em>y no sirve para nada</em>. Había que encontrar a los que se van, con tiempo para actuar.',
      'Of 10,127 customers, 16% (1,627) left the bank. With classes this imbalanced, a model that says “nobody leaves” is right 84% of the time <em>and is useless</em>. The job was to find the ones leaving, early enough to act.'
    ),
    did: [
      t('Exploré los datos y confirmé con pruebas estadísticas (Mann-Whitney U, porque los montos no siguen una distribución normal) que quienes se van gastan y transaccionan menos.', 'Explored the data and confirmed with statistical tests (Mann-Whitney U, since amounts are not normally distributed) that leavers spend and transact less.'),
      t('Quité la variable redundante (correlación > 0,99 y VIF infinito), codifiqué las categóricas y separé 80/20 manteniendo la proporción de abandono.', 'Dropped the redundant variable (correlation > 0.99, infinite VIF), encoded categoricals and split 80/20 keeping the churn ratio.'),
      t('Balanceé el entrenamiento con <b>SMOTE</b> (solo en entrenamiento, para no contaminar la prueba).', 'Balanced the training set with <b>SMOTE</b> (training only, so the test set stays clean).'),
      t('Comparé una <b>regresión logística</b> base contra <b>LightGBM</b> y elegí por recall: lo caro es no ver a quien se va.', 'Compared a <b>logistic regression</b> baseline against <b>LightGBM</b> and chose by recall: the costly error is missing a leaver.'),
      t('Presenté todo en un <b>tablero de Streamlit</b> con vista gerencial, patrones de riesgo y un simulador de cliente.', 'Presented everything in a <b>Streamlit dashboard</b> with an executive view, risk patterns and a customer simulator.'),
    ],
    result: t(
      'LightGBM detecta al <em>85 %</em> de los clientes que se van (el modelo base, al 47 %), con 87 % de precisión y sin sobreajuste: 96 % de exactitud en entrenamiento y en prueba. Lo que más pesa es el comportamiento: cuánto gasta, cuántas transacciones hace y cuántos meses pasa inactivo.',
      'LightGBM catches <em>85%</em> of leaving customers (baseline: 47%), with 87% precision and no overfitting: 96% accuracy on both train and test. Behaviour matters most: how much they spend, how many transactions they make and how many months they stay inactive.'
    ),
    tools: ['Python', 'pandas', 'NumPy', 'scikit-learn', 'LightGBM', 'imbalanced-learn (SMOTE)', 'SciPy', 'statsmodels', 'Streamlit', 'matplotlib'],
    figures: ['models', 'importance'],
    links: [{ href: 'https://github.com/juanmontessabogal/bank-customer-churn-prediction', label: t('Ver el código en GitHub', 'View code on GitHub') }],
  },
  {
    slug: 'nails-care-by-paula',
    image: 'nails-home',
    cats: ['web'],
    year: '2026',
    tag: t('Sitio en producción', 'Live website'),
    title: t('Sitio web de Nails Care by Paula', 'Nails Care by Paula website'),
    category: t('Web · Proyecto real', 'Web · Real client'),
    teaser: t(
      'Catálogo, kits y pedidos por WhatsApp para un emprendimiento de belleza, con dominio propio y SEO básico.',
      'Catalog, kits and WhatsApp ordering for a beauty business, with a custom domain and SEO basics.'
    ),
    stack: ['Next.js', 'Tailwind CSS', 'Vercel'],
    sub: t(
      'El sitio de un emprendimiento colombiano de cuidado de uñas: del catálogo al pedido por WhatsApp en pocos pasos.',
      'The website of a Colombian nail care business: from catalog to WhatsApp order in a few steps.'
    ),
    meta: [
      { k: t('Rol', 'Role'), v: t('Diseño y desarrollo', 'Design & development') },
      { k: t('Año', 'Year'), v: '2026' },
      { k: t('Stack', 'Stack'), v: 'Next.js, Tailwind CSS, Vercel' },
      { k: t('Estado', 'Status'), v: t('En línea · nailscarebypaula.com', 'Live · nailscarebypaula.com') },
    ],
    challenge: t(
      'El negocio vendía por redes sociales y WhatsApp, pero no tenía un lugar propio donde mostrar su catálogo, explicar cómo comprar y verse como una marca seria.',
      'The business sold through social media and WhatsApp, but had no place of its own to show its catalog, explain how to buy and look like a serious brand.'
    ),
    did: [
      t('Diseñé y desarrollé el sitio con <b>Next.js</b> y <b>Tailwind CSS</b>, respetando la identidad visual de la marca.', 'Designed and built the site with <b>Next.js</b> and <b>Tailwind CSS</b>, following the brand’s visual identity.'),
      t('Armé el catálogo de productos y kits con precios y tonos, y un botón de pedido directo por <b>WhatsApp</b>.', 'Built the product and kit catalog with prices and shades, plus a direct <b>WhatsApp</b> order button.'),
      t('Agregué preguntas frecuentes, términos y política de privacidad.', 'Added FAQ, terms and privacy policy pages.'),
      t('Configuré SEO básico (Open Graph, sitemap), el dominio propio y el despliegue en <b>Vercel</b>.', 'Set up SEO basics (Open Graph, sitemap), the custom domain and deployment on <b>Vercel</b>.'),
    ],
    result: t(
      'Un sitio en línea, rápido y adaptado al celular, donde la clienta ve el catálogo, elige y <em>pide en pocos pasos</em>.',
      'A fast, mobile-friendly live site where customers browse the catalog, choose and <em>order in a few steps</em>.'
    ),
    tools: ['Next.js', 'React', 'Tailwind CSS', 'Vercel', 'SEO', 'Open Graph', 'Responsive design'],
    gallery: [
      { img: 'nails-home', cap: t('Portada: propuesta de valor y llamado a la acción', 'Home: value proposition and call to action'), url: 'nailscarebypaula.com' },
      { img: 'nails-catalogo', cap: t('Kits destacados con precio, tonos y botón de compra', 'Featured kits with price, shades and buy button'), url: 'nailscarebypaula.com' },
      { img: 'nails-producto', cap: t('Producto estrella con precios por cantidad', 'Hero product with volume pricing'), url: 'nailscarebypaula.com' },
    ],
    links: [{ href: 'https://nailscarebypaula.com', label: t('Visitar el sitio', 'Visit the site') }],
  },
  {
    slug: 'gestion-inventarios',
    figure: 'arch',
    cats: ['software'],
    year: '2024',
    tag: t('Proyecto en equipo', 'Team project'),
    title: t('Sistema de gestión de inventarios', 'Inventory management system'),
    category: t('Software · Universidad de La Sabana', 'Software · Universidad de La Sabana'),
    teaser: t(
      'API REST en Spring Boot con MySQL y una app en React para productos, existencias y categorías, en Docker y con CI.',
      'Spring Boot REST API with MySQL and a React app for products, stock and categories, on Docker with CI.'
    ),
    stack: ['Java', 'Spring Boot', 'React', 'Docker'],
    sub: t(
      'Una aplicación completa para administrar productos, existencias y categorías: backend, frontend, contenedores e integración continua.',
      'A full application to manage products, stock and categories: backend, frontend, containers and continuous integration.'
    ),
    meta: [
      { k: t('Rol', 'Role'), v: t('Desarrollador full-stack', 'Full-stack developer') },
      { k: t('Equipo', 'Team'), v: 'Juan Montes Sabogal · Esteban Bernal Cortes · Camilo Arenas Ortiz' },
      { k: t('Año', 'Year'), v: '2024' },
      { k: t('Stack', 'Stack'), v: 'Java, Spring Boot 3, MySQL, React 18' },
    ],
    challenge: t(
      'Una empresa necesita saber qué tiene, cuánto le queda y dónde está cada producto, sin hojas de cálculo que se desordenan.',
      'A company needs to know what it has, how much is left and where each product belongs, without spreadsheets that fall apart.'
    ),
    did: [
      t('Construimos una <b>API REST</b> con Spring Boot 3 (Web, Data JPA) sobre MySQL, con H2 para las pruebas.', 'Built a <b>REST API</b> with Spring Boot 3 (Web, Data JPA) on MySQL, with H2 for tests.'),
      t('Desarrollamos la app en <b>React 18</b>: crear, editar, eliminar y buscar productos, controlar existencias y gestionar categorías.', 'Developed the <b>React 18</b> app: create, edit, delete and search products, track stock and manage categories.'),
      t('Empaquetamos todo con <b>Docker</b> y configuramos la base de datos por variables de entorno, sin contraseñas en el código.', 'Packaged everything with <b>Docker</b> and configured the database through environment variables, with no passwords in the code.'),
      t('Montamos <b>GitHub Actions</b>: CI del backend y del frontend, y CD con la imagen publicada en Docker Hub.', 'Set up <b>GitHub Actions</b>: CI for backend and frontend, and CD publishing the image to Docker Hub.'),
    ],
    result: t(
      'Una aplicación completa y contenedorizada en la que <em>cada cambio se compila y se prueba solo</em>.',
      'A complete, containerized application where <em>every change is built and tested automatically</em>.'
    ),
    tools: ['Java', 'Spring Boot 3', 'Spring Data JPA', 'MySQL', 'H2', 'React 18', 'Docker', 'GitHub Actions', 'REST'],
    figures: ['arch'],
    links: [{ href: 'https://github.com/juanmontessabogal/gestion_inventarios', label: t('Ver el código en GitHub', 'View code on GitHub') }],
  },
  {
    slug: 'devops-ci-cd',
    figure: 'cicd',
    cats: ['software'],
    year: '2025',
    tag: t('Proyecto académico', 'Academic project'),
    title: t('API en Flask con CI/CD de punta a punta', 'Flask API with end-to-end CI/CD'),
    category: t('DevOps · Docker · GitHub Actions', 'DevOps · Docker · GitHub Actions'),
    teaser: t(
      'Cada push se prueba, se revisa, se escanea en busca de vulnerabilidades y se despliega solo, con una imagen Docker mínima y sin root.',
      'Every push is tested, linted, scanned for vulnerabilities and deployed automatically, with a minimal non-root Docker image.'
    ),
    stack: ['Docker', 'GitHub Actions', 'Trivy', 'Flask'],
    sub: t(
      'Una API pequeña para practicar un flujo DevOps completo: contenedores, pruebas, seguridad y despliegue continuo.',
      'A small API to practice a complete DevOps workflow: containers, tests, security and continuous deployment.'
    ),
    meta: [
      { k: t('Rol', 'Role'), v: t('Autor', 'Author') },
      { k: t('Año', 'Year'), v: '2025' },
      { k: t('Stack', 'Stack'), v: 'Python 3.12, Flask, Gunicorn, Docker' },
      { k: 'CI/CD', v: 'GitHub Actions, Docker Hub, Trivy' },
    ],
    challenge: t(
      'Desplegar a mano es lento y riesgoso: se olvidan pasos, se cuelan vulnerabilidades y nadie sabe qué versión está corriendo.',
      'Deploying by hand is slow and risky: steps get skipped, vulnerabilities slip in and nobody knows which version is running.'
    ),
    did: [
      t('Imagen Docker <b>multi-stage</b> sobre Alpine, con usuario sin privilegios y Gunicorn (2 workers, 4 hilos).', '<b>Multi-stage</b> Alpine Docker image with a non-root user and Gunicorn (2 workers, 4 threads).'),
      t('CI: pruebas con <b>pytest</b> y revisión del Dockerfile con <b>hadolint</b> en cada push a main.', 'CI: <b>pytest</b> tests and Dockerfile linting with <b>hadolint</b> on every push to main.'),
      t('Build con Buildx y caché, etiquetas de versión y latest, publicación en Docker Hub y escaneo con <b>Trivy</b>.', 'Buildx build with cache, version and latest tags, push to Docker Hub and a <b>Trivy</b> scan.'),
      t('Despliegue por SSH con Docker Compose y chequeo de salud del contenedor. Las credenciales viven en los secretos del repositorio, nunca en el código.', 'Deploy over SSH with Docker Compose and a container health check. Credentials live in repository secrets, never in the code.'),
    ],
    result: t(
      'Un flujo en el que <em>cada push a main queda probado, escaneado y desplegado</em> sin pasos manuales.',
      'A workflow where <em>every push to main is tested, scanned and deployed</em> with no manual steps.'
    ),
    tools: ['Python 3.12', 'Flask', 'Gunicorn', 'Docker', 'Docker Compose', 'GitHub Actions', 'pytest', 'hadolint', 'Trivy', 'Docker Hub', 'SSH'],
    figures: ['cicd'],
    links: [{ href: 'https://github.com/juanmontessabogal/EjercicioDocker', label: t('Ver el código en GitHub', 'View code on GitHub') }],
  },
];

export const moreRepos = [
  { href: 'https://github.com/juanmontessabogal/Front-Tutorias', name: t('Plataforma de tutorías', 'Tutoring platform'), meta: 'React · Kotlin · Spring Boot · 2023' },
];

/* ---------------- EXPERIENCIA ---------------- */
export const work = {
  dn: {
    org: 'Dental Network',
    badge: t('Práctica profesional · Bogotá', 'Internship · Bogotá'),
    role: t('Practicante de TI – Datos e Inteligencia de Negocios', 'IT Intern – Data & Business Intelligence'),
    when: t('ago. 2026 – feb. 2027', 'Aug 2026 – Feb 2027'),
    note: t('Grupo de clínicas dentales con operación en Colombia y México.', 'Dental clinic group operating in Colombia and Mexico.'),
    bullets: [
      t('Construyo y opero los informes diarios del área en Python, SQL y Power BI.', 'I build and run the area’s daily reporting with Python, SQL and Power BI.'),
      t('Automatizo procesos de datos (ETL) por APIs y SQL, con validaciones para que la información llegue completa y correcta.', 'I automate data processes (ETL) through APIs and SQL, with checks so the information arrives complete and correct.'),
      t('Doy soporte técnico a usuarios: programas, red, VPN y accesos.', 'I provide IT support to users: software, network, VPN and access.'),
    ],
    caseSlug: 'informes-automaticos',
  },
  hershey: {
    badge: t('Experiencia internacional · EE. UU.', 'International experience · USA'),
    where: t('Hershey, Pensilvania, EE. UU.', 'Hershey, Pennsylvania, USA'),
    org: 'Hersheypark (Hershey Entertainment & Resorts)',
    roles: [
      {
        when: t('may. 2026 – ago. 2026', 'May 2026 – Aug 2026'),
        title: t('Assistant Team Leader, Alimentos y Bebidas', 'Assistant Team Leader, Food & Beverage'),
        text: t('Me ascendieron tras el primer verano. Apoyé al líder con los turnos y las estaciones, y capacité al personal nuevo en las semanas de más visitantes.', 'Promoted after my first summer. Helped the team leader organize shifts and stations and trained new team members during the busiest weeks.'),
        up: true,
      },
      {
        when: t('may. 2025 – jul. 2025', 'May 2025 – Jul 2025'),
        title: t('Food & Beverage Clerk', 'Food & Beverage Clerk'),
        text: t('Atendí en inglés a visitantes en un punto de comida de alto movimiento, manejé la caja y resolví quejas en el momento, en un equipo multicultural.', 'Served guests in English at a busy food location, ran the register and solved complaints on the spot, in a multicultural team.'),
      },
    ],
  },
  pizza: {
    badge: t('Emprendimiento familiar', 'Family business'),
    org: 'La Fuente de la Pizza',
    role: t('Diseño de menús', 'Menu design'),
    text: t(
      'El negocio de mi familia. Diseñé sus menús: que el cliente encuentre rápido lo que quiere y que la carta se vea como la marca. Ahí aprendí que un buen diseño también vende.',
      'My family’s business. I designed its menus so customers find what they want quickly and the menu looks like the brand. That’s where I learned good design also sells.'
    ),
  },
};

export const education = [
  {
    when: t('ene. 2022 – mar. 2027 (previsto)', 'Jan 2022 – Mar 2027 (expected)'),
    title: t('Ingeniería Informática, énfasis en Analítica de Datos', 'Informatics Engineering, Data Analytics emphasis'),
    org: 'Universidad de La Sabana · Chía, Colombia',
    extra: t(
      'Analítica de datos, aprendizaje de máquina, big data, visualización, bases de datos, arquitectura de software, inteligencia artificial, ciberseguridad e infraestructura de TI.',
      'Data analytics, machine learning, big data, visualization, databases, software architecture, artificial intelligence, cybersecurity and IT infrastructure.'
    ),
  },
  {
    when: t('feb. 2026', 'Feb 2026'),
    title: t('iTEP Academic-Plus: inglés C1', 'iTEP Academic-Plus: English C1'),
    org: 'iTEP International',
    extra: t('C1 en comprensión auditiva, lectura, escritura y conversación.', 'C1 in Listening, Reading, Writing and Speaking.'),
  },
];

/* ---------------- SOBRE MÍ ---------------- */
export const about = {
  lead: t(
    'Me gusta que las cifras <em>cuadren</em> y que cualquiera las entienda.',
    'I like numbers that <em>add up</em>, and that anyone can understand.'
  ),
  body: [
    t(
      'Soy estudiante de último año de Ingeniería Informática en la Universidad de La Sabana, con énfasis en Analítica de Datos. En mi práctica en Dental Network construyo los informes que equipos de Colombia y México consultan cada mañana, y también atiendo soporte técnico.',
      'I’m a final-year Informatics Engineering student at Universidad de La Sabana, with an emphasis in Data Analytics. In my internship at Dental Network I build the reports that teams in Colombia and Mexico check every morning, and I also handle IT support.'
    ),
    t(
      'Antes de los datos estuvo la gente: dos veranos atendiendo visitantes en Hersheypark, donde me ascendieron, y el negocio de pizza de mi familia, donde diseñé los menús. De ahí viene mi forma de trabajar: explicar sin jerga y pensar en quien va a usar lo que hago.',
      'Before data came people: two summers serving guests at Hersheypark, where I was promoted, and my family’s pizza business, where I designed the menus. That’s where my way of working comes from: explain without jargon and think about whoever will use what I build.'
    ),
  ],
  principles: [
    { n: '01', h: t('Si no cuadra, no se publica.', 'If it doesn’t add up, it doesn’t ship.'), p: t('Comparo cada cifra contra su fuente antes de mostrarla, y si algo falla lo digo en voz alta.', 'I check every figure against its source before showing it, and if something breaks I say so.') },
    { n: '02', h: t('Lo explico en sencillo.', 'I explain it simply.'), p: t('El soporte técnico y el servicio al cliente me enseñaron a traducir lo técnico para quien no lo es.', 'IT support and customer service taught me to translate tech for non-technical people.') },
    { n: '03', h: t('Lo dejo documentado.', 'I leave it documented.'), p: t('Decisiones, manuales y pasos escritos para que cualquiera del equipo pueda seguir sin mí.', 'Decisions, manuals and written steps so anyone on the team can carry on without me.') },
  ],
  facts: [
    { k: t('Ubicación', 'Location'), v: t('Bogotá, Colombia · remoto o presencial', 'Bogotá, Colombia · remote or on-site') },
    { k: t('Idiomas', 'Languages'), v: t('Español nativo · inglés C1', 'Spanish (native) · English C1') },
    { k: t('Disponibilidad', 'Availability'), v: t('Desde marzo de 2027', 'From March 2027') },
    { k: t('Busco', 'Looking for'), v: t('Datos, BI, desarrollo de software o soporte de TI', 'Data, BI, software development or IT support roles') },
  ],
};

export const skills = [
  { title: t('Datos y BI', 'Data & BI'), items: ['SQL (MySQL)', 'Power BI', 'DAX', 'Power Query (M)', 'ETL', t('Modelado de datos', 'Data modeling'), t('Diseño de KPI', 'KPI design'), 'Excel'] },
  { title: t('Programación', 'Programming'), items: ['Python', 'pandas · NumPy', 'FastAPI', 'Streamlit', 'JavaScript', 'React · Next.js', 'HTML · CSS', 'Java · Kotlin'] },
  { title: t('Machine learning'), items: ['scikit-learn', 'LightGBM', t('Datos desbalanceados (SMOTE)', 'Imbalanced data (SMOTE)'), t('Pronóstico de series de tiempo', 'Time-series forecasting'), t('Validación de modelos', 'Model validation')] },
  { title: t('Infraestructura y TI', 'Infrastructure & IT'), items: ['Linux · Bash', 'PowerShell', 'Docker', 'Git · GitHub Actions', t('APIs REST · OAuth', 'REST APIs · OAuth'), 'SSH · VPN · cron', t('Soporte técnico', 'Technical support')] },
];
