export async function GET() {
  return Response.json({
    success: false,
    code: 'LEGACY_AVAILABILITY_CLOSED',
    error: 'Este calendario ya no recibe nuevas reservas.'
  }, { status: 410 })
}
