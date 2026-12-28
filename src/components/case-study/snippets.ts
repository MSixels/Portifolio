/* ------------------------------------------------------------------ *
 * Source excerpts shown read-only in the escuta… case study.
 *
 * Verified against escuta… (commit aff1b5c):
 * - GO_HEALTH: backend/internal/app/router.go (pingHandler, GET/HEAD)
 * - SQL_SCHEMA: simplified overview of the core tables (not the full DDL)
 * - SQL_INDEX: supabase/migrations/0026_billing_stripe.sql:25–28
 * ------------------------------------------------------------------ */

export const GO_HEALTH = `// Health check para keep-alive (UptimeRobot) — evita cold start no Render.
// Sem db.Ping(): responde enquanto o processo estiver servindo HTTP.
// HEAD é registrado explicitamente porque o plano free do UptimeRobot
// monitora via HEAD.
r.Get("/health", pingHandler)
r.Head("/health", pingHandler)

func pingHandler(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(http.StatusOK)
	if err := json.NewEncoder(w).Encode(map[string]string{"status": "ok"}); err != nil {
		log.Printf("erro ao codificar resposta: %v", err)
	}
}`;

export const SQL_SCHEMA = `-- Exemplo simplificado do núcleo (não é a migration integral).
CREATE TABLE psicanalistas (
    id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email               TEXT        NOT NULL UNIQUE,
    password_hash       TEXT        NOT NULL DEFAULT '',
    subscription_status VARCHAR(32) NOT NULL DEFAULT 'trial',
    trial_ate           TIMESTAMPTZ NOT NULL DEFAULT (now() + INTERVAL '7 days'), -- coluna: 0026; padrão: 0038
    stripe_customer_id  TEXT,
    created_at          TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE pacientes (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    psicanalista_id UUID    NOT NULL REFERENCES psicanalistas(id) ON DELETE CASCADE,
    nome            TEXT    NOT NULL,
    arquivado_em    TIMESTAMPTZ,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE pacotes (
    id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    psicanalista_id  UUID NOT NULL REFERENCES psicanalistas(id) ON DELETE CASCADE,
    paciente_id      UUID NOT NULL REFERENCES pacientes(id) ON DELETE CASCADE,
    mes              INTEGER NOT NULL CHECK (mes BETWEEN 1 AND 12),
    ano              INTEGER NOT NULL CHECK (ano BETWEEN 1900 AND 3000),
    valor            NUMERIC(10,2) NOT NULL,
    moeda            VARCHAR(3) NOT NULL DEFAULT 'BRL',
    status_pagamento VARCHAR(50) NOT NULL DEFAULT 'pendente'
                     CHECK (status_pagamento IN ('pendente', 'pago')),
    data_pagamento   TIMESTAMPTZ,
    created_at       TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE sessoes (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    psicanalista_id UUID NOT NULL REFERENCES psicanalistas(id) ON DELETE CASCADE,
    paciente_id     UUID NOT NULL REFERENCES pacientes(id) ON DELETE CASCADE,
    data_sessao     DATE NOT NULL,
    horario_inicio  TIME,
    duracao_min     INTEGER NOT NULL DEFAULT 50,
    status          TEXT NOT NULL DEFAULT 'agendada'
);`;

export const SQL_INDEX = `-- supabase/migrations/0026_billing_stripe.sql (trecho)
ALTER TABLE psicanalistas
    ADD COLUMN IF NOT EXISTS stripe_customer_id TEXT;

-- Cada ID preenchido identifica uma conta, inclusive durante o teste
-- se o checkout já tiver criado o cliente no Stripe.
CREATE UNIQUE INDEX IF NOT EXISTS idx_psicanalistas_stripe_customer
    ON psicanalistas (stripe_customer_id)
    WHERE stripe_customer_id IS NOT NULL;`;
