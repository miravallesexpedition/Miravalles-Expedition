// Read/change operations for previously created bookings have separate routes.
export async function POST() {
  return Response.json({
    success: false,
    code: 'LEGACY_BOOKINGS_CLOSED',
    error: 'Este catálogo ya no acepta reservas nuevas. Consultá las escapadas vigentes.'
  }, { status: 410 })
}
