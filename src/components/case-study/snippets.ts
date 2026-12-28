/* ------------------------------------------------------------------ *
 * Source excerpts shown read-only in the escuta… case study.
 *
 * Verified against escuta… (commit 9517cca):
 * - GO_HEALTH: backend/internal/app/router.go:143–148, 326–332 (chi + GET/HEAD)
 * - SQL_SCHEMA: simplified overview of the core tables (not the full DDL)
 * - SQL_INDEX: supabase/migrations/0026_billing_stripe.sql:25–28
 * ------------------------------------------------------------------ */

// Conferido contra backend/internal/app/router.go (escuta… 9517cca).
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

// Exemplo simplificado do núcleo do domínio (colunas-chave conferidas contra
// 0026_billing_stripe.sql e sessao_repository.go em escuta… 9517cca).
export const SQL_SCHEMA = `-- Exemplo simplificado do núcleo (não é a migration integral).
CREATE TABLE psicanalistas (
    id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email               TEXT        NOT NULL UNIQUE,
    senha_hash          TEXT        NOT NULL,
    subscription_status VARCHAR(32) NOT NULL DEFAULT 'trial',
    trial_ate           TIMESTAMPTZ NOT NULL, -- 0026 criou a coluna; 0038 definiu o padrão de 7 dias para novas contas
    stripe_customer_id  TEXT,
    created_at          TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE pacientes (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    psicanalista_id UUID    NOT NULL REFERENCES psicanalistas(id) ON DELETE CASCADE,
    nome            TEXT    NOT NULL,
    ativo           BOOLEAN NOT NULL DEFAULT TRUE,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE pacotes (
    id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    paciente_id   UUID          NOT NULL REFERENCES pacientes(id) ON DELETE CASCADE,
    sessoes_total INT           NOT NULL,
    valor         NUMERIC(12,2) NOT NULL,
    moeda         TEXT          NOT NULL DEFAULT 'BRL' -- BRL | USD | EUR | ARS
);

CREATE TABLE sessoes (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    psicanalista_id UUID NOT NULL REFERENCES psicanalistas(id) ON DELETE CASCADE,
    paciente_id     UUID NOT NULL REFERENCES pacientes(id) ON DELETE CASCADE,
    data_sessao     DATE NOT NULL,
    horario_inicio  TIME NOT NULL,
    status          TEXT NOT NULL DEFAULT 'agendada'
);`;

// Conferido contra supabase/migrations/0026_billing_stripe.sql:17–28 (escuta… 9517cca).
export const SQL_INDEX = `-- supabase/migrations/0026_billing_stripe.sql (trecho)
--
-- Migration aditiva: stripe_customer_id chega NULLable para não quebrar
-- contas já existentes nem contas em trial sem cadastro no Stripe.
ALTER TABLE psicanalistas
    ADD COLUMN IF NOT EXISTS stripe_customer_id TEXT;

-- Lookup do webhook: localiza a conta pelo customer ID do Stripe e impede
-- repetir um ID preenchido entre contas diferentes. O índice é PARCIAL para
-- não indexar contas ainda em trial (stripe_customer_id IS NULL);
-- reentregas do mesmo evento são tratadas na lógica do webhook.
CREATE UNIQUE INDEX IF NOT EXISTS idx_psicanalistas_stripe_customer
    ON psicanalistas (stripe_customer_id)
    WHERE stripe_customer_id IS NOT NULL;`;
