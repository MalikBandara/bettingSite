
require('dotenv').config();
import connection from "./src/config/connectDB";

const createTable = async () => {
    try {
        const createTableQuery = `
            CREATE TABLE IF NOT EXISTS level (
                id INT AUTO_INCREMENT PRIMARY KEY,
                level INT NOT NULL,
                f1 DECIMAL(10, 2) DEFAULT 0,
                f2 DECIMAL(10, 2) DEFAULT 0,
                f3 DECIMAL(10, 2) DEFAULT 0,
                f4 DECIMAL(10, 2) DEFAULT 0
            );
        `;
        await connection.execute(createTableQuery);
        console.log("Table 'level' created successfully.");

        // Check if table is empty
        const [rows] = await connection.query('SELECT * FROM level');
        if (rows.length === 0) {
            const insertQuery = `
                INSERT INTO level (level, f1, f2, f3, f4) VALUES 
                (0, 0.6, 0.3, 0.2, 0.1),
                (1, 0.6, 0.3, 0.2, 0.1),
                (2, 0.6, 0.3, 0.2, 0.1),
                (3, 0.6, 0.3, 0.2, 0.1),
                (4, 0.6, 0.3, 0.2, 0.1),
                (5, 0.6, 0.3, 0.2, 0.1),
                (6, 0.6, 0.3, 0.2, 0.1);
            `;
            await connection.execute(insertQuery);
            console.log("Default data inserted into 'level' table.");
        } else {
            console.log("'level' table already has data.");
        }
        process.exit(0);
    } catch (error) {
        console.error("Error creating table:", error);
        process.exit(1);
    }
};

createTable();
