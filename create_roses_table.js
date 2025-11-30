
require('dotenv').config();
import connection from "./src/config/connectDB";

const createTable = async () => {
    try {
        const createTableQuery = `
            CREATE TABLE IF NOT EXISTS roses (
                id INT AUTO_INCREMENT PRIMARY KEY,
                phone VARCHAR(20) NOT NULL,
                code VARCHAR(50) NOT NULL,
                invite VARCHAR(50) NOT NULL,
                f1 DECIMAL(20, 2) DEFAULT 0,
                f2 DECIMAL(20, 2) DEFAULT 0,
                f3 DECIMAL(20, 2) DEFAULT 0,
                f4 DECIMAL(20, 2) DEFAULT 0,
                time VARCHAR(50) DEFAULT '0'
            );
        `;
        await connection.execute(createTableQuery);
        console.log("Table 'roses' created successfully.");
        process.exit(0);
    } catch (error) {
        console.error("Error creating table:", error);
        process.exit(1);
    }
};

createTable();
