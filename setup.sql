CREATE TABLE games (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  img TEXT,
  price TEXT,
  terabox_url TEXT,
  tags TEXT[],
  created_at TIMESTAMPTZ DEFAULT now()
);

ALTER TABLE games ENABLE ROW LEVEL SECURITY;

CREATE POLICY "public_read_games" ON games FOR SELECT USING (true);

-- Allow only the admin to insert games
CREATE POLICY "admin_insert_games" ON games FOR INSERT WITH CHECK (auth.jwt() ->> 'email' = 'esselabdul@gmail.com');
