const SachModel = require('../models/sachModel');
const TheLoaiModel = require('../models/theLoaiModel');

class SachService {
  async getAll(trangThai = null) {
    return await SachModel.getAll(trangThai);
  }

  async getById(id) {
    const sach = await SachModel.getById(id);
    if (!sach) {
      throw new Error('Không tìm thấy sách');
    }
    return sach;
  }

  async search(keyword) {
    if (!keyword || keyword.trim() === '') {
      throw new Error('Từ khóa tìm kiếm không được để trống');
    }
    return await SachModel.search(keyword.trim());
  }

  async create(data) {
    // Kiểm tra mã sách đã tồn tại chưa
    const existing = await SachModel.getByMaSach(data.ma_sach);
    if (existing) {
      throw new Error('Mã sách đã tồn tại');
    }

    // Kiểm tra thể loại có tồn tại không
    const theLoai = await TheLoaiModel.getById(data.the_loai_id);
    if (!theLoai) {
      throw new Error('Thể loại không tồn tại');
    }

    const id = await SachModel.create(data);
    return await SachModel.getById(id);
  }

  async update(id, data) {
    const sach = await SachModel.getById(id);
    if (!sach) {
      throw new Error('Không tìm thấy sách');
    }

    // Nếu cập nhật mã sách, kiểm tra trùng
    if (data.ma_sach && data.ma_sach !== sach.ma_sach) {
      const existing = await SachModel.getByMaSach(data.ma_sach);
      if (existing) {
        throw new Error('Mã sách đã tồn tại');
      }
    }

    // Nếu cập nhật thể loại, kiểm tra tồn tại
    if (data.the_loai_id) {
      const theLoai = await TheLoaiModel.getById(data.the_loai_id);
      if (!theLoai) {
        throw new Error('Thể loại không tồn tại');
      }
    }

    await SachModel.update(id, data);
    return await SachModel.getById(id);
  }

  async toggleStatus(id) {
    const sach = await SachModel.getById(id);
    if (!sach) {
      throw new Error('Không tìm thấy sách');
    }

    const newStatus = sach.trang_thai === 'active' ? 'hidden' : 'active';
    await SachModel.toggleStatus(id, newStatus);
    
    return await SachModel.getById(id);
  }

  async delete(id) {
    const sach = await SachModel.getById(id);
    if (!sach) {
      throw new Error('Không tìm thấy sách');
    }

    // Kiểm tra sách có đang được mượn không
    const isDangMuon = await SachModel.isDangMuon(id);
    if (isDangMuon) {
      throw new Error('Không thể xóa sách đang được mượn');
    }

    await SachModel.delete(id);
    return sach;
  }

  async getStatistics() {
    const stats = await SachModel.getStatistics();
    const sachSapHet = await SachModel.getSachSapHet(2);
    
    return {
      ...stats,
      sach_sap_het: sachSapHet
    };
  }
}

module.exports = new SachService();