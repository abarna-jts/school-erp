class UploadController {
    static async rollbackUpload(req, res) {
        try {
            const uploadId = req.params.uploadId;

            // 1. Check if the upload exists
            const [upload] = await db.query('SELECT * FROM uploads WHERE id = ?', [uploadId]);
            if (!upload.length) {
                return res.status(404).json({ success: false, message: 'Upload not found' });
            }

            // 2. Delete inserted students linked to the upload
            await db.query('DELETE FROM students WHERE upload_id = ?', [uploadId]);

            // 3. Optionally delete failed row logs too
            await db.query('DELETE FROM upload_failed_rows WHERE upload_id = ?', [uploadId]);

            // 4. Remove the upload entry
            await db.query('DELETE FROM uploads WHERE id = ?', [uploadId]);

            return res.status(200).json({ success: true, message: 'Upload rollback completed' });
        } catch (error) {
            console.error('Rollback error:', error);
            res.status(500).json({ success: false, message: 'Server error during rollback' });
        }
    }

    static async getAllUploads(req, res) {
        try {
            const uploads = await db.query(`
      SELECT id, filename, upload_date, inserted_rows, failed_rows
      FROM uploads ORDER BY upload_date DESC
    `);
            res.status(200).json({ success: true, data: uploads });
        } catch (error) {
            console.error('Fetch uploads error:', error);
            res.status(500).json({ success: false, message: 'Error fetching uploads' });
        }
    }

    static async getUploadDetails(req, res) {
        try {
            const uploadId = req.params.uploadId;

            // 1. Fetch inserted students
            const inserted = await db.query(
                'SELECT * FROM students WHERE upload_id = ?',
                [uploadId]
            );

            // 2. Fetch failed rows
            const failed = await db.query(
                'SELECT id, row_number, admission_number, error_message, data FROM upload_failed_rows WHERE upload_id = ?',
                [uploadId]
            );

            res.status(200).json({ success: true, inserted, failed });
        } catch (error) {
            console.error('Upload details error:', error);
            res.status(500).json({ success: false, message: 'Error fetching upload details' });
        }
    }
    static async editFailedRow(req, res) {
  try {
    const rowId = req.params.id;
    const updatedData = req.body;

    // 1. Get the existing failed row
    const [existing] = await db.query(
      'SELECT * FROM upload_failed_rows WHERE id = ?',
      [rowId]
    );

    if (!existing.length) {
      return res.status(404).json({ success: false, message: 'Failed row not found' });
    }

    const row = existing[0];
    const student = {
      ...updatedData,
      date_of_birth: moment(updatedData.date_of_birth).format('YYYY-MM-DD'),
      admission_date: moment(updatedData.admission_date).format('YYYY-MM-DD'),
      upload_id: row.upload_id
    };

    // 2. Try inserting the student again
    await StudentModel.insertStudent(student);

    // 3. Remove the failed row log after success
    await db.query('DELETE FROM upload_failed_rows WHERE id = ?', [rowId]);

    res.status(200).json({ success: true, message: 'Row inserted successfully' });
  } catch (error) {
    console.error('Reinsert error:', error);
    res.status(500).json({ success: false, message: 'Insert failed again', error: error.message });
  }
}




}
export default UploadController;