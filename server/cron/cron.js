import db from '../config/db.js';
import cron from 'node-cron';


cron.schedule('* * * * *', () => {

  const currentDate = new Date();
  const istOffset = 5.5 * 60; // IST offset in minutes
  const localDate = new Date(currentDate.getTime() + istOffset * 60000); // Convert to IST
  
  // Format the date to 'YYYY-MM-DD HH:mm:ss'
  const formattedDate = localDate.toISOString().slice(0, 19).replace('T', ' ');

  console.log(formattedDate);

  const query = 'DELETE FROM tokens WHERE expires_at < ?';

  db.query(query, [formattedDate], (err, results) => {
    if (err) {
      console.error('Error deleting expired tokens:', err);
    } else {
    }
  });
});
