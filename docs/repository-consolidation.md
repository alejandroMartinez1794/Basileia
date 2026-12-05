# Registro de consolidación del repositorio

Fecha de inventario: 2026-12-05. Este registro describe el estado verificado tras actualizar las referencias de `origin`; no reemplaza la revisión de código o pruebas antes de integrar a `main`.

## Referencias canónicas

| Referencia | Rol | Estado en este inventario |
| --- | --- | --- |
| `origin/main` | Línea principal publicada | Base actual de los worktrees SEO y principal. |
| `origin/release/clinical-core-integration` | Integración clínica previa | Antecesora de la rama de hardening clínico. |
| `origin/staging/clinical-core-hardening-20261020` | Integración clínica activa | Contiene la release anterior, tres commits de limpieza TLS y el commit clínico `10c10ac6`. |
| `origin/agents/pagina-indexacion-fallida-ayuda` | Corrección SEO aislada | Contiene los commits `4b2afd6d` y `63db0113`; no está integrada en `main`. |

## Trabajo publicado durante esta consolidación

1. `10c10ac6 fix(clinical): persist suicide-risk alerts for positive item 9`
   - Rama: `staging/clinical-core-hardening-20261020`.
   - Persiste una alerta clínica de alto riesgo para una respuesta positiva al ítem 9 de PHQ-9/BDI-II, enlazada a la evaluación y sin duplicar alertas abiertas.
   - Las pruebas unitarias se añadieron, pero no se ejecutaron por la restricción vigente sobre scripts de prueba.
2. `4b2afd6d fix(seo): repair indexing paths and metadata`
   - Rama: `agents/pagina-indexacion-fallida-ayuda`.
   - Agrupa el ajuste de indexación, metadatos y rutas públicas.
3. `63db0113 style(seo): remove whitespace violations`
   - Rama: `agents/pagina-indexacion-fallida-ayuda`.
   - Separado para mantener el cambio funcional libre de ruido de formato.
4. `ddb1ca1f ci(workflows): remove broken deploy-to-heroku`
   - Rama: `feature/sic-compliance-full-implementation`.
   - Elimina el workflow de despliegue automático heredado; se publicó de forma aislada.
5. `337dc043 fix(workflows): disable auto-deployments pending secret configuration`
   - Rama: `fix/remove-broken-workflow`.
   - Conserva los flujos clínico y de producción como operaciones manuales; se publicó de forma aislada.

### Linajes ya absorbidos por hardening

Los siguientes linajes quedaron consolidados mediante merge commits explícitos. Las resoluciones mantuvieron los controles más estrictos cuando las ramas históricas eran menos seguras.

- `feature/sic-compliance-full-implementation`
- `fix/frontend-seo-build-hook`
- `fix/p0-csrf-middleware-order`
- `fix/p0-esm-crypto-https` — conserva validación SAN estricta con `X509Certificate`.
- `fix/p1-protocol-log-phi-encryption`
- `fix/p1-therapy-session-phi-encryption`
- `fix/remove-broken-workflow` — elimina pasos automáticos de Heroku/Vercel y conserva validación clínica manual.
- `agents/pagina-indexacion-fallida-ayuda`
- `fix/data-integrity-no-fabricated-dob`
- `fix/p1-psychology-assessment-authorization`
- `fix/p1-risk-assessment-identity`

## Estado local que no debe mezclarse

### Worktrees

| Worktree | Rama | Regla de manejo |
| --- | --- | --- |
| `Medicare-Booking-main` | `main` | Conserva cambios locales de configuración, salud, contenedores y README. `backend/.env` está modificado y nunca debe ser preparado ni publicado. |
| `Medicare-Booking-main.worktrees/clinical-core-hardening-20261020` | `staging/clinical-core-hardening-20261020` | Limpio después del commit clínico publicado. |
| `Medicare-Booking-main.worktrees/pagina-indexacion-fallida-ayuda` | `agents/pagina-indexacion-fallida-ayuda` | Limpio después de los dos commits SEO publicados. |

### Ramas en cuarentena por historial de credenciales

El siguiente avance local fue rechazado por la protección remota porque su historial entrante incluye archivos de configuración con credenciales heredadas. No se debe usar bypass, force-push ni enlaces de desbloqueo.

- `main-copia-base-20260316`: un commit local por publicar.

La salida segura es reconstruir ramas nuevas desde una referencia remota limpia y trasladar solo cambios revisados que no incluyan configuración local ni secretos. Las ramas originales se conservan como evidencia y respaldo hasta que esa reconstrucción esté verificada.

## Ramas remotas pendientes de clasificación respecto de staging

Estas ramas no están absorbidas por `origin/staging/clinical-core-hardening-20261020`; requieren revisión por grupos de contrato clínico antes de integrarse. No deben borrarse ni integrarse en lote.

- `origin/feat/clinical-assessment-measure-consolidated`
- `origin/feat/clinical-assessment-measure-contract`
- `origin/feat/formal-risk-assessment-flow`
- `origin/fix/assessment-measure-contract`
- `origin/fix/assessment-measure-contract-v2`
- `origin/fix/clinical-assessment-contract`
- `origin/fix/clinical-assessment-measure-contract`
- `origin/fix/clinical-data-integrity`
- `origin/fix/clinical-measure-provenance`
- `origin/fix/clinical-risk-assessment-flow`
- `origin/fix/clinical-session-treatment-plan-link`
- `origin/fix/formal-risk-assessment-flow`
- `origin/fix/no-fabricated-clinical-data`
- `origin/fix/p1-assessment-contract`
- `origin/fix/p1-assessment-measure-contract`
- `origin/fix/p1-clinical-summary-data-integrity`
- `origin/fix/safety-plan-mass-assignment-and-localization`
- `origin/main-copia-base-20260316`
- `origin/wip/commit-hooks-guards`

## Secuencia de consolidación obligatoria

1. Mantener ramas con propósito único: clínica, SEO, configuración segura o documentación; no mezclar cambios no relacionados.
2. Publicar únicamente commits sin credenciales y con un diff de formato limpio.
3. Reconstruir las ramas en cuarentena en ramas nuevas, sin reescribir ni borrar la evidencia local.
4. Revisar cada rama pendiente contra `staging` antes de decidir si se integra, sustituye o archiva.
5. Integrar a `main` solo mediante una rama revisada; registrar en este archivo la decisión, commits incluidos y verificación ejecutada.
