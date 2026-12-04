---
description: Lleva un pedido de punta a punta (issue → plan aprobado → rama + PR → CI y revisión de Codex → merge del que pidió → registro)
argument-hint: <número de issue de GitHub, ej. 12>
---

Llevá el pedido `$ARGUMENTS` por la fábrica de VineaData. **Un pedido por sesión y sin agentes en paralelo**: con los planes que usamos, el paralelo se come el límite en minutos.

0. **Chequeo previo.** El repo tiene que tener `AGENTS.md` con las secciones "Verificación" y "Rutas de aprobación". Si falta alguna, frená y decime qué falta.
1. **Pedido.** Si `$ARGUMENTS` es un número, leé la issue (`gh issue view $ARGUMENTS`, o `gh api repos/{owner}/{repo}/issues/$ARGUMENTS`). Si no hay issue con ese número, buscá `fabrica/issues/$ARGUMENTS-*.md`. Anotá quién hizo el pedido: esa persona aprueba y mergea.
2. **Plan.** Usá el agente `spec-writer` para dejar el plan en `fabrica/specs/<número>-<slug>.md`: qué se hace, en qué archivos y cómo se prueba.
   - Si tiene preguntas abiertas, mostrámelas y frená acá.
   - Si no, mostrame el plan y esperá mi OK. **Es el primer control humano.**
3. **Código.** Con mi OK, usá el agente `builder`. Trabaja en la rama `fabrica/<número>-<slug>`, nunca en `main`, y corre el comando de "Verificación" hasta que pase.
4. **PR.** Pusheá la rama y abrí el PR con:
   - `Closes #<número>` si vino de una issue,
   - el plan, cómo se verificó cada criterio y la ruta de aprobación,
   - revisión pedida a quien hizo el pedido.
   Después dejá un comentario en el PR que diga `@codex review`. Si Codex no está conectado a ese repo, avisame y usá el agente `revisor-spec` como reemplazo.
5. **Revisión automática.** El CI corre solo. Si falla, o si Codex marca un error real, corregí en la misma rama: máximo 2 vueltas; si sigue fallando, frená y mostrame por qué. Comentarios de estilo o gusto no se corrigen.
6. **Merge.** Lo aprueba y lo hace quien hizo el pedido, después de mirar el PR, el CI y la revisión de Codex. Vos no mergeás nunca. **Es el segundo control humano.**
7. **Registro.** Cuando el PR está mergeado (o si te lo pido antes):
   - corré la skill `registrar-aprendizajes`,
   - agregá una línea a `fabrica/registro.csv` (si no existe, crealo con el encabezado `issue,fecha,vueltas_revision,minutos_humanos,costo_usd_aprox,resultado,notas`) y preguntame los minutos que me llevó a mí.

Al final, decime en 3 líneas: qué se hizo, quién tiene que aprobar y qué aprendimos para la próxima.

## Modelos y límites

- Plan y código van con **Sonnet** (ya está fijado en los agentes). **Opus** solo para specs de cliente (`spec-desde-charla`) y cotizaciones (`/cotizar`).
- Si Claude llega al límite a mitad de un pedido, el mismo pedido sigue en Codex: lee el mismo `AGENTS.md` y el plan aprobado de `fabrica/specs/`.
