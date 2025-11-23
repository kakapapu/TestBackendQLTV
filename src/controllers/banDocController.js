const banDocService = require('../services/banDocService');
const ApiResponse = require('../utils/response');

class BanDocController {
  async getAll(req, res, next) {
    try {
      const { trang_thai } = req.query;
      const data = await banDocService.getAll(trang_thai);
      return ApiResponse.success(res, data);
    } catch (error) {
      next(error);
    }
  }

  async getById(req, res, next) {
    try {
      const { id } = req.params;
      const data = await banDocService.getById(id);
      return ApiResponse.success(res, data);
    } catch (error) {
      next(error);
    }
  }

  async create(req, res, next) {
    try {
      const data = await banDocService.create(req.body);
      return ApiResponse.success(res, data, 'Thêm bạn đọc thành công', 201);
    } catch (error) {
      next(error);
    }
  }

  async update(req, res, next) {
    try {
      const { id } = req.params;
      const data = await banDocService.update(id, req.body);
      return ApiResponse.success(res, data, 'Cập nhật bạn đọc thành công');
    } catch (error) {
      next(error);
    }
  }

  async delete(req, res, next) {
    try {
      const { id } = req.params;
      const data = await banDocService.delete(id);
      return ApiResponse.success(res, data, 'Xóa bạn đọc thành công');
    } catch (error) {
      next(error);
    }
  }

  async getStatistics(req, res, next) {
    try {
      const data = await banDocService.getStatistics();
      return ApiResponse.success(res, data);
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new BanDocController();