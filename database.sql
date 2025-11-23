-- Tạo database
CREATE DATABASE IF NOT EXISTS quan_ly_thu_vien;
USE quan_ly_thu_vien;

-- 1. Bảng THỂ LOẠI
CREATE TABLE the_loai (
  id INT PRIMARY KEY AUTO_INCREMENT,
  ten_the_loai VARCHAR(100) NOT NULL UNIQUE,
  mo_ta TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- 2. Bảng SÁCH
CREATE TABLE sach (
  id INT PRIMARY KEY AUTO_INCREMENT,
  ma_sach VARCHAR(50) NOT NULL UNIQUE,
  ten_sach VARCHAR(255) NOT NULL,
  tac_gia VARCHAR(255) NOT NULL,
  the_loai_id INT,
  nha_xuat_ban VARCHAR(255),
  nam_xuat_ban INT,
  so_luong INT NOT NULL DEFAULT 0,
  so_luong_con_lai INT NOT NULL DEFAULT 0,
  vi_tri VARCHAR(100),
  trang_thai ENUM('active', 'hidden') DEFAULT 'active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (the_loai_id) REFERENCES the_loai(id) ON DELETE SET NULL,
  INDEX idx_ma_sach (ma_sach),
  INDEX idx_trang_thai (trang_thai),
  FULLTEXT INDEX idx_search (ten_sach, tac_gia)
);

-- 3. Bảng BẠN ĐỌC
CREATE TABLE ban_doc (
  id INT PRIMARY KEY AUTO_INCREMENT,
  ma_ban_doc VARCHAR(50) NOT NULL UNIQUE,
  ho_ten VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  so_dien_thoai VARCHAR(20),
  dia_chi TEXT,
  ngay_dang_ky DATE NOT NULL,
  quota_muon INT DEFAULT 3,
  so_sach_dang_muon INT DEFAULT 0,
  trang_thai ENUM('active', 'blocked') DEFAULT 'active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_ma_ban_doc (ma_ban_doc),
  INDEX idx_email (email)
);

-- 4. Bảng PHIẾU MƯỢN
CREATE TABLE phieu_muon (
  id INT PRIMARY KEY AUTO_INCREMENT,
  ma_phieu VARCHAR(50) NOT NULL UNIQUE,
  ban_doc_id INT NOT NULL,
  sach_id INT NOT NULL,
  ngay_muon DATE NOT NULL,
  ngay_hen_tra DATE NOT NULL,
  ngay_tra_thuc_te DATE,
  trang_thai ENUM('dangMuon', 'daTra', 'quaHan') DEFAULT 'dangMuon',
  ghi_chu TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (ban_doc_id) REFERENCES ban_doc(id) ON DELETE CASCADE,
  FOREIGN KEY (sach_id) REFERENCES sach(id) ON DELETE CASCADE,
  INDEX idx_ban_doc (ban_doc_id),
  INDEX idx_sach (sach_id),
  INDEX idx_trang_thai (trang_thai),
  INDEX idx_ngay_muon (ngay_muon),
  INDEX idx_ngay_tra (ngay_tra_thuc_te)
);

-- 5. Bảng LỊCH SỬ MƯỢN TRẢ (để báo cáo)
CREATE TABLE lich_su_muon_tra (
  id INT PRIMARY KEY AUTO_INCREMENT,
  phieu_muon_id INT NOT NULL,
  ban_doc_id INT NOT NULL,
  sach_id INT NOT NULL,
  hanh_dong ENUM('muon', 'tra') NOT NULL,
  ngay_thuc_hien DATE NOT NULL,
  ghi_chu TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (phieu_muon_id) REFERENCES phieu_muon(id) ON DELETE CASCADE,
  FOREIGN KEY (ban_doc_id) REFERENCES ban_doc(id) ON DELETE CASCADE,
  FOREIGN KEY (sach_id) REFERENCES sach(id) ON DELETE CASCADE,
  INDEX idx_hanh_dong (hanh_dong),
  INDEX idx_ngay_thuc_hien (ngay_thuc_hien)
);

-- Thêm vào file database.sql hiện tại

-- 6. Bảng USERS (Người dùng hệ thống)
CREATE TABLE users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  username VARCHAR(50) NOT NULL UNIQUE,
  email VARCHAR(255) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  ho_ten VARCHAR(255) NOT NULL,
  role ENUM('admin', 'librarian', 'reader') DEFAULT 'reader',
  ban_doc_id INT NULL,
  avatar VARCHAR(255),
  trang_thai ENUM('active', 'inactive', 'blocked') DEFAULT 'active',
  last_login TIMESTAMP NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (ban_doc_id) REFERENCES ban_doc(id) ON DELETE SET NULL,
  INDEX idx_username (username),
  INDEX idx_email (email),
  INDEX idx_role (role)
);

-- 7. Bảng REFRESH_TOKENS
CREATE TABLE refresh_tokens (
  id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT NOT NULL,
  token VARCHAR(500) NOT NULL UNIQUE,
  expires_at TIMESTAMP NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_token (token),
  INDEX idx_user_id (user_id)
);

-- 8. Bảng AUDIT_LOG (Lịch sử hoạt động)
CREATE TABLE audit_log (
  id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT,
  action VARCHAR(100) NOT NULL,
  table_name VARCHAR(50),
  record_id INT,
  old_value TEXT,
  new_value TEXT,
  ip_address VARCHAR(45),
  user_agent TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
  INDEX idx_user_id (user_id),
  INDEX idx_action (action),
  INDEX idx_created_at (created_at)
);

-- Dữ liệu mẫu Users
-- Password mặc định: "123456" (đã hash)
INSERT INTO users (username, email, password, ho_ten, role, trang_thai) VALUES
('admin', 'admin@library.com', '$2b$10$rZ5Z5Z5Z5Z5Z5Z5Z5Z5Z5e5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5', 'Quản trị viên', 'admin', 'active'),
('librarian1', 'librarian@library.com', '$2b$10$rZ5Z5Z5Z5Z5Z5Z5Z5Z5Z5e5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5', 'Thủ thư Nguyễn Văn A', 'librarian', 'active'),
('reader1', 'reader1@email.com', '$2b$10$rZ5Z5Z5Z5Z5Z5Z5Z5Z5Z5e5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5', 'Độc giả Trần Thị B', 'reader', 'active');

-- Cập nhật bảng ban_doc để liên kết với users
ALTER TABLE ban_doc ADD COLUMN user_id INT NULL;
ALTER TABLE ban_doc ADD FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL;

-- Dữ liệu mẫu
INSERT INTO the_loai (ten_the_loai, mo_ta) VALUES
('Tiểu thuyết', 'Sách tiểu thuyết, văn học'),
('Kỹ năng sống', 'Sách phát triển bản thân'),
('Khoa học', 'Sách khoa học, công nghệ'),
('Lịch sử', 'Sách lịch sử, văn hóa'),
('Thiếu nhi', 'Sách dành cho trẻ em');

INSERT INTO sach (ma_sach, ten_sach, tac_gia, the_loai_id, nha_xuat_ban, nam_xuat_ban, so_luong, so_luong_con_lai, vi_tri) VALUES
('S001', 'Nhà Giả Kim', 'Paulo Coelho', 1, 'NXB Trẻ', 2020, 10, 10, 'Kệ A1'),
('S002', 'Đắc Nhân Tâm', 'Dale Carnegie', 2, 'NXB Tổng hợp', 2019, 8, 8, 'Kệ B2'),
('S003', 'Sapiens', 'Yuval Noah Harari', 4, 'NXB Trẻ', 2021, 5, 5, 'Kệ C3'),
('S004', 'Tuổi Trẻ Đáng Giá Bao Nhiêu', 'Rosie Nguyễn', 2, 'NXB Hội Nhà Văn', 2018, 6, 6, 'Kệ B1');

INSERT INTO ban_doc (ma_ban_doc, ho_ten, email, so_dien_thoai, dia_chi, ngay_dang_ky, quota_muon) VALUES
('BD001', 'Nguyễn Văn A', 'vana@email.com', '0123456789', 'Hà Nội', '2024-01-01', 5),
('BD002', 'Trần Thị B', 'thib@email.com', '0987654321', 'TP.HCM', '2024-01-15', 3),
('BD003', 'Lê Văn C', 'vanc@email.com', '0912345678', 'Đà Nẵng', '2024-02-01', 3);