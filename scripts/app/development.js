module.exports = [
  {
    slug: "app-publisher",
    videoId: "M7lc1UVf-VE",
    name: "App Publisher",
    kind: "Android · Publicación",
    icon: "rocket",
    headline: "Publica tus aplicaciones Android desde la terminal.",
    description: "Una herramienta CLI en Go para compilar y publicar aplicaciones Android nativas y React Native en Google Play.",
    image: "https://cdn.frankgp.com/portfolio/app-publisher.webp",
    imageAlt: "Vista de App Publisher en la terminal",
    features: [
      ["Prepara el proyecto", "Detecta proyectos Android y React Native y genera la configuración inicial."],
      ["Compila y publica", "Incrementa versionCode, compila el AAB y lo carga al canal de Google Play configurado."],
      ["Automatiza entregas", "Genera workflows de GitHub Actions para proyectos Kotlin y Expo con React Native."]
    ],
    requirements: "Go para instalar la herramienta. Para publicar, necesitas el entorno Android y una cuenta de servicio autorizada en Google Play.",
    primaryUrl: "https://github.com/fgp555/app-publisher",
    primaryLabel: "Ver en GitHub",
    primaryIcon: "external-link",
    install: "go install github.com/fgp555/app-publisher@latest"
  },
  {
    slug: "app-ops",
    videoId: "M7lc1UVf-VE",
    name: "App Ops",
    kind: "DevOps · Despliegue",
    icon: "server",
    headline: "Prepara servidores y despliega desde la terminal.",
    description: "Una herramienta CLI en Go para configurar destinos, desplegar aplicaciones y consultar su estado.",
    features: [
      ["Configura destinos", "Prepara la configuración del proyecto para VPS, EC2 o cPanel."],
      ["Gestiona despliegues", "Usa comandos para preparar el servidor, desplegar la aplicación y revisar su estado."],
      ["Administra infraestructura", "Genera configuración de Terraform para EC2 y consulta el estado de tus recursos."]
    ],
    requirements: "Go para compilar la herramienta. Algunas operaciones requieren Bash, Terraform o herramientas de Linux.",
    status: "Publicación en preparación"
  }
];
