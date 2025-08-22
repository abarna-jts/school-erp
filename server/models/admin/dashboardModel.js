// DashboardModel.js
import db from '../../config/db.js';

class DashboardModel {
    static async latestPayment() {
        const sql = `
        SELECT 
    o.*,
    DATE_FORMAT(o.created_at, '%d/%m/%Y') AS created_at_formatted,
    s.first_name AS student_name
FROM 
    orders o
LEFT JOIN 
    students s ON o.students_id = s.student_id
WHERE 
    o.created_at >= NOW() - INTERVAL 7 DAY
    AND o.payment_id IS NOT NULL
    AND o.signature IS NOT NULL
ORDER BY 
    o.created_at DESC;;
        `;
        try {
            const [results] = await db.query(sql);
            return results;
        } catch (err) {
            throw err;
        }
    }

    static async counts() {
        try {
            // Execute all queries in parallel for better performance
            const [
                [studentCount],
                [todayVsLast],
                [monthlyComparison]
            ] = await Promise.all([
                db.query('SELECT count(*) AS total FROM students'),
                db.query(`
                    WITH 
                    today_data AS (
                        SELECT COALESCE(SUM(amount), 0) AS amount
                        FROM orders
                        WHERE DATE(created_at) = CURDATE()
                    ),
                    last_payment_day AS (
                        SELECT 
                            DATE(created_at) AS payment_date,
                            SUM(amount) AS amount
                        FROM orders
                        WHERE DATE(created_at) < CURDATE()
                        GROUP BY DATE(created_at)
                        ORDER BY DATE(created_at) DESC
                        LIMIT 1
                    )
                    SELECT 
                        t.amount AS today_amount,
                        l.amount AS last_payment_amount,
                        l.payment_date AS last_payment_date,
                        DATEDIFF(CURDATE(), l.payment_date) AS days_since_last_payment,
                        CASE 
                            WHEN l.amount IS NULL THEN NULL
                            WHEN l.amount = 0 THEN NULL
                            ELSE ((t.amount - l.amount) / l.amount) * 100
                        END AS percentage_difference,
                        CASE
                            WHEN l.amount IS NULL OR l.amount = 0 THEN 'N/A'
                            WHEN t.amount > l.amount THEN CONCAT('↑ +', ROUND(((t.amount - l.amount) / l.amount) * 100, 2), '%')
                            WHEN t.amount < l.amount THEN CONCAT('↓ ', ROUND(((t.amount - l.amount) / l.amount) * 100, 2), '%')
                            ELSE '→ 0% (No change)'
                        END AS change_direction
                    FROM 
                        today_data t,
                        last_payment_day l
                `),
                db.query(`
                    WITH 
                    current_month AS (
                        SELECT 
                            COALESCE(SUM(amount), 0) AS revenue,
                            DATE_FORMAT(CURDATE(), '%M %Y') AS month_name
                        FROM orders
                        WHERE 
                            YEAR(created_at) = YEAR(CURDATE())
                            AND MONTH(created_at) = MONTH(CURDATE())
                    ),
                    previous_month AS (
                        SELECT 
                            COALESCE(SUM(amount), 0) AS revenue,
                            DATE_FORMAT(DATE_SUB(CURDATE(), INTERVAL 1 MONTH), '%M %Y') AS month_name
                        FROM orders
                        WHERE 
                            YEAR(created_at) = YEAR(DATE_SUB(CURDATE(), INTERVAL 1 MONTH))
                            AND MONTH(created_at) = MONTH(DATE_SUB(CURDATE(), INTERVAL 1 MONTH))
                    )
                    SELECT 
                        c.month_name AS current_month,
                        c.revenue AS current_month_revenue,
                        p.month_name AS previous_month,
                        p.revenue AS previous_month_revenue,
                        CASE 
                            WHEN p.revenue = 0 THEN NULL
                            ELSE ROUND(((c.revenue - p.revenue) / p.revenue) * 100, 2)
                        END AS percentage_change,
                        CONCAT(
                            CASE 
                                WHEN c.revenue > p.revenue THEN '↑'
                                WHEN c.revenue < p.revenue THEN '↓'
                                ELSE '→'
                            END,
                            ' ',
                            CASE 
                                WHEN p.revenue = 0 THEN 'N/A'
                                ELSE CONCAT(ABS(ROUND(((c.revenue - p.revenue) / p.revenue) * 100, 2)), '%')
                            END
                        ) AS change_direction
                    FROM 
                        current_month c,
                        previous_month p
                `)
            ]);

            return {
                studentCount: studentCount[0].total,
                todayVsLast: todayVsLast[0] || null,
                monthlyComparison: monthlyComparison[0] || null
            };

        } catch (err) {
            throw err;
        }
    }
    static async getMonthlyreport() {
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
            const [result] = await db.query(sql);
            return result;
        } catch (err) {
            throw err;
        }
    }
}

export default DashboardModel;