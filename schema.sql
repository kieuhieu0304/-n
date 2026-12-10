-- Chạy toàn bộ file này trong SQL Server Management Studio (SSMS)
IF DB_ID('clinic') IS NULL CREATE DATABASE clinic;
GO
USE clinic;
GO

IF OBJECT_ID('users', 'U') IS NULL
CREATE TABLE users (
  id INT IDENTITY(1,1) PRIMARY KEY,
  full_name NVARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  phone VARCHAR(20) NULL,
  role VARCHAR(10) NOT NULL DEFAULT 'patient' CHECK (role IN ('patient', 'doctor', 'admin')),
  created_at DATETIME2 NOT NULL DEFAULT SYSDATETIME()
);
GO

IF OBJECT_ID('specialties', 'U') IS NULL
CREATE TABLE specialties (
  id INT IDENTITY(1,1) PRIMARY KEY,
  name NVARCHAR(100) NOT NULL UNIQUE,
  description NVARCHAR(MAX) NULL
);
GO

IF OBJECT_ID('doctors', 'U') IS NULL
CREATE TABLE doctors (
  id INT IDENTITY(1,1) PRIMARY KEY,
  user_id INT NOT NULL UNIQUE,
  specialty_id INT NOT NULL,
  bio NVARCHAR(MAX) NULL,
  experience_years INT NOT NULL DEFAULT 0,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (specialty_id) REFERENCES specialties(id)
);
GO

IF OBJECT_ID('schedules', 'U') IS NULL
CREATE TABLE schedules (
  id INT IDENTITY(1,1) PRIMARY KEY,
  doctor_id INT NOT NULL,
  work_date DATE NOT NULL,
  start_time TIME(0) NOT NULL,
  end_time TIME(0) NOT NULL,
  is_booked BIT NOT NULL DEFAULT 0,
  CONSTRAINT uq_slot UNIQUE (doctor_id, work_date, start_time),
  FOREIGN KEY (doctor_id) REFERENCES doctors(id) ON DELETE CASCADE
);
GO

IF OBJECT_ID('appointments', 'U') IS NULL
CREATE TABLE appointments (
  id INT IDENTITY(1,1) PRIMARY KEY,
  patient_id INT NOT NULL,
  doctor_id INT NOT NULL,
  schedule_id INT NOT NULL,
  status VARCHAR(10) NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'cancelled', 'done')),
  reason NVARCHAR(255) NULL,
  created_at DATETIME2 NOT NULL DEFAULT SYSDATETIME(),
  FOREIGN KEY (patient_id) REFERENCES users(id),
  FOREIGN KEY (doctor_id) REFERENCES doctors(id),
  FOREIGN KEY (schedule_id) REFERENCES schedules(id)
);
GO

IF OBJECT_ID('medical_records', 'U') IS NULL
CREATE TABLE medical_records (
  id INT IDENTITY(1,1) PRIMARY KEY,
  appointment_id INT NOT NULL UNIQUE,
  diagnosis NVARCHAR(MAX) NULL,
  prescription NVARCHAR(MAX) NULL,
  notes NVARCHAR(MAX) NULL,
  created_at DATETIME2 NOT NULL DEFAULT SYSDATETIME(),
  FOREIGN KEY (appointment_id) REFERENCES appointments(id) ON DELETE CASCADE
);
GO

IF OBJECT_ID('articles', 'U') IS NULL
CREATE TABLE articles (
  id INT IDENTITY(1,1) PRIMARY KEY,
  category VARCHAR(10) NOT NULL CHECK (category IN ('drug', 'herb', 'disease', 'body')),
  title NVARCHAR(200) NOT NULL,
  summary NVARCHAR(500) NULL,
  content NVARCHAR(MAX) NOT NULL,
  author NVARCHAR(100) NULL,
  image_url NVARCHAR(500) NULL,
  icon NVARCHAR(10) NULL,
  updated_at DATE NOT NULL DEFAULT CAST(GETDATE() AS date)
);
GO

IF OBJECT_ID('reviews', 'U') IS NULL
CREATE TABLE reviews (
  id INT IDENTITY(1,1) PRIMARY KEY,
  appointment_id INT NOT NULL UNIQUE,
  patient_id INT NOT NULL,
  doctor_id INT NOT NULL,
  rating TINYINT NOT NULL CHECK (rating BETWEEN 1 AND 5),
  comment NVARCHAR(500) NULL,
  created_at DATETIME2 NOT NULL DEFAULT SYSDATETIME(),
  FOREIGN KEY (appointment_id) REFERENCES appointments(id) ON DELETE CASCADE,
  FOREIGN KEY (patient_id) REFERENCES users(id),
  FOREIGN KEY (doctor_id) REFERENCES doctors(id)
)
GO

IF OBJECT_ID('medicines', 'U') IS NULL
CREATE TABLE medicines (
  id INT IDENTITY(1,1) PRIMARY KEY,
  name NVARCHAR(150) NOT NULL UNIQUE,
  unit NVARCHAR(30) NOT NULL,
  stock INT NOT NULL DEFAULT 0 CHECK (stock >= 0),
  price INT NOT NULL DEFAULT 0 CHECK (price >= 0),
  note NVARCHAR(255) NULL,
  image_url NVARCHAR(500) NULL
)
GO

IF OBJECT_ID('stock_movements', 'U') IS NULL
CREATE TABLE stock_movements (
  id INT IDENTITY(1,1) PRIMARY KEY,
  medicine_id INT NOT NULL,
  quantity_change INT NOT NULL,
  reason NVARCHAR(150) NULL,
  appointment_id INT NULL,
  created_at DATETIME2 NOT NULL DEFAULT SYSDATETIME(),
  FOREIGN KEY (medicine_id) REFERENCES medicines(id) ON DELETE CASCADE
)
GO

IF OBJECT_ID('prescription_items', 'U') IS NULL
CREATE TABLE prescription_items (
  id INT IDENTITY(1,1) PRIMARY KEY,
  appointment_id INT NOT NULL,
  medicine_id INT NOT NULL,
  quantity INT NOT NULL CHECK (quantity > 0),
  dosage NVARCHAR(200) NULL,
  FOREIGN KEY (appointment_id) REFERENCES appointments(id) ON DELETE CASCADE,
  FOREIGN KEY (medicine_id) REFERENCES medicines(id)
)
GO

IF OBJECT_ID('notifications', 'U') IS NULL
CREATE TABLE notifications (
  id INT IDENTITY(1,1) PRIMARY KEY,
  user_id INT NOT NULL,
  message NVARCHAR(300) NOT NULL,
  link NVARCHAR(200) NULL,
  is_read BIT NOT NULL DEFAULT 0,
  created_at DATETIME2 NOT NULL DEFAULT SYSDATETIME(),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
)
GO

-- Tạo tài khoản đăng nhập riêng cho ứng dụng (khớp với file .env)
USE master;
GO
IF NOT EXISTS (SELECT 1 FROM sys.server_principals WHERE name = 'clinic_user')
  CREATE LOGIN clinic_user WITH PASSWORD = 'Clinic@12345', CHECK_POLICY = OFF;
GO
USE clinic;
GO
IF NOT EXISTS (SELECT 1 FROM sys.database_principals WHERE name = 'clinic_user')
  CREATE USER clinic_user FOR LOGIN clinic_user;
GO
ALTER ROLE db_owner ADD MEMBER clinic_user;
GO
