-- Schéma initial pour Rental Auto Manage
-- Exécuter ce script dans l'éditeur SQL du tableau de bord Supabase

-- Table: clients
CREATE TABLE IF NOT EXISTS clients (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  first_name TEXT NOT NULL,
  last_name TEXT NOT NULL,
  date_of_birth DATE NOT NULL,
  birth_place TEXT NOT NULL,
  address TEXT NOT NULL,
  license_number TEXT NOT NULL,
  license_date DATE NOT NULL,
  email TEXT,
  phone TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Table: vehicles
CREATE TABLE IF NOT EXISTS vehicles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  brand TEXT NOT NULL,
  model TEXT NOT NULL,
  registration TEXT NOT NULL UNIQUE,
  status TEXT NOT NULL CHECK (status IN ('available', 'occupied', 'maintenance')) DEFAULT 'available',
  image TEXT,
  year INTEGER,
  color TEXT,
  mileage INTEGER,
  price NUMERIC(10,2),
  transmission TEXT CHECK (transmission IN ('manual', 'automatic')),
  deposit NUMERIC(10,2),
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Table: rentals
CREATE TABLE IF NOT EXISTS rentals (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  client_id UUID NOT NULL REFERENCES clients(id) ON DELETE CASCADE,
  vehicle_id UUID NOT NULL REFERENCES vehicles(id) ON DELETE RESTRICT,
  start_date DATE NOT NULL,
  end_date DATE NOT NULL,
  deposit NUMERIC(10,2) NOT NULL DEFAULT 0,
  deposit_status TEXT NOT NULL CHECK (deposit_status IN ('paid', 'pending', 'none')) DEFAULT 'pending',
  status TEXT NOT NULL CHECK (status IN ('active', 'passed', 'pending', 'returned')) DEFAULT 'pending',
  total_price NUMERIC(10,2),
  is_returned BOOLEAN DEFAULT false,
  comment TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Table: contracts
CREATE TABLE IF NOT EXISTS contracts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  rental_id UUID NOT NULL REFERENCES rentals(id) ON DELETE CASCADE,
  client_id UUID NOT NULL REFERENCES clients(id) ON DELETE CASCADE,
  status TEXT NOT NULL CHECK (status IN ('signed', 'pending')) DEFAULT 'pending',
  signed_date DATE,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE(rental_id)
);

-- Table: company_settings (une seule ligne pour les paramètres)
CREATE TABLE IF NOT EXISTS company_settings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL DEFAULT 'Rental Auto',
  address TEXT NOT NULL DEFAULT '',
  phone TEXT NOT NULL DEFAULT '',
  email TEXT NOT NULL DEFAULT '',
  siret TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Insérer les paramètres par défaut s'il n'y a aucune ligne
INSERT INTO company_settings (name, address, phone, email, siret)
SELECT 'Rental Auto', '123 Rue de la Location, 75001 Paris', '+33 1 23 45 67 89', 'contact@rental-auto.com', '123 456 789 00012'
WHERE NOT EXISTS (SELECT 1 FROM company_settings LIMIT 1);

-- RLS (Row Level Security) : activer et politiques pour tout permettre aux utilisateurs authentifiés
ALTER TABLE clients ENABLE ROW LEVEL SECURITY;
ALTER TABLE vehicles ENABLE ROW LEVEL SECURITY;
ALTER TABLE rentals ENABLE ROW LEVEL SECURITY;
ALTER TABLE contracts ENABLE ROW LEVEL SECURITY;
ALTER TABLE company_settings ENABLE ROW LEVEL SECURITY;

-- Politiques : lecture/écriture pour les utilisateurs authentifiés (auth.role() = 'authenticated')
CREATE POLICY "Authenticated read clients" ON clients FOR SELECT TO authenticated USING (true);
CREATE POLICY "Authenticated insert clients" ON clients FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "Authenticated update clients" ON clients FOR UPDATE TO authenticated USING (true);
CREATE POLICY "Authenticated delete clients" ON clients FOR DELETE TO authenticated USING (true);

CREATE POLICY "Authenticated read vehicles" ON vehicles FOR SELECT TO authenticated USING (true);
CREATE POLICY "Authenticated insert vehicles" ON vehicles FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "Authenticated update vehicles" ON vehicles FOR UPDATE TO authenticated USING (true);
CREATE POLICY "Authenticated delete vehicles" ON vehicles FOR DELETE TO authenticated USING (true);

CREATE POLICY "Authenticated read rentals" ON rentals FOR SELECT TO authenticated USING (true);
CREATE POLICY "Authenticated insert rentals" ON rentals FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "Authenticated update rentals" ON rentals FOR UPDATE TO authenticated USING (true);
CREATE POLICY "Authenticated delete rentals" ON rentals FOR DELETE TO authenticated USING (true);

CREATE POLICY "Authenticated read contracts" ON contracts FOR SELECT TO authenticated USING (true);
CREATE POLICY "Authenticated insert contracts" ON contracts FOR INSERT TO authenticated WITH CHECK (true);
CREATE POLICY "Authenticated update contracts" ON contracts FOR UPDATE TO authenticated USING (true);
CREATE POLICY "Authenticated delete contracts" ON contracts FOR DELETE TO authenticated USING (true);

CREATE POLICY "Authenticated read company_settings" ON company_settings FOR SELECT TO authenticated USING (true);
CREATE POLICY "Authenticated update company_settings" ON company_settings FOR UPDATE TO authenticated USING (true);
CREATE POLICY "Authenticated insert company_settings" ON company_settings FOR INSERT TO authenticated WITH CHECK (true);

-- Realtime : activer pour les tables principales
ALTER PUBLICATION supabase_realtime ADD TABLE clients;
ALTER PUBLICATION supabase_realtime ADD TABLE vehicles;
ALTER PUBLICATION supabase_realtime ADD TABLE rentals;
ALTER PUBLICATION supabase_realtime ADD TABLE contracts;

-- Trigger updated_at
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER clients_updated_at BEFORE UPDATE ON clients FOR EACH ROW EXECUTE PROCEDURE update_updated_at();
CREATE TRIGGER vehicles_updated_at BEFORE UPDATE ON vehicles FOR EACH ROW EXECUTE PROCEDURE update_updated_at();
CREATE TRIGGER rentals_updated_at BEFORE UPDATE ON rentals FOR EACH ROW EXECUTE PROCEDURE update_updated_at();
CREATE TRIGGER contracts_updated_at BEFORE UPDATE ON contracts FOR EACH ROW EXECUTE PROCEDURE update_updated_at();
CREATE TRIGGER company_settings_updated_at BEFORE UPDATE ON company_settings FOR EACH ROW EXECUTE PROCEDURE update_updated_at();
