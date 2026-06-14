import { validationResult } from "express-validator";
import Student from "../models/StudentModel.js";

const studentController = {
  async getAllStudent(req, res) {
    try {
      // Regex (Regular Expression) is a pattern used to search, match, or validate text.

      const search = req.query.search || "";
      const sort = req.query.sort || "";
      const page = req.query.page || 1;
      const limit = req.query.limit || 5;
      const skip = (page - 1) * limit;
      const total = await Student.countDocuments();
      const totalPage = Math.ceil(total/limit);

      let sortVal = 1;

      if (sort) {
        if (sort == "D" || sort == "d") {
          sortVal = -1;
        } else {
          sortVal = 1;
        }
      }

      const data = await Student.find({
        name: { $regex: search, $options: "i" }
      })
      .sort({ name: sortVal })
      .skip(skip)
      .limit(limit)
      return res
        .status(200)
        .json({ message: "all student data get successfully .", data,page,limit,total,totalPage });
    } catch (error) {
      return res.status(400).json({ message: error.message });
    }
  },

  async createStudent(req, res) {
    try {
      // validation
      const error = validationResult(req);
      if (error.array().length != 0) {
        return res.json(error.array());
      }

      const data = await Student.create(req.body);
      return res
        .status(201)
        .json({ message: "student data craeted successfully .", data });
    } catch (error) {
      return res.status(400).json({ message: error.message });
    }
  },

  async deleteStudent(req, res) {
    try {
      const { id } = req.params;
      const data = await Student.findByIdAndDelete(id);
      return res
        .status(201)
        .json({ message: "student data deleted successfully .", data });
    } catch (error) {
      return res.status(400).json({ message: error.message });
    }
  },

  // PUT (Replace Entire Resource)
  async updateStudent(req, res) {
    try {
      const { id } = req.params;
      const data = await Student.findByIdAndUpdate(id, req.body);
      return res
        .status(200)
        .json({ message: "student data updated successfully .", data });
    } catch (error) {
      return res.status(400).json({ message: error.message });
    }
  },

  // PATCH (Update Specific Fields)
  async updateOneDataOfStudent(req, res) {
    try {
      const { id } = req.params;
      const data = await Student.findOneAndReplace({ _id: id }, req.body);
      return res
        .status(200)
        .json({ message: "student's one data changed successfully .", data });
    } catch (error) {
      return res.status(400).json({ message: error.message });
    }
  },
};

export default studentController;
