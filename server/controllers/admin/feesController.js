import feesModel from "../../models/admin/feesModel.js";
import { ValidationError } from '../../errors/ApiError.js';

class FeesController {

    static async getAllFees(req, res, ) {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const {standard_id} = req.query;
    
        
        const result = await feesModel.getAllfees(page, limit, standard_id);

        return res.status(200).json({
            success: true,
            message: 'Fees retrieved successfully',
            data: result.data,
            pagination: {
                totalItems: result.totalItems,
                totalPages: result.totalPages,
                page: result.page,
                limit: result.limit
            }
        });
    } catch (err) {
        return res.status(500).json({
            success: false,
            message: 'Fees retrieved have some issues',
        });
    }
}

    static async manageFees(req, res, next) {
        try {
            console.log(req.body);
            
            let { title, amount, extraFees, standard_id } = req.body;
            let id = req.params.id || req.body.id;

            // Validation
            if (!title || !amount || !standard_id) {
                throw new ValidationError('All fields are required');
            }

            title = title.trim();
            amount = parseFloat(amount);
            extraFees = extraFees ? parseFloat(extraFees) : 0;
            standard_id = parseInt(standard_id);

            if (isNaN(amount) || isNaN(standard_id)) {
                throw new ValidationError('Amount and Standard ID must be valid numbers');
            }

            let dbResult;
            let message;

            // If id exists, update the fees, otherwise add new fees
            if (id) {
                id = parseInt(id);
                if (isNaN(id)) {
                    throw new ValidationError('ID must be a valid number');
                }
                dbResult = await feesModel.addFees(id, title, amount, extraFees, standard_id);
                message = 'Fees updated successfully';
            } else {
                dbResult = await feesModel.addFees(null, title, amount, extraFees, standard_id);
                message = 'Fees added successfully';
            }


            // Ensure that dbResult contains the data expected
            if (dbResult && dbResult.id) {
                return res.status(201).json({
                    success: true,
                    message: message,
                    data: dbResult
                });
            } else {
                throw new Error('Database operation did not return expected result');
            }

        } catch (error) {
            console.error('Controller error:', error);
            // Handle different error types
            if (error.code === 'ER_DUP_ENTRY') {
                error = new ValidationError('This fee entry already exists');
            } else if (error.code === 'ER_NO_REFERENCED_ROW') {
                error = new ValidationError('Invalid standard_id reference');
            }

            // Pass to error handling middleware
            next(error);
        }
    }
    
    static async deleteFees(req, res, next) {
        try {
            const id = req.params.id;
            if (!id) {
                throw new ValidationError('ID is required');
            }
            const result = await feesModel.deleteFees(id);
            if (result.affectedRows === 0) {
                throw new ValidationError('No fees found with this ID');
            }
            return res.status(200).json({
                success: true,
                message: 'Fees deleted successfully',
                data: result
            })
        }
        catch (error) {
            next(error)
        }
    }
}
export default FeesController;
