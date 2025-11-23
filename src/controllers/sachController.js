const sachService = require('../services/sachService');
const ApiResponse = require('../utils/response');

class SachController {
  async getAll(req, res, next) {
    try {
      const { trang_thai } = req.query;
      const data = await sachService.getAll(trang_thai);
      return ApiResponse.success(res, data);
    } catch (error) {
      next(error);
    }
  }

  async getById(req, res, next) {
    try {
      const { id } = req.params;
      const data = await sachService.getById(id);
      return ApiResponse.success(res, data);
    } catch (error) {
      next(error);
    }
  }

  async search(req, res, next) {
    try {
      const { keyword } = req.query;
      const data = await sachService.search(keyword);
      return ApiResponse.success(res, data);
    } catch (error) {
      next(error);
    }
  }

  async create(req, res, next) {
    try {
      const data = await sachService.create(req.body);
      return ApiResponse.success(res, data, 'Thêm sách thành công', 201);
    } catch (error) {
      next(error);
    }
  }

  async update(req, res, next) {
    try {
      const { id } = req.params;
      const data = await sachService.update(id, req.body);
      return ApiResponse.success(res, data, 'Cập nhật sách thành công');
    } catch (error) {
      next(error);
    }
  }

  async toggleStatus(req, res, next) {
    try {
      const { id } = req.params;
      const data = await sachService.toggleStatus(id);
      return ApiResponse.success(res, data, 'Thay đổi trạng thái thành công');
    } catch (error) {
      next(error);
    }
  }

  async delete(req, res, next) {
    try {
      const { id } = req.params;
      const data = await sachService.delete(id);
      return ApiResponse.success(res, data, 'Xóa sách thành công');
    } catch (error) {
      next(error);
    }
  }

  async getStatistics(req, res, next) {
    try {
      const data = await sachService.getStatistics();
      return ApiResponse.success(res, data);
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new SachController();