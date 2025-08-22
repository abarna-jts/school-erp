// import PDFDocument from "pdfkit";
// import fs from "fs";
// import path from "path";

// export const generatePdfReport = (students, filePath) => {
//   return new Promise((resolve, reject) => {
//     const doc = new PDFDocument();
//     const stream = fs.createWriteStream(filePath);

//     doc.pipe(stream);
//     doc.fontSize(16).text("Student Import Report", { align: "center" });
//     doc.moveDown();

//     students.forEach((student, i) => {
//       doc.fontSize(10).text(`${i + 1}. ${student.first_name} ${student.last_name} - ${student.admission_number}`);
//     });

//     doc.end();
//     stream.on("finish", resolve);
//     stream.on("error", reject);
//   });
// };

import fs from 'fs';
import path from 'path';
import PDFDocument from 'pdfkit';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const generateFailedRowsPDF = (failedRows, uploadId) => {
    return new Promise((resolve, reject) => {
        try {
            const uploadsDir = path.join(__dirname, '../uploads');
            if (!fs.existsSync(uploadsDir)) {
                fs.mkdirSync(uploadsDir, { recursive: true });
            }

            const pdfPath = path.join(uploadsDir, `failed_upload_${uploadId}.pdf`);
            const doc = new PDFDocument({ margin: 30 });
            const writeStream = fs.createWriteStream(pdfPath);
            doc.pipe(writeStream);

            doc.fontSize(18).text('Failed Rows Report', { align: 'center' });
            doc.moveDown();

            failedRows.forEach((row, index) => {
                doc.fontSize(12).text(`Row: ${row.row}`);
                doc.text(`Admission Number: ${row.admission_number || 'N/A'}`);
                doc.text(`Error: ${row.error || 'Unknown error'}`);
                doc.moveDown(0.5);
                doc.text('Row Data:', { underline: true });
                doc.font('Courier').text(JSON.stringify(row.data || {}, null, 2));
                doc.font('Helvetica');
                doc.moveDown(1);
            });

            doc.end();

            writeStream.on('finish', () => resolve(pdfPath));
            writeStream.on('error', reject);
        } catch (err) {
            reject(err);
        }
    });
};
