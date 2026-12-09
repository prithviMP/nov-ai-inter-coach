CREATE TABLE IF NOT EXISTS questions (
  id TEXT PRIMARY KEY,
  category TEXT NOT NULL,
  subtopic TEXT NOT NULL,
  difficulty TEXT NOT NULL,
  type TEXT NOT NULL,
  title TEXT NOT NULL,
  body_markdown TEXT NOT NULL,
  options TEXT NOT NULL,
  correct_option_id TEXT NOT NULL,
  explanation_markdown TEXT,
  hints TEXT NOT NULL,
  expected_concepts TEXT NOT NULL DEFAULT '[]'
);
