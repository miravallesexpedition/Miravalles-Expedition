# Miravalles Expedition — contexto mínimo
- Antes de explorar, leer `.ai-memory/PROJECT.md` una sola vez por sesión. Confirmar el HEAD y la rama real del código.
- Si existe Codebase Memory MCP con índice vigente, consultar símbolos, referencias y rutas con resultados pequeños (máximo 10–15). Si no está disponible, usar `python3 scripts/ai-context.py find <término>` y luego `git grep -n` en archivos concretos.
- Leer solo los fragmentos pertinentes. Verificar siempre el código fuente antes de editar; el índice no es fuente de verdad.
- Nunca abrir .env reales, tokens, credenciales, datos de clientes, dependencias generadas ni binarios para obtener contexto.
- No ejecutar despliegues, cambiar precios ni publicar cambios en producción sin autorización aplicable.
- Al finalizar cambios, registrar únicamente decisión, evidencia (commit/archivos), pruebas y próximo paso en `.ai-memory/PROJECT.md`; eliminar datos obsoletos en vez de acumular historiales.
- Si se trabaja desde otra rama, copiar o consultar estos tres archivos desde la rama `ai-memory`, no mezclar código antiguo desde esa rama.
