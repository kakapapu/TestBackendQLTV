const TheLoaiModel = require('../models/theLoaiModel');

class TheLoaiService {
  async getAll() {
    return await TheLoaiModel.getAll();
  }

  async search(keyword) {
    if (!keyword || keyword.trim() === '') {
      throw new Error('Vui lòng nhập từ khóa tìm kiếm');
    }
    const result = await TheLoaiModel.search(keyword.trim());
    return result;
  }

  async getById(id) {
    const theLoai = await TheLoaiModel.getById(id);
    if (!theLoai) {
      throw new Error('Không tìm thấy thể loại');
    }
    return theLoai;
  }

  async create(data) {
    const id = await TheLoaiModel.create(data);
    return await TheLoaiModel.getById(id);
  }

  async update(id, data) {
    const theLoai = await TheLoaiModel.getById(id);
    if (!theLoai) {
      throw new Error('Không tìm thấy thể loại');
    }

    await TheLoaiModel.update(id, data);
    return await TheLoaiModel.getById(id);
  }

  async delete(id) {
    const theLoai = await TheLoaiModel.getById(id);
    if (!theLoai) {
      throw new Error('Không tìm thấy thể loại');
    }

    // Kiểm tra thể loại có sách không
    const hasSach = await TheLoaiModel.hasSach(id);
    if (hasSach) {
      throw new Error('Không thể xóa thể loại đang có sách');
    }

    await TheLoaiModel.delete(id);
    return theLoai;
  }
}

module.exports = new TheLoaiService();