-- Starting categories (decision P10) and the approved disclaimer (P12). Both are editable in admin.
INSERT INTO categories (name, slug, reference_prefix, sort_order) VALUES
  ('Rings', 'rings', 'RINGS', 1),
  ('Necklaces', 'necklaces', 'NECKLACES', 2),
  ('Earrings', 'earrings', 'EARRINGS', 3),
  ('Bangles & Bracelets', 'bangles-bracelets', 'BANGLES', 4);

INSERT INTO settings (key, value) VALUES (
  'price_disclaimer',
  'Prices are approximate and rounded. Gold rates change daily, so the final price may vary with the day''s rate, exact weight, making charges and taxes. Please contact FERA for today''s price.'
);
