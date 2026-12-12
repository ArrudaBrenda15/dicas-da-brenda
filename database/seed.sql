USE dicasdabrenda;

INSERT INTO usuario (nome, email, senha_hash)
VALUES (
  'Brenda',
  'brenda@exemplo.com',
  '$2b$10$ASMuCRL.aJi7gk2rO3bcXOy1Mls8dMRkUoMa8HfgEHX4hIDjAkBGu'
);

INSERT INTO categoria (nome) VALUES
  ('Casa'),
  ('Organização'),
  ('Aniversários');

INSERT INTO dica (titulo, conteudo, id_categoria) VALUES
  ('Planeje a semana', 'Separe quinze minutos no domingo para organizar compromissos e tarefas da semana.', 2),
  ('Prepare cartões com antecedência', 'Escolha frases, materiais e prazos antes de iniciar a produção dos cartões.', 3);
