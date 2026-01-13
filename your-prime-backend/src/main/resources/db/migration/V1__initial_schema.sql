-- V1__initial_schema.sql
-- Your Prime Database Schema

-- Users table
CREATE TABLE users (
    id BIGSERIAL PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    email VARCHAR(100) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    first_name VARCHAR(100),
    last_name VARCHAR(100),
    preferences TEXT,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP
);

-- Training Programs table
CREATE TABLE training_programs (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    type VARCHAR(50),
    duration_weeks INTEGER,
    start_date DATE,
    end_date DATE,
    active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP
);

-- Workouts table
CREATE TABLE workouts (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    training_program_id BIGINT REFERENCES training_programs(id) ON DELETE SET NULL,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    date DATE NOT NULL,
    start_time TIME,
    end_time TIME,
    day_of_week VARCHAR(50),
    completed BOOLEAN NOT NULL DEFAULT FALSE,
    notes TEXT,
    total_volume DOUBLE PRECISION,
    average_rpe DOUBLE PRECISION,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP
);

-- Exercises table
CREATE TABLE exercises (
    id BIGSERIAL PRIMARY KEY,
    workout_id BIGINT NOT NULL REFERENCES workouts(id) ON DELETE CASCADE,
    name VARCHAR(100) NOT NULL,
    muscle_group VARCHAR(50),
    category VARCHAR(50),
    equipment VARCHAR(50),
    instructions TEXT,
    order_index INTEGER,
    target_sets INTEGER,
    target_reps INTEGER,
    target_weight DOUBLE PRECISION,
    notes TEXT,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Set Records table
CREATE TABLE set_records (
    id BIGSERIAL PRIMARY KEY,
    exercise_id BIGINT NOT NULL REFERENCES exercises(id) ON DELETE CASCADE,
    set_number INTEGER NOT NULL,
    weight DOUBLE PRECISION NOT NULL,
    reps INTEGER NOT NULL,
    rpe DOUBLE PRECISION,
    set_type VARCHAR(20),
    rest_seconds INTEGER,
    tempo DOUBLE PRECISION,
    notes TEXT,
    completed BOOLEAN DEFAULT TRUE,
    timestamp TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Combat Sessions table
CREATE TABLE combat_sessions (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    type VARCHAR(50) NOT NULL,
    title VARCHAR(100),
    description TEXT,
    date DATE NOT NULL,
    start_time TIME,
    end_time TIME,
    duration_minutes INTEGER NOT NULL,
    intensity INTEGER NOT NULL CHECK (intensity >= 1 AND intensity <= 10),
    rounds INTEGER,
    round_duration_seconds INTEGER,
    rest_between_rounds_seconds INTEGER,
    opponent VARCHAR(100),
    location VARCHAR(100),
    techniques TEXT,
    notes TEXT,
    calories_burned INTEGER,
    heart_rate_avg DOUBLE PRECISION,
    heart_rate_max DOUBLE PRECISION,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP
);

-- Progression Logs table
CREATE TABLE progression_logs (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    week_number INTEGER NOT NULL,
    year INTEGER NOT NULL,
    week_start_date DATE NOT NULL,
    week_end_date DATE NOT NULL,
    total_volume DOUBLE PRECISION NOT NULL,
    previous_week_volume DOUBLE PRECISION,
    volume_change DOUBLE PRECISION,
    volume_change_percent DOUBLE PRECISION,
    average_rpe DOUBLE PRECISION NOT NULL,
    previous_week_rpe DOUBLE PRECISION,
    rpe_change DOUBLE PRECISION,
    total_sets INTEGER,
    total_reps INTEGER,
    workouts_completed INTEGER,
    combat_sessions_completed INTEGER,
    total_training_minutes INTEGER,
    notes TEXT,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(user_id, week_number, year)
);

-- Deload Flags table
CREATE TABLE deload_flags (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    triggered BOOLEAN NOT NULL DEFAULT FALSE,
    reason VARCHAR(100) NOT NULL,
    recommended_action TEXT,
    flag_date DATE NOT NULL,
    current_average_rpe DOUBLE PRECISION,
    rpe_threshold DOUBLE PRECISION,
    current_volume DOUBLE PRECISION,
    volume_threshold DOUBLE PRECISION,
    consecutive_high_rpe_days INTEGER,
    severity VARCHAR(20),
    acknowledged BOOLEAN DEFAULT FALSE,
    acknowledged_at TIMESTAMP,
    notes TEXT,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Indexes for better query performance
CREATE INDEX idx_workouts_user_date ON workouts(user_id, date);
CREATE INDEX idx_workouts_date ON workouts(date);
CREATE INDEX idx_exercises_workout ON exercises(workout_id);
CREATE INDEX idx_set_records_exercise ON set_records(exercise_id);
CREATE INDEX idx_combat_sessions_user_date ON combat_sessions(user_id, date);
CREATE INDEX idx_progression_logs_user_week ON progression_logs(user_id, year, week_number);
CREATE INDEX idx_deload_flags_user ON deload_flags(user_id, acknowledged);
