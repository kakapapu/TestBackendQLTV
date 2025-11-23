const db = require('../config/database');

class TheLoaiModel {
  // Lấy tất cả thể loại
  static async getAll() {
    const [rows] = await db.query('SELECT * FROM the_loai ORDER BY ten_the_loai');
    return rows;
  }

  async search(keyword) {
    const query = `
      SELECT * FROM the_loai 
      WHERE ten_the_loai LIKE ? 
      ORDER BY ten_the_loai ASC
    `;
    // %keyword% để tìm kiếm tương đối
    const [rows] = await db.query(query, [`%${keyword}%`]);
    return rows;
  }

  // Lấy thể loại theo ID
  static async getById(id) {
    const [rows] = await db.query('SELECT * FROM the_loai WHERE id = ?', [id]);
    return rows[0];
  }

  // Tạo thể loại mới
  static async create(data) {
    const { ten_the_loai, mo_ta } = data;
    const [result] = await db.query(
      'INSERT INTO the_loai (ten_the_loai, mo_ta) VALUES (?, ?)',
      [ten_the_loai, mo_ta || null]
    );
    return result.insertId;
  }

  // Cập nhật thể loại
  static async update(id, data) {
    const { ten_the_loai, mo_ta } = data;
    const [result] = await db.query(
      'UPDATE the_loai SET ten_the_loai = ?, mo_ta = ? WHERE id = ?',
      [ten_the_loai, mo_ta || null, id]
    );
    return result.affectedRows;
  }

  // Xóa thể loại
  static async delete(id) {
    const [result] = await db.query('DELETE FROM the_loai WHERE id = ?', [id]);
    return result.affectedRows;
  }

  // Tìm kiếm thể loại 
  static async search(keyword) {
    const searchTerm = `%${keyword}%`;
    const [rows] = await db.query(
      `SELECT * FROM the_loai 
       WHERE ten_the_loai LIKE ?
       ORDER BY ten_the_loai`,
      [searchTerm, searchTerm]
    );
    return rows;
  }
  // Kiểm tra thể loại có sách không
  static async hasSach(id) {
    const [rows] = await db.query('SELECT COUNT(*) as count FROM sach WHERE the_loai_id = ?', [id]);
    return rows[0].count > 0;
  }
}

module.exports = TheLoaiModel;