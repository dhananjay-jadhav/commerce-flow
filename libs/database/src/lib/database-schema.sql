

-- - A customers can place multiple orders.
-- - An orders has a total amount and a status.
-- - An orders can have multiple payments attempts.
-- - A payments attempt can succeed, fail or remain pending.
-- - Partial payments are supported.
-- - Reports must show the total amount successfully paid by each customers.



CREATE TABLE IF NOT EXISTS customers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(200) NOT NULL
);

CREATE TYPE orders_status AS ENUM ('pending', 'processing', 'shipped', 'delivered', 'cancelled');

CREATE TABLE IF NOT EXISTS orders (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(), 
    customers_id UUID NOT NULL,
    total_amount NUMERIC(10, 2) NOT NULL, 
    status orders_status NOT NULL DEFAULT 'pending',

    CONSTRAINT fk_orders_customers_customers_id FOREIGN KEY (customers_id) REFERENCES customers(id),
    CONSTRAINT chk_positive_total_amount CHECK (total_amount >= 0)
);

CREATE INDEX IF NOT EXISTS idx_orders_customers_id ON orders(customers_id);

CREATE TYPE payments_status AS ENUM ('succeed', 'fail', 'pending');


CREATE TABLE IF NOT EXISTS payments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    orders_id UUID NOT NULL,
    amount NUMERIC(10,2) NOT NULL,
    paymentstatus payments_status NOT NULL,

    CONSTRAINT fk_payments_orders_orders_id FOREIGN KEY (orders_id) REFERENCES orders(id),
    CONSTRAINT chk_positive_amount CHECK (amount >= 0)
);

CREATE INDEX IF NOT EXISTS idx_payments_orders_id on payments(orders_id);