import DashboardModel from "../../models/admin/dashboardModel.js";
import { ValidationError } from "../../errors/ApiError.js";


class DashboardController {

    static async LatestPayments(req, res) {
        try {
            const result = await DashboardModel.latestPayment();
            console.log(result);
            return res.status(200).json({
                success: true,
                message: 'Latest Payments Get successfully',
                data: result
            });
        } catch (error) {
            console.error('Data get Error:', error);
            const statusCode = error instanceof ValidationError ? 400 : 500;
            return res.status(statusCode).json({
                success: false,
                message: error.message || 'Latust paymet data get some issue',
                error: process.env.NODE_ENV === 'development' ? error.stack : undefined
            });
        }
    }
    static async LatestCounts(req, res) {
        try {
            const result = await DashboardModel.counts();

            return res.status(200).json({
                success: true,
                message: 'Get All Counts successfully',
                data: {
                    studentCount: result.studentCount,
                    paymentComparison: result.todayVsLast,
                    revenueComparison: result.monthlyComparison
                }
            });

        } catch (error) {
            console.error('Data get Error:', error);
            const statusCode = error instanceof ValidationError ? 400 : 500;
            return res.status(statusCode).json({
                success: false,
                message: error.message || 'Latest payment data retrieval issue',
                error: process.env.NODE_ENV === 'development' ? error.stack : undefined
            });
        }
    }    static async monthlyPayment(req, res) {
        try{
            const result = await DashboardModel.getMonthlyreport();
            return res.status(200).json({
                success: true,
                message: 'Data is get successfully',
                data: result
            })
        }catch(err){
            console.error('Fees report controller error: ', err);
            res.status(500).json({
                success: false,
                message: "Something went wrong while fetching fee reports",
            });
        }

    }
}
export default DashboardController;