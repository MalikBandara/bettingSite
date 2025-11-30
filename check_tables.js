    
require('dotenv').config();
import connection from "./src/config/connectDB";

const checkTables = async () => {
    try {
        const tables = ['turn_over', 'minutes_1', 'wingo', 'users', 'k3', 'result_k3', '5d', 'result_5d', 'recharge', 'withdraw', 'point_list'];
        for (const table of tables) {
            try {
                await connection.query(`SELECT 1 FROM ${table} LIMIT 1`);
                console.log(`Table '${table}' exists.`);
            } catch (error) {
                if (error.code === 'ER_NO_SUCH_TABLE') {
                    console.log(`Table '${table}' DOES NOT EXIST.`);
                } else {
                    console.log(`Error checking table '${table}':`, error.message);
                }
            }
        }
        process.exit(0);
    } catch (error) {
        console.error("Error checking tables:", error);
        process.exit(1);
    }
};

checkTables();
