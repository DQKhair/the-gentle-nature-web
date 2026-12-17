CREATE TABLE IF NOT EXISTS consult_requests (
  id BIGSERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  items JSONB NOT NULL,
  consent BOOLEAN NOT NULL DEFAULT TRUE,
  client_ip_hash TEXT,
  notification_channel TEXT NOT NULL,
  notification_status TEXT NOT NULL DEFAULT 'pending',
  notification_error TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  notified_at TIMESTAMPTZ
);

CREATE INDEX IF NOT EXISTS idx_consult_requests_phone_created_at
  ON consult_requests (phone, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_consult_requests_ip_created_at
  ON consult_requests (client_ip_hash, created_at DESC)
  WHERE client_ip_hash IS NOT NULL;

CREATE INDEX IF NOT EXISTS idx_consult_requests_failed_notifications
  ON consult_requests (notification_status, created_at DESC)
  WHERE notification_status = 'failed';
