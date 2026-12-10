// Các bảng bổ sung: đánh giá, kho thuốc, đơn thuốc, thông báo
module.exports = [
`IF OBJECT_ID('reviews', 'U') IS NULL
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
)`,
`IF OBJECT_ID('medicines', 'U') IS NULL
CREATE TABLE medicines (
  id INT IDENTITY(1,1) PRIMARY KEY,
  name NVARCHAR(150) NOT NULL UNIQUE,
  unit NVARCHAR(30) NOT NULL,
  stock INT NOT NULL DEFAULT 0 CHECK (stock >= 0),
  price INT NOT NULL DEFAULT 0 CHECK (price >= 0),
  note NVARCHAR(255) NULL,
  image_url NVARCHAR(500) NULL
)`,
`IF COL_LENGTH('medicines', 'image_url') IS NULL ALTER TABLE medicines ADD image_url NVARCHAR(500) NULL`,
`IF OBJECT_ID('stock_movements', 'U') IS NULL
CREATE TABLE stock_movements (
  id INT IDENTITY(1,1) PRIMARY KEY,
  medicine_id INT NOT NULL,
  quantity_change INT NOT NULL,
  reason NVARCHAR(150) NULL,
  appointment_id INT NULL,
  created_at DATETIME2 NOT NULL DEFAULT SYSDATETIME(),
  FOREIGN KEY (medicine_id) REFERENCES medicines(id) ON DELETE CASCADE
)`,
`IF OBJECT_ID('prescription_items', 'U') IS NULL
CREATE TABLE prescription_items (
  id INT IDENTITY(1,1) PRIMARY KEY,
  appointment_id INT NOT NULL,
  medicine_id INT NOT NULL,
  quantity INT NOT NULL CHECK (quantity > 0),
  dosage NVARCHAR(200) NULL,
  FOREIGN KEY (appointment_id) REFERENCES appointments(id) ON DELETE CASCADE,
  FOREIGN KEY (medicine_id) REFERENCES medicines(id)
)`,
`IF OBJECT_ID('notifications', 'U') IS NULL
CREATE TABLE notifications (
  id INT IDENTITY(1,1) PRIMARY KEY,
  user_id INT NOT NULL,
  message NVARCHAR(300) NOT NULL,
  link NVARCHAR(200) NULL,
  is_read BIT NOT NULL DEFAULT 0,
  created_at DATETIME2 NOT NULL DEFAULT SYSDATETIME(),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
)`
];
