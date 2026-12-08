<!-- Generado por IES-OS sync-adapters. Fuente canonica: contratos, skills y memoria del framework/proyecto. Edita las fuentes, no este archivo; 'python scripts/sync-adapters.py' detecta drift. -->

# AGENTS.md — IES-OS (OpenAI/Codex)

Este repositorio es un proyecto IES-OS. Antes de actuar:

1. Pide (o espera) una task valida `T-XXXX` del ledger.
2. El humano genera tu prompt con `ies prompt <rol> --task T-XXXX --copy` y lo pega aqui.
3. Tu contrato de rol esta en la seccion 'Role contract' del prompt; respetalo.

## Reglas IES (no negociables)

1. Ninguna ejecucion sin una task valida del ledger; el prompt operativo se genera
   SOLO con `ies prompt <rol> --task T-XXXX`.
2. Contratos y skills: `ies contract <rol>`, `ies contract --skill <id>`; modelos
   heredados de `config/team.yaml` (`ies env show`), nunca fijados aqui.
3. Entrega en `deliverables/T-XXXX.md` con `sdlc:` por bloque; usa solo la memoria
   que selecciona el prompt. Nunca secretos, deploy ni comandos destructivos.

## Interaccion (ADR-036; docs/WORKING_DISCIPLINE.md)
No hay ventana HITL: el coordinator conversa con el humano y crea tasks y subagentes segun SDLC + EARS + SDD (Articulo II.5); los subagentes le reportan a el.
Aprobaciones conversacionales (`Ok`, `Acepto`, `De una`, `Adelante`, `Continua`, `De acuerdo`, `Run`, `Correr`, `Ejecutar`): cubren solo la propuesta inmediatamente anterior, no amplian el alcance y autorizan su
ejecucion si es cerrada. No exigen una segunda confirmacion. Controles de persistencia (`salvar`, `guardar`, `actualizar`): solo persisten. Caja copiable (Articulo II.4) solo para pasar trabajo a otra herramienta. Toda ejecucion exige prompt cerrado y aprobacion humana explicita.

## Sistema multi-agente SDD (resumen completo: `ies contract --doc sdd`, seccion 13.1)

- Destino: SOLO coordinator | planner | implementer | viewer | qa. Orden: `ies intent new` ->
  `ies intent approve` (crea la task del planner) -> `ies spec new --from-intent` -> plan ->
  `ies spec approve` -> `ies task add` -> `ies prompt` -> worktree -> viewer -> merge humano.
- Un implementer por task y worktree con `--allowlist` disjunta; `ies git verify --task`
  antes del viewer (DRIFT = BLOCKING); unica memoria editable por un implementer: el
  `memory/long/<nombre>.md` de su allowlist (ADR-017).
- `IES_ACTOR=<rol> ies ...`; `ies doctor` al abrir sesion; `ies task edit --reason`
  para corregir; `ies gate --task T-XXXX` e `ies constitution check` antes de entregar.
- Autonomia (`ies spec new`): supervisado = el coordinator pide tu Ok por gate;
  autonomous = un Ok del plan cubre el ciclo con viewer y qa por entrega. El merge a la
  rama principal siempre es humano.

## Comandos

- `ies status` | `IES_ACTOR=<rol> ies gate --task T-XXXX` | `ies git verify --task T-XXXX`
- arquitectura-python: `lint-imports` (de .ies/gate.yaml)
- arquitectura-web: `npx --prefix apps/web depcruise --config apps/web/.dependency-cruiser.cjs apps/web/lib` (de .ies/gate.yaml)

## Definicion de terminado

- scope (allowlist sin DRIFT), deliverable (`result`, `verification`, `sdlc`),
  constitution (sin BLOCKING), secrets (ninguno), commands (`.ies/gate.yaml` en PASS
  sobre el HEAD, tracked-clean) y sdlc-evidence coherente con tests, diff y CHANGELOG.
- Desplegable: SemVer + CHANGELOG (ADR-009). Task `fix`: el test que reproduce se
  commitea antes del fix y no cambia despues.

## Errores frecuentes

- (sin seccion `## Errores frecuentes` en memory/long/lessons-learned.md; anadela por task documental)

## Reglas completas: `ies contract --doc sdd` | `ies contract --doc working-discipline` | `ies contract <rol>`

## Configuracion Codex (ejemplo, sin secretos)

```toml
# ~/.codex/config.toml (ejemplo)
# La API key se toma de la variable de entorno OPENAI_API_KEY.
# El modelo de cada rol se hereda de config/team.yaml: consultalo con `ies env show`.
approval_policy = "untrusted"
```
