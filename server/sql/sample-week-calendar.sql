BEGIN;

INSERT INTO roles (id, name)
VALUES ('00000000-0000-4000-8000-000000000001', 'user')
ON CONFLICT (name) DO NOTHING;

INSERT INTO specialties (id, name)
VALUES
  ('10000000-0000-4000-8000-000000000001', 'Corte de cabelo'),
  ('10000000-0000-4000-8000-000000000002', 'Barba'),
  ('10000000-0000-4000-8000-000000000003', 'Sobrancelha'),
  ('10000000-0000-4000-8000-000000000004', 'Hidratacao'),
  ('10000000-0000-4000-8000-000000000005', 'Pigmentacao')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name;

INSERT INTO barbers (id, name, age, "hireDate")
VALUES
  ('20000000-0000-4000-8000-000000000001', 'Joao', 31, '2023-01-10T00:00:00.000Z'),
  ('20000000-0000-4000-8000-000000000002', 'Pedro', 28, '2023-03-14T00:00:00.000Z'),
  ('20000000-0000-4000-8000-000000000003', 'Carlos', 35, '2022-08-22T00:00:00.000Z'),
  ('20000000-0000-4000-8000-000000000004', 'Marcos', 30, '2024-02-05T00:00:00.000Z'),
  ('20000000-0000-4000-8000-000000000005', 'Rafael', 33, '2021-11-17T00:00:00.000Z')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  age = EXCLUDED.age,
  "hireDate" = EXCLUDED."hireDate";

INSERT INTO barbers_specialties ("barberId", "specialtyId")
VALUES
  ('20000000-0000-4000-8000-000000000001', '10000000-0000-4000-8000-000000000001'),
  ('20000000-0000-4000-8000-000000000001', '10000000-0000-4000-8000-000000000002'),
  ('20000000-0000-4000-8000-000000000002', '10000000-0000-4000-8000-000000000001'),
  ('20000000-0000-4000-8000-000000000002', '10000000-0000-4000-8000-000000000003'),
  ('20000000-0000-4000-8000-000000000003', '10000000-0000-4000-8000-000000000002'),
  ('20000000-0000-4000-8000-000000000003', '10000000-0000-4000-8000-000000000005'),
  ('20000000-0000-4000-8000-000000000004', '10000000-0000-4000-8000-000000000001'),
  ('20000000-0000-4000-8000-000000000004', '10000000-0000-4000-8000-000000000004'),
  ('20000000-0000-4000-8000-000000000005', '10000000-0000-4000-8000-000000000002'),
  ('20000000-0000-4000-8000-000000000005', '10000000-0000-4000-8000-000000000004')
ON CONFLICT DO NOTHING;

INSERT INTO users (id, name, email, password)
VALUES
  ('30000000-0000-4000-8000-000000000001', 'Ana Paula', 'ana.paula.seed@clickbeard.local', '$2b$10$qwTfYW7.OwImivdup6D6XeRukPRbzU3G7d7OrEXgfex2qnKJ5uA/W'),
  ('30000000-0000-4000-8000-000000000002', 'Bruno Lima', 'bruno.lima.seed@clickbeard.local', '$2b$10$qwTfYW7.OwImivdup6D6XeRukPRbzU3G7d7OrEXgfex2qnKJ5uA/W'),
  ('30000000-0000-4000-8000-000000000003', 'Carla Souza', 'carla.souza.seed@clickbeard.local', '$2b$10$qwTfYW7.OwImivdup6D6XeRukPRbzU3G7d7OrEXgfex2qnKJ5uA/W'),
  ('30000000-0000-4000-8000-000000000004', 'Daniel Rocha', 'daniel.rocha.seed@clickbeard.local', '$2b$10$qwTfYW7.OwImivdup6D6XeRukPRbzU3G7d7OrEXgfex2qnKJ5uA/W'),
  ('30000000-0000-4000-8000-000000000005', 'Eduarda Melo', 'eduarda.melo.seed@clickbeard.local', '$2b$10$qwTfYW7.OwImivdup6D6XeRukPRbzU3G7d7OrEXgfex2qnKJ5uA/W'),
  ('30000000-0000-4000-8000-000000000006', 'Felipe Nunes', 'felipe.nunes.seed@clickbeard.local', '$2b$10$qwTfYW7.OwImivdup6D6XeRukPRbzU3G7d7OrEXgfex2qnKJ5uA/W'),
  ('30000000-0000-4000-8000-000000000007', 'Gabriela Alves', 'gabriela.alves.seed@clickbeard.local', '$2b$10$qwTfYW7.OwImivdup6D6XeRukPRbzU3G7d7OrEXgfex2qnKJ5uA/W'),
  ('30000000-0000-4000-8000-000000000008', 'Henrique Martins', 'henrique.martins.seed@clickbeard.local', '$2b$10$qwTfYW7.OwImivdup6D6XeRukPRbzU3G7d7OrEXgfex2qnKJ5uA/W'),
  ('30000000-0000-4000-8000-000000000009', 'Isabela Costa', 'isabela.costa.seed@clickbeard.local', '$2b$10$qwTfYW7.OwImivdup6D6XeRukPRbzU3G7d7OrEXgfex2qnKJ5uA/W'),
  ('30000000-0000-4000-8000-000000000010', 'Joao Victor', 'joao.victor.seed@clickbeard.local', '$2b$10$qwTfYW7.OwImivdup6D6XeRukPRbzU3G7d7OrEXgfex2qnKJ5uA/W')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  email = EXCLUDED.email,
  password = EXCLUDED.password;

INSERT INTO users_roles ("userId", "roleId")
SELECT
  user_id,
  role_lookup.id
FROM (
  VALUES
    ('30000000-0000-4000-8000-000000000001'::uuid),
    ('30000000-0000-4000-8000-000000000002'::uuid),
    ('30000000-0000-4000-8000-000000000003'::uuid),
    ('30000000-0000-4000-8000-000000000004'::uuid),
    ('30000000-0000-4000-8000-000000000005'::uuid),
    ('30000000-0000-4000-8000-000000000006'::uuid),
    ('30000000-0000-4000-8000-000000000007'::uuid),
    ('30000000-0000-4000-8000-000000000008'::uuid),
    ('30000000-0000-4000-8000-000000000009'::uuid),
    ('30000000-0000-4000-8000-000000000010'::uuid)
) AS seed_users(user_id)
JOIN LATERAL (
  SELECT id
  FROM roles
  WHERE name = 'user'
  LIMIT 1
) AS role_lookup ON TRUE
ON CONFLICT DO NOTHING;

DELETE FROM schedules
WHERE "barberId" IN (
  '20000000-0000-4000-8000-000000000001'::uuid,
  '20000000-0000-4000-8000-000000000002'::uuid,
  '20000000-0000-4000-8000-000000000003'::uuid,
  '20000000-0000-4000-8000-000000000004'::uuid,
  '20000000-0000-4000-8000-000000000005'::uuid
)
AND date >= '2026-07-20T00:00:00.000Z'
AND date < '2026-07-27T00:00:00.000Z';

INSERT INTO schedules (id, "userId", "barberId", "specialtyId", date)
SELECT
  (
    substr(md5(schedule_rows.day_date::text || '-' || schedule_rows.barber_id::text || '-' || schedule_rows.slot_index::text), 1, 8) || '-' ||
    substr(md5(schedule_rows.day_date::text || '-' || schedule_rows.barber_id::text || '-' || schedule_rows.slot_index::text), 9, 4) || '-' ||
    '4' || substr(md5(schedule_rows.day_date::text || '-' || schedule_rows.barber_id::text || '-' || schedule_rows.slot_index::text), 14, 3) || '-' ||
    '8' || substr(md5(schedule_rows.day_date::text || '-' || schedule_rows.barber_id::text || '-' || schedule_rows.slot_index::text), 18, 3) || '-' ||
    substr(md5(schedule_rows.day_date::text || '-' || schedule_rows.barber_id::text || '-' || schedule_rows.slot_index::text), 21, 12)
  )::uuid AS id,
  sample_users.user_id,
  schedule_rows.barber_id,
  CASE
    WHEN schedule_rows.seq % 2 = 0 THEN barber_profiles.specialty_a
    ELSE barber_profiles.specialty_b
  END AS specialty_id,
  ((schedule_rows.day_date::text || 'T09:00:00.000Z')::timestamptz + schedule_rows.slot_index * INTERVAL '30 minutes') AS date
FROM (
  SELECT
    generated_slots.day_date,
    generated_slots.barber_id,
    generated_slots.slot_index,
    row_number() OVER (
      ORDER BY generated_slots.day_date, generated_slots.barber_id, generated_slots.slot_index
    ) AS seq
  FROM (
    SELECT
      slot_patterns.day_date,
      slot_patterns.barber_id,
      slot.slot_index
    FROM (
      VALUES
        (DATE '2026-07-20', '20000000-0000-4000-8000-000000000001'::uuid, ARRAY[0,1,2,3,4,5,6,7,8,9,10,11]::int[]),
        (DATE '2026-07-20', '20000000-0000-4000-8000-000000000002'::uuid, ARRAY[1,2,3,4,5,6,7,8,9,10,11,12]::int[]),
        (DATE '2026-07-20', '20000000-0000-4000-8000-000000000003'::uuid, ARRAY[0,1,2,3,4,5,6,7,8,9,10]::int[]),
        (DATE '2026-07-20', '20000000-0000-4000-8000-000000000004'::uuid, ARRAY[4,5,6,7,8,9,10,11,12,13,14,15]::int[]),
        (DATE '2026-07-20', '20000000-0000-4000-8000-000000000005'::uuid, ARRAY[2,3,4,5,6,7,8,9,10,11,12,13]::int[]),
        (DATE '2026-07-21', '20000000-0000-4000-8000-000000000001'::uuid, ARRAY[0,1,2,4,5,6,8,9,10,11]::int[]),
        (DATE '2026-07-21', '20000000-0000-4000-8000-000000000002'::uuid, ARRAY[0,1,3,4,6,7,8,10,11]::int[]),
        (DATE '2026-07-21', '20000000-0000-4000-8000-000000000003'::uuid, ARRAY[1,2,3,5,6,9,10]::int[]),
        (DATE '2026-07-21', '20000000-0000-4000-8000-000000000004'::uuid, ARRAY[0,2,3,4,7,8,9,12]::int[]),
        (DATE '2026-07-21', '20000000-0000-4000-8000-000000000005'::uuid, ARRAY[2,3,4,5,8,9,10]::int[]),
        (DATE '2026-07-22', '20000000-0000-4000-8000-000000000001'::uuid, ARRAY[0,3,6,9]::int[]),
        (DATE '2026-07-22', '20000000-0000-4000-8000-000000000002'::uuid, ARRAY[1,2,7]::int[]),
        (DATE '2026-07-22', '20000000-0000-4000-8000-000000000003'::uuid, ARRAY[4,5,6,12]::int[]),
        (DATE '2026-07-22', '20000000-0000-4000-8000-000000000004'::uuid, ARRAY[0,1,8]::int[]),
        (DATE '2026-07-22', '20000000-0000-4000-8000-000000000005'::uuid, ARRAY[3,10,11]::int[]),
        (DATE '2026-07-23', '20000000-0000-4000-8000-000000000001'::uuid, ARRAY[0,1,2,3,4,5,6]::int[]),
        (DATE '2026-07-23', '20000000-0000-4000-8000-000000000002'::uuid, ARRAY[0,1,2,3,4,5]::int[]),
        (DATE '2026-07-23', '20000000-0000-4000-8000-000000000003'::uuid, ARRAY[1,2,3,4,5,6]::int[]),
        (DATE '2026-07-23', '20000000-0000-4000-8000-000000000004'::uuid, ARRAY[0,1,2,4,5]::int[]),
        (DATE '2026-07-23', '20000000-0000-4000-8000-000000000005'::uuid, ARRAY[2,3,4,5,6]::int[]),
        (DATE '2026-07-24', '20000000-0000-4000-8000-000000000001'::uuid, ARRAY[8,9,10,11,12,13,14]::int[]),
        (DATE '2026-07-24', '20000000-0000-4000-8000-000000000002'::uuid, ARRAY[7,8,9,10,11,12]::int[]),
        (DATE '2026-07-24', '20000000-0000-4000-8000-000000000003'::uuid, ARRAY[9,10,11,12,13]::int[]),
        (DATE '2026-07-24', '20000000-0000-4000-8000-000000000004'::uuid, ARRAY[6,7,8,9,10,11,12]::int[]),
        (DATE '2026-07-24', '20000000-0000-4000-8000-000000000005'::uuid, ARRAY[8,9,10,11,12,13]::int[]),
        (DATE '2026-07-25', '20000000-0000-4000-8000-000000000001'::uuid, ARRAY[1,5,9]::int[]),
        (DATE '2026-07-25', '20000000-0000-4000-8000-000000000002'::uuid, ARRAY[2,6]::int[]),
        (DATE '2026-07-25', '20000000-0000-4000-8000-000000000003'::uuid, ARRAY[0,4,8]::int[]),
        (DATE '2026-07-25', '20000000-0000-4000-8000-000000000004'::uuid, ARRAY[3,7]::int[]),
        (DATE '2026-07-25', '20000000-0000-4000-8000-000000000005'::uuid, ARRAY[5,6,10]::int[]),
        (DATE '2026-07-26', '20000000-0000-4000-8000-000000000001'::uuid, ARRAY[0,1,4,5,8,9,12]::int[]),
        (DATE '2026-07-26', '20000000-0000-4000-8000-000000000002'::uuid, ARRAY[2,3,6,7,10,11]::int[]),
        (DATE '2026-07-26', '20000000-0000-4000-8000-000000000003'::uuid, ARRAY[1,4,5,6,9,12]::int[]),
        (DATE '2026-07-26', '20000000-0000-4000-8000-000000000004'::uuid, ARRAY[0,2,5,7,8,10]::int[]),
        (DATE '2026-07-26', '20000000-0000-4000-8000-000000000005'::uuid, ARRAY[3,4,7,8,11,12]::int[])
    ) AS slot_patterns(day_date, barber_id, slot_indexes)
    CROSS JOIN LATERAL unnest(slot_patterns.slot_indexes) AS slot(slot_index)
  ) AS generated_slots
) AS schedule_rows
JOIN (
  VALUES
    ('20000000-0000-4000-8000-000000000001'::uuid, '10000000-0000-4000-8000-000000000001'::uuid, '10000000-0000-4000-8000-000000000002'::uuid),
    ('20000000-0000-4000-8000-000000000002'::uuid, '10000000-0000-4000-8000-000000000001'::uuid, '10000000-0000-4000-8000-000000000003'::uuid),
    ('20000000-0000-4000-8000-000000000003'::uuid, '10000000-0000-4000-8000-000000000002'::uuid, '10000000-0000-4000-8000-000000000005'::uuid),
    ('20000000-0000-4000-8000-000000000004'::uuid, '10000000-0000-4000-8000-000000000001'::uuid, '10000000-0000-4000-8000-000000000004'::uuid),
    ('20000000-0000-4000-8000-000000000005'::uuid, '10000000-0000-4000-8000-000000000002'::uuid, '10000000-0000-4000-8000-000000000004'::uuid)
) AS barber_profiles(barber_id, specialty_a, specialty_b)
  ON barber_profiles.barber_id = schedule_rows.barber_id
JOIN (
  VALUES
    (1, '30000000-0000-4000-8000-000000000001'::uuid),
    (2, '30000000-0000-4000-8000-000000000002'::uuid),
    (3, '30000000-0000-4000-8000-000000000003'::uuid),
    (4, '30000000-0000-4000-8000-000000000004'::uuid),
    (5, '30000000-0000-4000-8000-000000000005'::uuid),
    (6, '30000000-0000-4000-8000-000000000006'::uuid),
    (7, '30000000-0000-4000-8000-000000000007'::uuid),
    (8, '30000000-0000-4000-8000-000000000008'::uuid),
    (9, '30000000-0000-4000-8000-000000000009'::uuid),
    (10, '30000000-0000-4000-8000-000000000010'::uuid)
) AS sample_users(position, user_id)
  ON sample_users.position = ((schedule_rows.seq - 1) % 10) + 1;

COMMIT;
