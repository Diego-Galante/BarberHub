-- 1) Limpeza ordem inversa (filhos → pais → tipos)
DROP TABLE IF EXISTS schedulings;
DROP TABLE IF EXISTS blocks;
DROP TABLE IF EXISTS works;
DROP TABLE IF EXISTS business_hours;
DROP TABLE IF EXISTS services;
DROP TABLE IF EXISTS professionals;
DROP TABLE IF EXISTS barbershops;
DROP TABLE IF EXISTS users;
DROP TYPE IF EXISTS status;
DROP TYPE IF EXISTS role;

-- 2) Tipos
CREATE TYPE role AS ENUM ('CLIENT', 'OWNER');
CREATE TYPE status AS ENUM ('SCHEDULED', 'COMPLETED', 'CANCELED');

-- 3) Tabelas ordem pai → filho
CREATE TABLE users (
    id_users SERIAL PRIMARY KEY, 
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE, 
    phone VARCHAR(255) NOT NULL UNIQUE, 
    password TEXT NOT NULL, 
    role role NOT NULL
);

CREATE TABLE barbershops (
    id_barbershops SERIAL PRIMARY KEY, 
    name VARCHAR(255) NOT NULL, 
    email VARCHAR(255) UNIQUE NOT NULL, 
    phone VARCHAR(255) NOT NULL, 
    city VARCHAR(255) NOT NULL, 
    address VARCHAR(255) NOT NULL, 
    id_users INT NOT NULL REFERENCES users(id_users) ON DELETE CASCADE
);

CREATE TABLE professionals (
    id_professionals SERIAL PRIMARY KEY, 
    name VARCHAR(255) NOT NULL, 
    active BOOLEAN NOT NULL DEFAULT True,
    id_barbershops INT NOT NULL REFERENCES barbershops(id_barbershops) ON DELETE CASCADE
);

CREATE TABLE services (
    id_services SERIAL PRIMARY KEY, 
    name VARCHAR(200) NOT NULL, 
    price DECIMAL(10,2) NOT NULL CHECK (price > 0), 
    duration INTEGER NOT NULL CHECK (duration > 0), 
    image_url TEXT, 
    id_barbershops INT NOT NULL REFERENCES barbershops(id_barbershops) ON DELETE CASCADE
);

CREATE TABLE business_hours (
    id_business_hours SERIAL PRIMARY KEY, 
    day_of_week INTEGER NOT NULL CHECK (day_of_week BETWEEN 0 AND 6), 
    opens_at TIME NOT NULL, 
    closes_at TIME NOT NULL,
    break_start TIME,
    break_end TIME,
    id_barbershops INT NOT NULL REFERENCES barbershops(id_barbershops) ON DELETE CASCADE,
    UNIQUE (id_barbershops, day_of_week),
    CHECK(opens_at < closes_at),
    CHECK (opens_at < break_start AND break_start < break_end AND break_end < closes_at),
    CHECK ((break_start IS NULL) = (break_end IS NULL))
);

CREATE TABLE works (
    id_works SERIAL PRIMARY KEY,
    id_professionals INT NOT NULL REFERENCES professionals(id_professionals) ON DELETE CASCADE, 
    id_services INT NOT NULL REFERENCES services(id_services) ON DELETE CASCADE,
    UNIQUE(id_professionals, id_services)
);

CREATE TABLE blocks (
    id_blocks SERIAL PRIMARY KEY,
    id_barbershops INT NOT NULL REFERENCES barbershops(id_barbershops) ON DELETE CASCADE,
    id_professionals INT NULL REFERENCES professionals(id_professionals) ON DELETE CASCADE,
    starts_at TIMESTAMPTZ NOT NULL,
    ends_at TIMESTAMPTZ NOT NULL,
    reason text,
    CHECK (starts_at < ends_at)
);

CREATE TABLE schedulings (
    id_schedulings SERIAL PRIMARY KEY, 
    starts_at TIMESTAMPTZ NOT NULL, 
    ends_at TIMESTAMPTZ NOT NULL, 
    cancel_reason TEXT, 
    status status NOT NULL DEFAULT 'SCHEDULED', 
    id_users INT NOT NULL REFERENCES users(id_users) ON DELETE RESTRICT,
    id_barbershops INT NOT NULL REFERENCES barbershops(id_barbershops) ON DELETE RESTRICT, 
    id_services INT NOT NULL REFERENCES services(id_services) ON DELETE RESTRICT,
    id_professionals INT NOT NULL REFERENCES professionals(id_professionals) ON DELETE RESTRICT,
    CHECK ( starts_at < ends_at)
);


