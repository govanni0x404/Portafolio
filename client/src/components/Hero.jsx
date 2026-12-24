export default function Hero() {
  return (
    <section id="inicio" className="mx-auto max-w-5xl px-6 py-24 text-center">
      <p className="text-sm font-medium text-indigo-600 dark:text-indigo-400">
        Desarrollador de Software · Talca, Chile
      </p>
      <h1 className="mt-3 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl dark:text-white">
        Hola, soy Govanni Fuentes
      </h1>
      <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600 dark:text-slate-300">
        Soy desarrollador full-stack y analista programador, con experiencia
        en el desarrollo de sistemas web, aplicaciones móviles y programas de
        escritorio para empresas y negocios locales.
      </p>
      <p className="mx-auto mt-4 max-w-2xl text-slate-600 dark:text-slate-300">
        He desarrollado puntos de venta, control de inventario, plataformas de
        reservas, sistemas para restaurantes e integraciones con máquinas de
        pago como Transbank, Getnet y Mercado Pago. Participo en todo el
        proceso, desde entender lo que el negocio necesita hasta dejar el
        sistema funcionando.
      </p>
      <p className="mx-auto mt-4 max-w-2xl text-sm text-slate-500 dark:text-slate-400">
        Trabajo principalmente con React, Node.js, PHP, Python y React Native.
      </p>
      <div className="mt-8 flex justify-center gap-4">
        <a
          href="#proyectos"
          className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-500"
        >
          Ver proyectos
        </a>
        <a
          href="#contacto"
          className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:border-indigo-600 hover:text-indigo-600 dark:border-slate-700 dark:text-slate-200"
        >
          Contactar
        </a>
      </div>
    </section>
  )
}
