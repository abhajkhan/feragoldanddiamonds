-- FERA Digital Showroom: initial schema. Field rules come from docs/PLAN.md section 4.
-- Applied migrations are checksummed: never edit this file, add a new one instead.

CREATE TABLE categories (
  id               integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name             text NOT NULL CHECK (btrim(name) <> ''),
  slug             text NOT NULL UNIQUE CHECK (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  -- Middle part of automatic reference codes: RINGS gives FERA-RINGS-01.
  reference_prefix text NOT NULL UNIQUE CHECK (reference_prefix ~ '^[A-Z0-9]+$'),
  sort_order       integer NOT NULL DEFAULT 0,
  created_at       timestamptz NOT NULL DEFAULT now(),
  updated_at       timestamptz NOT NULL DEFAULT now()
);
CREATE UNIQUE INDEX categories_name_key ON categories (lower(name));

CREATE TABLE products (
  id                integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  slug              text NOT NULL UNIQUE CHECK (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  reference_code    text NOT NULL CHECK (btrim(reference_code) <> ''),
  name              text NOT NULL CHECK (btrim(name) <> ''),
  category_id       integer REFERENCES categories (id) ON DELETE RESTRICT,
  weight_grams      numeric(8, 3) CHECK (weight_grams > 0),
  price_inr         integer CHECK (price_inr > 0),
  price_updated_at  timestamptz,
  purity            text,
  metal_colour      text,
  stones            text,
  size              text,
  description       text,
  status            text NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published')),
  is_featured       boolean NOT NULL DEFAULT false,
  is_occasion       boolean NOT NULL DEFAULT false,
  is_detail_feature boolean NOT NULL DEFAULT false,
  sort_order        integer NOT NULL DEFAULT 0,
  created_at        timestamptz NOT NULL DEFAULT now(),
  updated_at        timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT products_publishable CHECK (
    status = 'draft'
    OR (category_id IS NOT NULL AND weight_grams IS NOT NULL AND price_inr IS NOT NULL)
  )
);
CREATE UNIQUE INDEX products_reference_code_key ON products (upper(reference_code));
CREATE INDEX products_category_id_idx ON products (category_id);
CREATE INDEX products_status_sort_idx ON products (status, sort_order, id);
-- "Beauty in the details" on the homepage uses at most one product.
CREATE UNIQUE INDEX products_single_detail_feature ON products (is_detail_feature) WHERE is_detail_feature;

CREATE TABLE product_images (
  id                 integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  product_id         integer NOT NULL REFERENCES products (id) ON DELETE CASCADE,
  url_480            text NOT NULL CHECK (btrim(url_480) <> ''),
  url_960            text NOT NULL CHECK (btrim(url_960) <> ''),
  -- Dimensions of the 960px file, so pages can reserve space before it loads.
  width              integer NOT NULL CHECK (width > 0),
  height             integer NOT NULL CHECK (height > 0),
  is_ai_refined      boolean NOT NULL DEFAULT false,
  -- When the shop confirmed that this photo matches a real piece (decision P7).
  match_confirmed_at timestamptz,
  -- The lowest sort_order is the main photo.
  sort_order         integer NOT NULL DEFAULT 0,
  created_at         timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX product_images_product_idx ON product_images (product_id, sort_order, id);

CREATE TABLE settings (
  key        text PRIMARY KEY,
  value      text NOT NULL,
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE login_attempts (
  id           bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  -- A keyed hash of the visitor's IP address, never the address itself.
  ip_hash      text NOT NULL,
  succeeded    boolean NOT NULL,
  attempted_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX login_attempts_ip_time_idx ON login_attempts (ip_hash, attempted_at);
CREATE INDEX login_attempts_time_idx ON login_attempts (attempted_at);

CREATE FUNCTION set_updated_at() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  NEW.updated_at := now();
  RETURN NEW;
END $$;
CREATE TRIGGER categories_updated_at BEFORE UPDATE ON categories FOR EACH ROW EXECUTE FUNCTION set_updated_at();
CREATE TRIGGER products_updated_at BEFORE UPDATE ON products FOR EACH ROW EXECUTE FUNCTION set_updated_at();
CREATE TRIGGER settings_updated_at BEFORE UPDATE ON settings FOR EACH ROW EXECUTE FUNCTION set_updated_at();

CREATE FUNCTION set_price_updated_at() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  IF TG_OP = 'INSERT' OR NEW.price_inr IS DISTINCT FROM OLD.price_inr THEN
    NEW.price_updated_at := CASE WHEN NEW.price_inr IS NULL THEN NULL ELSE now() END;
  END IF;
  RETURN NEW;
END $$;
CREATE TRIGGER products_price_updated_at BEFORE INSERT OR UPDATE ON products
  FOR EACH ROW EXECUTE FUNCTION set_price_updated_at();

-- A published product needs at least one photo, and no unconfirmed AI-refined photo (P6, P7).
-- Checked at commit, so photos can be replaced or added together with publishing.
CREATE FUNCTION check_published_photos(target_id integer) RETURNS void LANGUAGE plpgsql AS $$
BEGIN
  -- The row lock makes simultaneous photo deletions wait for each other.
  PERFORM 1 FROM products WHERE id = target_id AND status = 'published' FOR UPDATE;
  IF NOT FOUND THEN
    RETURN;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM product_images WHERE product_id = target_id) THEN
    RAISE EXCEPTION 'A published product needs at least one photo'
      USING ERRCODE = 'check_violation', CONSTRAINT = 'products_published_photo';
  END IF;
  IF EXISTS (
    SELECT 1 FROM product_images
    WHERE product_id = target_id AND is_ai_refined AND match_confirmed_at IS NULL
  ) THEN
    RAISE EXCEPTION 'AI-refined photos must be confirmed before publishing'
      USING ERRCODE = 'check_violation', CONSTRAINT = 'products_published_photo_confirmed';
  END IF;
END $$;

CREATE FUNCTION products_check_photos() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  PERFORM check_published_photos(NEW.id);
  RETURN NULL;
END $$;
CREATE CONSTRAINT TRIGGER products_published_photos AFTER INSERT OR UPDATE OF status ON products
  DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION products_check_photos();

CREATE FUNCTION product_images_check_photos() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  IF TG_OP <> 'INSERT' THEN
    PERFORM check_published_photos(OLD.product_id);
  END IF;
  IF TG_OP <> 'DELETE' THEN
    PERFORM check_published_photos(NEW.product_id);
  END IF;
  RETURN NULL;
END $$;
CREATE CONSTRAINT TRIGGER product_images_published_photos AFTER INSERT OR UPDATE OR DELETE ON product_images
  DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION product_images_check_photos();
