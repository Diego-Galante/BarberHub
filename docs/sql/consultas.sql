-- Os serviços de uma barbearia, com preço e duração.
SELECT bk.name AS barbearia, s.name AS serviço, s.duration AS duracao, s.price AS preco
FROM services s
INNER JOIN barbershops bk ON bk.id_barbershops = s.id_barbershops
WHERE bk.id_barbershops = 1;

-- A agenda do dia de um profissional, com o nome do cliente e do serviço.
SELECT s.name AS serviço, s.duration AS duração_min, s.price AS preço, c.name AS cliente, sc.starts_at AS data_inicio, sc.ends_at AS data_final 
FROM schedulings sc
JOIN services s ON sc.id_services = s.id_services
JOIN users c ON sc.id_users = c.id_users
WHERE sc.id_professionals = 1
    AND sc.starts_at >= '2026-12-08 00:00:00-03'
    AND sc.starts_at < '2026-12-09 00:00:00-03'
ORDER BY sc.starts_at;

-- O faturamento por barbearia, contando só os agendamentos COMPLETED.
SELECT sc.id_barbershops AS id, SUM(s.price) AS total
FROM schedulings sc
JOIN services s ON sc.id_services = s.id_services
WHERE sc.status = 'COMPLETED'
GROUP BY sc.id_barbershops;

-- Quais profissionais fazem "Corte"
SELECT p.name AS profissional
FROM works w
JOIN professionals p ON w.id_professionals = p.id_professionals
JOIN services s ON w.id_services = s.id_services
WHERE s.name = 'Corte';

-- Os horários de funcionamento de uma barbearia, ordenados pelo dia da semana.
SELECT bh.day_of_week AS dia_da_semana, bh.opens_at AS abertura, bh.break_start AS inicio_pausa, bh.break_end AS final_pausa, bh.closes_at AS fechamento
FROM business_hours bh
WHERE bh.id_barbershops = 1
ORDER BY bh.day_of_week;

-- Os agendamentos cancelados, com o motivo.
SELECT sc.id_schedulings AS id ,sc.cancel_reason AS motivo, c.name As cliente, sc.starts_at AS horario_inicio
FROM schedulings sc
JOIN users c ON sc.id_users = c.id_users
WHERE sc.status = 'CANCELED';

-- Quantos agendamentos cada profissional tem, inclusive quem tem zero.
SELECT p.name AS profissional, COUNT(sc.id_schedulings) AS qtd_agendamentos
FROM professionals p
LEFT JOIN schedulings sc ON sc.id_professionals = p.id_professionals
GROUP BY p.id_professionals
ORDER BY qtd_agendamentos DESC;

-- Os clientes que nunca agendaram 
SELECT c.name AS cliente
FROM users c
LEFT JOIN schedulings sc ON sc.id_users = c.id_users
WHERE c.role = 'CLIENT'
    AND sc.status IS NULL;

-- As barbearias de uma cidade.
SELECT bs.name AS barbearia
FROM barbershops bs
WHERE bs.city = 'Ribeirão Preto';

-- Os bloqueios ativos num certo dia.
SELECT bk.starts_at AS inicio, bk.ends_at AS final, bk.reason AS motivo
FROM blocks bk
WHERE bk.ends_at > '2026-12-16 00:00:00-03' 
    AND bk.starts_at < '2026-12-17 00:00:00-03';

-- Sobreposição de horários
SELECT sc.id_schedulings AS agendamento, sc.id_professionals AS profissional, sc.starts_at AS data_inicio, sc.ends_at AS data_final
FROM schedulings sc
WHERE sc.id_professionals = 1 
    AND sc.ends_at > '2026-12-14 14:50:00-03'
    AND sc.starts_at < '2026-12-14 15:10:00-03'
    AND sc.status <> 'CANCELED';
