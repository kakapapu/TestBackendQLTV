const db = require('../config/database');

class BanDocModel {
  // Lấy tất cả bạn đọc
  static async getAll(trangThai = null) {
    let query = 'SELECT * FROM ban_doc';
    
    if (trangThai) {
      query += ` WHERE trang_thai = '${trangThai}'`;
    }
    
    query += ' ORDER BY created_at DESC';
    
    const [rows] = await db.query(query);
    return rows;
  }

  // Lấy bạn đọc theo ID
  static async getById(id) {
    const [rows] = await db.query('SELECT * FROM ban_doc WHERE id = ?', [id]);
    return rows[0];
  }

  // Lấy bạn đọc theo mã
  static async getByMaBanDoc(maBanDoc) {
    const [rows] = await db.query('SELECT * FROM ban_doc WHERE ma_ban_doc = ?', [maBanDoc]);
    return rows[0];
  }

  // Tạo bạn đọc mới
  static async create(data) {
    const { ma_ban_doc, ho_ten, email, so_dien_thoai, dia_chi, quota_muon } = data;
    
    const [result] = await db.query(`
      INSERT INTO ban_doc 
      (ma_ban_doc, ho_ten, email, so_dien_thoai, dia_chi, ngay_dang_ky, quota_muon) 
      VALUES (?, ?, ?, ?, ?, CURDATE(), ?)
    `, [ma_ban_doc, ho_ten, email, so_dien_thoai || null, dia_chi || null, quota_muon || 3]);
    
    return result.insertId;
  }

  // Cập nhật bạn đọc
  static async update(id, data) {
    const fields = [];
    const values = [];

    for (const [key, value] of Object.entries(data)) {
      if (key !== 'id' && key !== 'so_sach_dang_muon') {
        fields.push(`${key} = ?`);
        values.push(value);
      }
    }

    values.push(id);

    const [result] = await db.query(
      `UPDATE ban_doc SET ${fields.join(', ')} WHERE id = ?`,
      values
    );

    return result.affectedRows;
  }

  // Xóa bạn đọc
  static async delete(id) {
    const [result] = await db.query('DELETE FROM ban_doc WHERE id = ?', [id]);
    return result.affectedRows;
  }

  // Cập nhật số sách đang mượn
  static async updateSoSachDangMuon(id, change) {
    const [result] = await db.query(
      'UPDATE ban_doc SET so_sach_dang_muon = so_sach_dang_muon + ? WHERE id = ?',
      [change, id]
    );
    return result.affectedRows;
  }

  // Kiểm tra bạn đọc có thể mượn thêm không
  static async canBorrow(id) {
    const [rows] = await db.query(
      'SELECT quota_muon, so_sach_dang_muon FROM ban_doc WHERE id = ?',
      [id]
    );
    
    if (rows.length === 0) return false;
    
    const { quota_muon, so_sach_dang_muon } = rows[0];
    return so_sach_dang_muon < quota_muon;
  }

  // Thống kê bạn đọc
  static async getStatistics() {
    const [rows] = await db.query(`
      SELECT 
        COUNT(*) as tong_ban_doc,
        SUM(CASE WHEN trang_thai = 'active' THEN 1 ELSE 0 END) as dang_hoat_dong,
        SUM(CASE WHEN trang_thai = 'blocked' THEN 1 ELSE 0 END) as bi_khoa,
        SUM(so_sach_dang_muon) as tong_sach_dang_muon
      FROM ban_doc
    `);
    return rows[0];
  }
}

module.exports = BanDocModel;