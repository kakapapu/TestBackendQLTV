const db = require('../config/database');

class SachModel {
  // Lấy tất cả sách (có thể lọc theo trạng thái)
  static async getAll(trangThai = null) {
    let query = `
      SELECT s.*, tl.ten_the_loai 
      FROM sach s 
      LEFT JOIN the_loai tl ON s.the_loai_id = tl.id
    `;
    
    if (trangThai) {
      query += ` WHERE s.trang_thai = '${trangThai}'`;
    }
    
    query += ' ORDER BY s.created_at DESC';
    
    const [rows] = await db.query(query);
    return rows;
  }

  // Lấy sách theo ID
  static async getById(id) {
    const [rows] = await db.query(`
      SELECT s.*, tl.ten_the_loai 
      FROM sach s 
      LEFT JOIN the_loai tl ON s.the_loai_id = tl.id 
      WHERE s.id = ?
    `, [id]);
    return rows[0];
  }

  // Lấy sách theo mã sách
  static async getByMaSach(maSach) {
    const [rows] = await db.query('SELECT * FROM sach WHERE ma_sach = ?', [maSach]);
    return rows[0];
  }

  // Tìm kiếm sách
  static async search(keyword) {
    const [rows] = await db.query(`
      SELECT s.*, tl.ten_the_loai 
      FROM sach s 
      LEFT JOIN the_loai tl ON s.the_loai_id = tl.id 
      WHERE s.trang_thai = 'active' 
        AND (s.ten_sach LIKE ? OR s.tac_gia LIKE ? OR s.ma_sach LIKE ?)
      ORDER BY s.ten_sach
    `, [`%${keyword}%`, `%${keyword}%`, `%${keyword}%`]);
    return rows;
  }

  // Tạo sách mới
  static async create(data) {
    const { ma_sach, ten_sach, tac_gia, the_loai_id, nha_xuat_ban, nam_xuat_ban, so_luong, vi_tri } = data;
    
    const [result] = await db.query(`
      INSERT INTO sach 
      (ma_sach, ten_sach, tac_gia, the_loai_id, nha_xuat_ban, nam_xuat_ban, so_luong, so_luong_con_lai, vi_tri) 
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `, [ma_sach, ten_sach, tac_gia, the_loai_id, nha_xuat_ban || null, nam_xuat_ban || null, so_luong, so_luong, vi_tri || null]);
    
    return result.insertId;
  }

  // Cập nhật sách
  static async update(id, data) {
    const fields = [];
    const values = [];

    for (const [key, value] of Object.entries(data)) {
      if (key !== 'id' && key !== 'so_luong_con_lai') {
        fields.push(`${key} = ?`);
        values.push(value);
      }
    }

    values.push(id);

    const [result] = await db.query(
      `UPDATE sach SET ${fields.join(', ')} WHERE id = ?`,
      values
    );

    return result.affectedRows;
  }

  // Ẩn/hiện sách
  static async toggleStatus(id, trangThai) {
    const [result] = await db.query(
      'UPDATE sach SET trang_thai = ? WHERE id = ?',
      [trangThai, id]
    );
    return result.affectedRows;
  }

  // Xóa sách
  static async delete(id) {
    const [result] = await db.query('DELETE FROM sach WHERE id = ?', [id]);
    return result.affectedRows;
  }

  // Kiểm tra sách có đang được mượn không
  static async isDangMuon(id) {
    const [rows] = await db.query(
      'SELECT COUNT(*) as count FROM phieu_muon WHERE sach_id = ? AND trang_thai = "dangMuon"',
      [id]
    );
    return rows[0].count > 0;
  }

  // Cập nhật số lượng sách
  static async updateSoLuongConLai(id, change) {
    const [result] = await db.query(
      'UPDATE sach SET so_luong_con_lai = so_luong_con_lai + ? WHERE id = ?',
      [change, id]
    );
    return result.affectedRows;
  }

  // Thống kê sách
  static async getStatistics() {
    const [rows] = await db.query(`
      SELECT 
        COUNT(*) as tong_sach,
        SUM(so_luong) as tong_so_luong,
        SUM(so_luong_con_lai) as tong_con_lai,
        SUM(so_luong - so_luong_con_lai) as tong_dang_muon
      FROM sach 
      WHERE trang_thai = 'active'
    `);
    return rows[0];
  }

  // Sách sắp hết
  static async getSachSapHet(threshold = 2) {
    const [rows] = await db.query(`
      SELECT s.*, tl.ten_the_loai 
      FROM sach s 
      LEFT JOIN the_loai tl ON s.the_loai_id = tl.id 
      WHERE s.trang_thai = 'active' AND s.so_luong_con_lai <= ? AND s.so_luong_con_lai > 0
      ORDER BY s.so_luong_con_lai ASC
    `, [threshold]);
    return rows;
  }
}

module.exports = SachModel;