import StudentModel from '../../models/admin/studentModel.js';
import { ValidationError } from '../../errors/ApiError.js';
import XLSX from 'xlsx';
import moment from "moment";
import fs from 'fs';
import PDFDocument from 'pdfkit';
import path from 'path';
import { fileURLToPath } from 'url';
import db from '../../config/db.js';
import { generateFailedRowsPDF } from '../../utils/pdfGenerator.js';

class StandardController {
    static async getAllStudents(req, res) {
        try {
            let page = parseInt(req.query.page) || 1;
            const limit = parseInt(req.query.limit) || 5;
            const name = req.query.search?.trim() || "";
            const id = parseInt(req.query.standard_id) || 0;

            // 🔁 If search or standard_id is set, reset page to 1
            if (name !== "" || id !== 0) {
                page = 1;
            }
            const offset = (page - 1) * limit;

            const { rows, count } = await StudentModel.getAllStudents(limit, offset, name, id);

            return res.status(200).json({
                success: true,
                data: {
                    rows,
                    pagination: {
                        page,
                        limit,
                        totalItems: count,
                        totalPages: Math.ceil(count / limit)
                    }
                }
            });
        } catch (error) {
            console.error('Error fetching students:', error);
            return res.status(500).json({
                success: false,
                message: 'Server error'
            });
        }
    }

    static async getStudentById(req, res) {
        try {
            const { studentId } = req.body;

            if (!studentId) {
                throw new ValidationError('ID is required');
            }

            const student = await StudentModel.findStudentById(studentId);

            if (!student) {
                return res.status(404).json({
                    success: false,
                    message: 'Student not found'
                });
            }

            return res.status(200).json({
                success: true,
                student: student
            });
        } catch (error) {
            console.error('Error fetching student:', error);
            return res.status(500).json({
                success: false,
                message: 'Server error'
            });
        }
    }

    static async manageStudents(req, res) {
        try {
            const studentData = req.body;
            const studentId = req.params.id;  // Assuming `studentId` is passed for updating
            
            if (req.method == 'POST') {
                // Add student
                const newStudent = await StudentModel.addStudent(studentData);

                return res.status(201).json({
                    success: true,
                    message: 'Student added successfully',
                    data: newStudent
                });
            } else if (req.method == 'PUT' && studentId) {
                // Edit student
                const updatedStudent = await StudentModel.updateStudent(studentId, studentData);

                if (!updatedStudent) {
                    return res.status(404).json({
                        success: false,
                        message: 'Student not found'
                    });
                }

                return res.status(200).json({
                    success: true,
                    message: 'Student updated successfully',
                    data: updatedStudent
                });
            } else {
                return res.status(405).json({
                    success: false,
                    message: 'Method not allowed'
                });
            }
        } catch (error) {
            console.error('Error managing student:', error);
            return res.status(500).json({
                success: false,
                message: 'Server error'
            });
        }
    }

    static async idFinder(req, res) {
        try {

            const id = req.params.id
            if (!id) {
                throw new ValidationError('ID is required');
            }
            const value = await StudentModel.finder(id);
            return res.status(200).json({
                success: true,
                message: 'Student data successfully',
                data: value
            });

        } catch (err) {
            console.error("User Not found", err);
            return res.status(500).json({
                success: false,
                message: 'idfinder is throw a error please check finder'
            })
        }
    }

    static async importexcel(req, res) {
        try {
            if (!req.file) {
                return res.status(400).json({ success: false, message: 'No file uploaded' });
            }

            const filePath = req.file.path;
            const fileName = req.file.originalname;
            const workbook = XLSX.readFile(filePath);
            const sheet = workbook.Sheets[workbook.SheetNames[0]];
            const rows = XLSX.utils.sheet_to_json(sheet);
            const successRows = [];
            const failedRows = [];

            const [uploadResult] = await db.query(
                `INSERT INTO uploads (filename, uploaded_by) VALUES (?, ?)`,
                [fileName, req.user?.id || null]
            );
            const uploadId = uploadResult.insertId;

            for (const [index, row] of rows.entries()) {
                const student = {
                    first_name: row.first_name,
                    last_name: row.last_name,
                    gender: row.gender,
                    date_of_birth: moment(row.date_of_birth).format('YYYY-MM-DD'),
                    blood_group: row.blood_group,
                    nationality: row.nationality,
                    phone_number: row.phone_number,
                    email: row.email,
                    address: row.address,
                    city: row.city,
                    state: row.state,
                    postal_code: row.postal_code,
                    admission_number: row.admission_number,
                    admission_date: moment(row.admission_date).format('YYYY-MM-DD'),
                    class: row.class,
                    section: row.section,
                    roll_number: row.roll_number,
                    academic_year: row.academic_year,
                    father_name: row.father_name,
                    mother_name: row.mother_name,
                    parent_occupation: row.parent_occupation,
                    standard_id: row.standard_id,
                    upload_id: uploadId
                };

                try {
                    await StudentModel.insertStudent(student);
                    successRows.push(row.admission_number || `Row ${index + 2}`);
                } catch (err) {
                    failedRows.push({
                        row: index + 2,
                        admission_number: row.admission_number || null,
                        error: err.message,
                        data: row
                    });
                }
            }

            for (const fail of failedRows) {
                await db.query(
                    `INSERT INTO upload_failed_rows (upload_id, row_number, admission_number, error_message, data)
                     VALUES (?, ?, ?, ?, ?)`,
                    [uploadId, fail.row, fail.admission_number, fail.error, JSON.stringify(fail.data)]
                );
            }

            await db.query(
                `UPDATE uploads SET inserted_rows = ?, failed_rows = ? WHERE id = ?`,
                [successRows.length, failedRows.length, uploadId]
            );

            if (fs.existsSync(filePath)) {
                fs.unlinkSync(filePath);
            }

            if (failedRows.length > 0) {
                try {
                    const pdfPath = await generateFailedRowsPDF(failedRows, uploadId);

                    res.setHeader('Content-Type', 'application/pdf');
                    res.setHeader('Content-Disposition', `attachment; filename=failed_upload_${uploadId}.pdf`);
                    return res.download(pdfPath);
                } catch (err) {
                    console.error('PDF generation error:', err);
                    return res.status(500).json({ success: false, message: 'Failed to generate PDF report' });
                }
            }

            return res.status(200).json({
                success: true,
                message: 'Excel processed successfully',
                upload_id: uploadId,
                inserted: successRows.length,
                failed: failedRows.length
            });
        } catch (error) {
            console.error('Upload error:', error);
            return res.status(500).json({ success: false, message: 'Server error during upload' });
        }
    }

    static async delete_student(req, res) {

        const { id } = req.params;
        if (!id) {
            throw new ValidationError('ID is required');
        }
        try {
            const result = await StudentModel.delete(parseInt(id));

            if (result.affectedRows === 0) {
                return res.status(404).json({
                    success: false,
                    message: 'Standard not found'
                });
            }


            return res.status(200).json({
                success: true,
                message: 'Standard deleted successfully'

            });
        } catch (err) {
            console.error('Upload error:', err);
            return res.status(500).json({
                success: false,
                message: 'Server error during upload'
            });
        }
    }
}

export default StandardController;
