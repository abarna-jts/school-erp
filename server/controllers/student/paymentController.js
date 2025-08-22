import { ValidationError } from "../../errors/ApiError.js";
import PaymentModels from "../../models/student/paymentModel.js";
class PaymentController {

    static async finderUser(req, res, next) {
        try {
            // Get and safely convert IDs
            const user_id = req.params.id ? parseInt(req.params.id) : null;
            const fees_id = req.body.id ? parseInt(req.body.id) : null;
            
            const isUserIDInvalid = user_id === null || isNaN(user_id);
            const isFeesIDInvalid = fees_id === null || isNaN(fees_id);

            if (isUserIDInvalid || isFeesIDInvalid) {
                throw new ValidationError("At least one valid ID is required");
            }
            const result = await PaymentModels.finderUser(user_id, fees_id)
            return res.status(200).json({
                success: true,
                message: 'IDs processed successfully',
                data: result
            });

        } catch (error) {
            console.error('FinderUser Error:', error);
            const statusCode = error instanceof ValidationError ? 400 : 500;
            const errorMessage = error instanceof ValidationError
                ? error.message
                : 'Internal server error';

            return res.status(statusCode).json({
                success: false,
                message: errorMessage,
                error: process.env.NODE_ENV === 'development' ? error.message : undefined
            });
        }
    }
}
export default PaymentController;