import db from "../../config/db.js";

class AuthModel {
    static async checkLogin(email) {
        const sql = `SELECT * FROM users WHERE email = ?`;
        try{
            const [result] = await db.query(sql, [email]);
            return result;
        }catch(err){
            console.error('Check Login Error: ',err);
            throw err;
        }
    }
    static async insertUser({name, email,password, role}){
        
        const sql = 'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)';
        try{
            const [result] = await db.query(sql, [name, email, password, role])
            return result;
        }catch(err){
            console.error("Register Model: ", err);
            throw err;
        }
    }
}
export default AuthModel;