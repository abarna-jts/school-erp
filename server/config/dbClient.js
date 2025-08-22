import db from './db.js';
import { promisify } from 'util';
const query = promisify(db.query).bind(db);
export { db, query };
