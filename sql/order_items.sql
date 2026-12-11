-- 3. < Ryan James Lim > create order items table - MY ACTIVITY

CREATE TABLE order_items (
    id UUID PRIMARY KEY,
    order_id UUID REFERENCES orders(id),
    item_id UUID REFERENCES items(id),
    quantity INTEGER,
    unit_price NUMERIC
);