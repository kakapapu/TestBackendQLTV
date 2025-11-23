const theLoaiService = require('../services/theLoaiService');
const ApiResponse = require('../utils/response');

class TheLoaiController {
  async getAll(req, res, next) {
    try {
      const data = await theLoaiService.getAll();
      return ApiResponse.success(res, data);
    } catch (error) {
      next(error);
    }
  }

  async search(req, res, next) {
    try {
      const { keyword } = req.query; // Lấy từ ?keyword=abc
      const data = await theLoaiService.search(keyword);
      return ApiResponse.success(res, data, 'Tìm kiếm thành công');
    } catch (error) {
        next(error);
      }
  }

  async getById(req, res, next) {
    try {
      const { id } = req.params;
      const data = await theLoaiService.getById(id);
      return ApiResponse.success(res, data);
    } catch (error) {
      next(error);
    }
  }
  async search(req, res, next) {
    try {
      const { keyword } = req.query;
      const data = await theLoaiService.search(keyword);
      return ApiResponse.success(res, data);
    } catch (error) {
      next(error);
    }
  }

  async create(req, res, next) {
    try {
      const data = await theLoaiService.create(req.body);
      return ApiResponse.success(res, data, 'Thêm thể loại thành công', 201);
    } catch (error) {
      next(error);
    }
  }

  async update(req, res, next) {
    try {
      const { id } = req.params;
      const data = await theLoaiService.update(id, req.body);
      return ApiResponse.success(res, data, 'Cập nhật thể loại thành công');
    } catch (error) {
      next(error);
    }
  }

  async delete(req, res, next) {
    try {
      const { id } = req.params;
      const data = await theLoaiService.delete(id);
      return ApiResponse.success(res, data, 'Xóa thể loại thành công');
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new TheLoaiController();