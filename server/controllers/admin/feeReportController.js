import { ValidationError } from "../../errors/ApiError.js";
import FeeReportModel from "../../models/admin/feeReportModel.js";
import ExcelJS from "exceljs";

class FeesReportController {
    static async get(req, res) {
        try {
            const { name = '', admission_no = '', page = 1, limit = 10 } = req.query;

            const pageNumber = parseInt(page);
            const limitNumber = parseInt(limit);
            const offset = (pageNumber - 1) * limitNumber;

            const { data, totalRows } = await FeeReportModel.all_payment(name, admission_no, limitNumber, offset);

            res.status(200).json({
                success: true,
                message: "Fee report fetched successfully",
                data,
                meta: {
                    total: totalRows,
                    page: pageNumber,
                    limit: limitNumber,
                    totalPages: Math.ceil(totalRows / limitNumber)
                }
            });

        } catch (err) {
            console.error('Fees report controller error: ', err);
            res.status(500).json({
                success: false,
                message: "Something went wrong while fetching fee reports",
            });
        }
    }


    static async exportToExcel(req, res) {
        try {
            const { name = '', admission_no = '' } = req.query;

            // Get data from model
            const result = await FeeReportModel.all_export(name, admission_no);

            // Check if data is empty
            if (!result || result.length === 0) {
                return res.status(404).json({ message: "No data found to export" });
            }

            // Create workbook and worksheet
            const workbook = new ExcelJS.Workbook();
            const worksheet = workbook.addWorksheet("Fee Report");

            // Add columns with styles
            worksheet.columns = [
                { header: 'S.No', key: 'serial', width: 8 },
                { header: 'Admission No', key: 'admission_number', width: 20 },
                { header: 'Name', key: 'first_name', width: 25 },
                { header: 'Section', key: 'section', width: 15 },
                { header: 'Fees Title', key: 'title', width: 25 },
                { header: 'Amount (₹)', key: 'amount', width: 15, style: { numFmt: '#,##0.00' } },
                { header: 'Payment ID', key: 'payment_id', width: 30 },
                { header: 'Payment Date', key: 'created_at', width: 20 },
                { header: 'Status', key: 'status', width: 15 }
            ];

            // Style the header row
            worksheet.getRow(1).eachCell((cell) => {
                cell.font = { bold: true, color: { argb: 'FFFFFFFF' } };
                cell.fill = {
                    type: 'pattern',
                    pattern: 'solid',
                    fgColor: { argb: 'FF4F81BD' } // Dark blue
                };
                cell.alignment = { vertical: 'middle', horizontal: 'center' };
                cell.border = {
                    top: { style: 'thin', color: { argb: 'FF000000' } },
                    left: { style: 'thin', color: { argb: 'FF000000' } },
                    bottom: { style: 'thin', color: { argb: 'FF000000' } },
                    right: { style: 'thin', color: { argb: 'FF000000' } }
                };
            });

            // Add data rows with serial numbers
            result.forEach((row, index) => {
                const newRow = worksheet.addRow({
                    serial: index + 1,
                    ...row
                });

                // Format numeric cells
                newRow.getCell('amount').numFmt = '#,##0.00';

                // Format status cells with color based on value
                const statusCell = newRow.getCell('status');
                statusCell.alignment = { horizontal: 'center' };

                const status = (row.status || '').toLowerCase();
                if (status === 'paid' || status === 'success') {
                    statusCell.fill = {
                        type: 'pattern',
                        pattern: 'solid',
                        fgColor: { argb: 'FFC6EFCE' } // Light green
                    };
                    statusCell.font = { color: { argb: 'FF006100' } }; // Dark green text
                } else if (status === 'pending') {
                    statusCell.fill = {
                        type: 'pattern',
                        pattern: 'solid',
                        fgColor: { argb: 'FFFFEB9C' } // Light yellow
                    };
                    statusCell.font = { color: { argb: 'FF9C6500' } }; // Dark yellow text
                } else {
                    statusCell.fill = {
                        type: 'pattern',
                        pattern: 'solid',
                        fgColor: { argb: 'FFFFC7CE' } // Light red
                    };
                    statusCell.font = { color: { argb: 'FF9C0006' } }; // Dark red text
                }
            });

            // Auto-filter for Excel
            worksheet.autoFilter = {
                from: 'A1',
                to: {
                    row: worksheet.rowCount,
                    column: worksheet.columns.length
                }
            };

            // Freeze header row
            worksheet.views = [
                { state: 'frozen', xSplit: 0, ySplit: 1 }
            ];

            // Set response headers
            const filename = `fee-report-${new Date().toISOString().slice(0, 10)}.xlsx`;
            res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
            res.setHeader('Content-Disposition', `attachment; filename=${filename}`);

            // Write and send the file
            await workbook.xlsx.write(res);
            res.end();

        } catch (err) {
            console.error("Excel Export Error:", err);

            if (err.name === 'ValidationError') {
                return res.status(400).json({ message: err.message });
            }

            res.status(500).json({ message: "Failed to generate Excel report" });
        }
    }
    static async monthlyPayment(req, res) {
        const sql = `SELECT
    MONTHNAME(created_at) AS month_name,
    YEAR(created_at) AS year,
    SUM(amount) AS total_amount
FROM
    orders
WHERE
    created_at >= DATE_SUB(CURDATE(), INTERVAL 2 YEAR)
GROUP BY
    YEAR(created_at), MONTH(created_at)
ORDER BY
    YEAR(created_at), MONTH(created_at);
`;
        try {
            const [result] = sql.query(sql);
            return result;
        } catch (err) {
            console.error("Paymet report Error", err);
            res.status(500).json({
                success: false,
                message: "Something went wrong while fetch Paymet report",
            });
        }

    }
}
export default FeesReportController;