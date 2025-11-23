const BanDocModel = require('../models/banDocModel');

class BanDocService {
  async getAll(trangThai = null) {
    return await BanDocModel.getAll(trangThai);
  }

  async getById(id) {
    const banDoc = await BanDocModel.getById(id);
    if (!banDoc) {
      throw new Error('Không tìm thấy bạn đọc');
    }
    return banDoc;
  }

  async create(data) {
    // Kiểm tra mã bạn đọc đã tồn tại chưa
    const existingMa = await BanDocModel.getByMaBanDoc(data.ma_ban_doc);
    if (existingMa) {
      throw new Error('Mã bạn đọc đã tồn tại');
    }

    const id = await BanDocModel.create(data);
    return await BanDocModel.getById(id);
  }

  async update(id, data) {
    const banDoc = await BanDocModel.getById(id);
    if (!banDoc) {
      throw new Error('Không tìm thấy bạn đọc');
    }

    // Nếu cập nhật mã bạn đọc, kiểm tra trùng
    if (data.ma_ban_doc && data.ma_ban_doc !== banDoc.ma_ban_doc) {
      const existing = await BanDocModel.getByMaBanDoc(data.ma_ban_doc);
      if (existing) {
        throw new Error('Mã bạn đọc đã tồn tại');
      }
    }

    await BanDocModel.update(id, data);
    return await BanDocModel.getById(id);
  }

  async delete(id) {
    const banDoc = await BanDocModel.getById(id);
    if (!banDoc) {
      throw new Error('Không tìm thấy bạn đọc');
    }

    // Kiểm tra bạn đọc có đang mượn sách không
    if (banDoc.so_sach_dang_muon > 0) {
      throw new Error('Không thể xóa bạn đọc đang mượn sách');
    }

    await BanDocModel.delete(id);
    return banDoc;
  }

  async getStatistics() {
    return await BanDocModel.getStatistics();
  }
}

module.exports = new BanDocService();