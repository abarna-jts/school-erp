import StandardModel from '../../models/admin/standardsModel.js';

class StandardsController {
    static async add(req, res) {
        try {
            const { standard_name } = req.body;

            if (!standard_name || standard_name.trim() === '') {
                return res.status(400).json({
                    success: false,
                    message: 'Standard name is required'
                });
            }

            const name = standard_name.trim();

            // Modern async insert
            const result = await StandardModel.add(name);
            return res.status(201).json({
                success: true,
                message: 'Standard added successfully',
                data: {
                    id: result.insertId,
                    name: name
                }
            });
        } catch (error) {
            console.error('Error in adding standard:', error);
            return res.status(500).json({
                success: false,
                message: 'Server error'
            });
        }
    }

    static async get_standard(req, res) {
        try {
            const { standard_id } = req.body;

            if (!standard_id) {
                return res.status(400).json({
                    success: false,
                    message: 'Standard name is required'
                });
            }

            const name = standard_id;

            // Modern async insert
            const result = await StandardModel.get_standard(name);

            return res.status(200).json({
                success: true,
                data: result
            });

        } catch (error) {
            console.error('Error in adding standard:', error);
            return res.status(500).json({
                success: false,
                message: 'Server error'
            });
        }
    }

    static async addFees(req, res) {
        try {
            const { title, amount, standard_id } = req.body;

            if (!title || !amount || !standard_id) {
                return res.status(400).json({
                    success: false,
                    message: 'All datas is required'
                });
            }


            // Modern async insert
            StandardModel.addFees(title, amount, standard_id, (err, result) => {
                if (err) {
                    return res.status(400).json({
                        success: false,
                        message: 'Standard added unccessfully',
                        error: err
                    });
                }
                return res.status(201).json({
                    success: true,
                    message: 'Standard added successfully',
                    data: {
                        id: result.insertId,
                        name: name
                    }
                });
            });


        } catch (error) {
            console.error('Error in adding standard:', error);
            return res.status(500).json({
                success: false,
                message: 'Server error'
            });
        }
    }

    static async getFeesByStandard(req, res) {
        try {
            const { standard_id } = req.params;

            // Validate that standard_id is provided
            if (!standard_id) {
                return res.status(400).json({
                    success: false,
                    message: 'Standard ID is required'
                });
            }

            // Fetch fees based on the standard_id
            const fees = await StandardModel.getFeesByStandard(standard_id);

            if (!fees.length) {
                return res.status(404).json({
                    success: false,
                    message: 'No fees found for the provided standard ID'
                });
            }

            // Return the fees if found
            return res.status(200).json({
                success: true,
                data: fees
            });
        } catch (error) {
            console.error('Error fetching fees:', error);
            return res.status(500).json({
                success: false,
                message: 'Server error'
            });
        }
    }

    static async getAll(req, res) {
        try {
            const standards = await StandardModel.getAll();
            return res.status(200).json({
                success: true,
                data: standards
            });
        } catch (error) {
            console.error('Error fetching standards:', error); // 👈 Check what's printed here
            return res.status(500).json({
                success: false,
                message: 'Server error'
            });
        }
    }

    static async editStandards(req, res) {
        const { id } = req.params;
        const { standard_name } = req.body;

        try {
            const result = await StandardModel.editStandards(id, standard_name);

            if (result.affectedRows === 0) {
                return res.status(404).json({ message: 'Standard not found' });
            }

            return res.status(200).json({
                success:true,
                message: 'Standard updated successfully' });
        } catch (error) {
            console.error('Error updating standard:', error);
            return res.status(500).json({ message: 'Internal server error' });
        }
    }

    static async deleteStandards(req, res) {
        const { id } = req.params.id;

        try {
            const result = await StandardModel.deleteStandardById(parseInt(id));

            if (result.affectedRows === 0) {
                return res.status(404).json({ success: false, message: 'Standard not found' });
            }

            return res.status(200).json({ success: true, message: 'Standard deleted successfully' });
        } catch (error) {
            console.error('Error deleting standard:', error);
            return res.status(500).json({ success: false, message: 'Internal server error' });
        }
    }
}

export default StandardsController;
