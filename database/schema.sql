-- Dr. Senz Medical Platform Database Schema
-- Neon PostgreSQL Database Setup

-- Enable necessary extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Users table (patients and doctors)
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    name VARCHAR(255) NOT NULL,
    phone VARCHAR(20),
    user_type VARCHAR(20) NOT NULL CHECK (user_type IN ('patient', 'doctor')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Doctors table (extended info for doctors)
CREATE TABLE doctors (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    specialty VARCHAR(100) NOT NULL,
    license_number VARCHAR(50) UNIQUE,
    experience_years INTEGER DEFAULT 0,
    rating DECIMAL(3,2) DEFAULT 0.0,
    bio TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Patients table (extended info for patients)
CREATE TABLE patients (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    date_of_birth DATE,
    gender VARCHAR(10),
    emergency_contact VARCHAR(255),
    emergency_phone VARCHAR(20),
    medical_history TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Appointments table
CREATE TABLE appointments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    patient_id UUID REFERENCES patients(id) ON DELETE CASCADE,
    doctor_id UUID REFERENCES doctors(id) ON DELETE CASCADE,
    appointment_date TIMESTAMP WITH TIME ZONE NOT NULL,
    duration_minutes INTEGER DEFAULT 30,
    status VARCHAR(20) DEFAULT 'scheduled' CHECK (status IN ('scheduled', 'completed', 'cancelled', 'rescheduled')),
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Vital signs table
CREATE TABLE vital_signs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    patient_id UUID REFERENCES patients(id) ON DELETE CASCADE,
    height_cm DECIMAL(5,2),
    weight_kg DECIMAL(5,2),
    blood_pressure_systolic INTEGER,
    blood_pressure_diastolic INTEGER,
    heart_rate INTEGER,
    temperature_celsius DECIMAL(4,2),
    recorded_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    recorded_by UUID REFERENCES users(id)
);

-- Medical records table
CREATE TABLE medical_records (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    patient_id UUID REFERENCES patients(id) ON DELETE CASCADE,
    doctor_id UUID REFERENCES doctors(id) ON DELETE CASCADE,
    record_type VARCHAR(50) NOT NULL,
    title VARCHAR(255) NOT NULL,
    content TEXT,
    file_url VARCHAR(500),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Notifications table
CREATE TABLE notifications (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    message TEXT NOT NULL,
    type VARCHAR(50) DEFAULT 'info',
    is_read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_appointments_patient_id ON appointments(patient_id);
CREATE INDEX idx_appointments_doctor_id ON appointments(doctor_id);
CREATE INDEX idx_appointments_date ON appointments(appointment_date);
CREATE INDEX idx_vital_signs_patient_id ON vital_signs(patient_id);
CREATE INDEX idx_notifications_user_id ON notifications(user_id);
CREATE INDEX idx_notifications_unread ON notifications(user_id, is_read) WHERE is_read = FALSE;

-- Insert sample data
INSERT INTO users (email, password_hash, name, phone, user_type) VALUES
('john.smith@example.com', crypt('password123', gen_salt('bf')), 'John Smith', '+1-555-0123', 'patient'),
('dr.johnson@example.com', crypt('password123', gen_salt('bf')), 'Dr. Sarah Johnson', '+1-555-0124', 'doctor'),
('dr.wilson@example.com', crypt('password123', gen_salt('bf')), 'Dr. Michael Wilson', '+1-555-0125', 'doctor');

-- Insert sample doctors
INSERT INTO doctors (user_id, specialty, license_number, experience_years, rating, bio) VALUES
((SELECT id FROM users WHERE email = 'dr.johnson@example.com'), 'Cardiology', 'MD123456', 15, 4.8, 'Experienced cardiologist specializing in heart conditions.'),
((SELECT id FROM users WHERE email = 'dr.wilson@example.com'), 'Neurology', 'MD123457', 12, 4.6, 'Expert neurologist with focus on brain and nervous system disorders.');

-- Insert sample patient
INSERT INTO patients (user_id, date_of_birth, gender, emergency_contact, emergency_phone, medical_history) VALUES
((SELECT id FROM users WHERE email = 'john.smith@example.com'), '1985-03-15', 'Male', 'Jane Smith', '+1-555-0126', 'No significant medical history.');

-- Insert sample vital signs
INSERT INTO vital_signs (patient_id, height_cm, weight_kg, blood_pressure_systolic, blood_pressure_diastolic, heart_rate, temperature_celsius) VALUES
((SELECT id FROM patients WHERE user_id = (SELECT id FROM users WHERE email = 'john.smith@example.com')), 175.0, 70.0, 120, 80, 72, 36.5);

-- Insert sample notifications
INSERT INTO notifications (user_id, title, message, type) VALUES
((SELECT id FROM users WHERE email = 'john.smith@example.com'), 'Appointment Reminder', 'You have an appointment tomorrow at 10:00 AM', 'reminder'),
((SELECT id FROM users WHERE email = 'john.smith@example.com'), 'Test Results Available', 'Your recent blood test results are now available', 'info'),
((SELECT id FROM users WHERE email = 'john.smith@example.com'), 'Prescription Ready', 'Your prescription is ready for pickup', 'success');
