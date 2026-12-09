CREATE TABLE IF NOT EXISTS questions (
  id TEXT PRIMARY KEY,
  category TEXT NOT NULL,
  subtopic TEXT NOT NULL,
  difficulty TEXT NOT NULL,
  type TEXT NOT NULL,
  title TEXT NOT NULL,
  body_markdown TEXT NOT NULL,
  constraints TEXT NOT NULL,
  examples TEXT NOT NULL,
  hints TEXT NOT NULL,
  reference_answer_markdown TEXT,
  time_complexity TEXT,
  space_complexity TEXT,
  discussion_points TEXT NOT NULL,
  follow_ups TEXT NOT NULL,
  expected_concepts TEXT NOT NULL DEFAULT '[]'
);
