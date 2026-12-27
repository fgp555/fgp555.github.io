const apps = [
  {
    slug: "img-viewer", videoId: "zBvJCvtbPUU", name: "IMG Viewer", kind: "Imágenes y capturas", icon: "image",
    headline: "Captura tu pantalla y muestra lo importante.",
    description: "Abre imágenes, captura la pantalla y añade anotaciones para compartir lo que necesitas.",
    image: "https://cdn.frankgp.com/img-viewer/viewer.webp",
    imageAlt: "IMG Viewer con una imagen abierta y sus controles visibles",
    gallery: "https://cdn.frankgp.com/img-viewer/grid.webp",
    galleryAlt: "Cuadrícula de imágenes en IMG Viewer",
    features: [
      ["Captura tu pantalla", "Selecciona una región, una ventana o el monitor completo."],
      ["Marca lo importante", "Añade flechas o recuadros y recorta tus capturas."],
      ["Explora tus imágenes", "Recorre carpetas, usa la vista en cuadrícula y cambia el tamaño de varias imágenes."]
    ],
    requirements: "Windows de 64 bits. Requiere .NET 10 Desktop Runtime de 64 bits.",
    requirementsUrl: "https://dotnet.microsoft.com/download/dotnet/10.0",
    requirementsLabel: "Descargar .NET 10 Desktop Runtime",
    download: "https://cdn.frankgp.com/img-viewer/downloads/IMGViewer.exe",
    downloadLabel: "Descargar para Windows",
    downloadNote: "Versión 1.0.2 · Requiere .NET 10 Desktop Runtime",
    language: true
  },
  {
    slug: "pdf-reader", videoId: "M7lc1UVf-VE", name: "PDF Reader", kind: "Documentos", icon: "file-text",
    headline: "Tus documentos, fáciles de explorar.",
    description: "Lee documentos PDF en Windows, encuentra lo que necesitas y cambia al modo oscuro para una lectura cómoda.",
    image: "https://cdn.frankgp.com/portfolio/pdfreader.webp",
    imageAlt: "Vista de PDF Reader",
    features: [
      ["Navega con comodidad", "Recorre páginas y documentos, ajusta el zoom y gira la vista."],
      ["Encuentra información", "Busca y selecciona texto dentro de tus documentos."],
      ["Lee con el tema que prefieras", "Cambia entre modo claro y oscuro para adaptar la lectura a tu entorno. También puedes imprimir tus archivos."]
    ],
    requirements: "Windows y .NET 10 Desktop Runtime.", status: "Descarga en preparación"
  },
  {
    slug: "video-player", videoId: "M7lc1UVf-VE", name: "VideoPlayer", kind: "Video", icon: "clapperboard",
    headline: "Tus videos, siempre a la vista.",
    description: "Reproduce videos locales en una ventana flotante que puedes mover y ajustar a tu espacio.",
    features: [
      ["Una ventana flexible", "Cambia su tamaño, mantenla visible o disfruta el video en pantalla completa."],
      ["Organiza la reproducción", "Crea una lista para la sesión y cambia entre videos."],
      ["Audio y subtítulos", "Selecciona pistas disponibles y carga archivos de subtítulos SRT."]
    ],
    requirements: "Windows x64 y .NET 10 Desktop Runtime.", status: "Descarga en preparación"
  },
  {
    slug: "db-admin", videoId: "M7lc1UVf-VE", name: "DBAdmin", kind: "Bases de datos", icon: "database",
    headline: "Tus bases de datos, en una sola ventana.",
    description: "Conéctate, explora tablas y trabaja con consultas SQL desde una aplicación de escritorio para Windows.",
    features: [
      ["Conecta tus bases", "Trabaja con MySQL, MariaDB y PostgreSQL desde el mismo espacio."],
      ["Explora y consulta", "Navega por bases y tablas, escribe SQL y revisa los resultados."],
      ["Exporta resultados", "Guarda los datos visibles en formato CSV para seguir trabajando con ellos."]
    ],
    requirements: "Windows x64 y .NET 10 Desktop Runtime.", status: "Descarga en preparación"
  }
];
module.exports = apps;
