export function notFound(req, res) {
  res.status(404).json({ message: 'Ruta no encontrada' })
}

export function errorHandler(err, req, res, next) {
  console.error(err)
  const status = err.status || 500
  // The details stay in the server log; visitors only get a generic message.
  const message =
    status >= 500
      ? 'No se pudo enviar el mensaje. Intenta de nuevo más tarde.'
      : 'Solicitud inválida.'
  res.status(status).json({ message })
}
