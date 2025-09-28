import { Pool } from 'pg';

const PG_URI = process.env.PG_URI
console.log(PG_URI)

const pool = new Pool({
    connectionString: PG_URI,
    ssl: {
        rejectUnauthorized: false
    }
})

// pool.on('connect', () => {
//     console.log('✅ Database pool connected successfully');
// });

// pool.on('error', (err) => {
//     console.error('❌ Database pool error:', err.message);
// });

// Test connection immediately and explicitly
const testConnection = async () => {
    console.log('🔄 Testing database connection...');
    
    try {
        const client = await pool.connect();
        console.log('✅ Successfully acquired client from pool');
        
        const result = await client.query('SELECT NOW() as current_time');
        console.log('✅ Database query successful. Current time:', result.rows[0].current_time);
        
        client.release();
        console.log('✅ Client released back to pool');
        return true;
    } catch (error: any) {
        console.error('❌ Database connection FAILED:');
        console.error('❌ Error message:', error.message);
        console.error('❌ Full error:', error);
        return false;
    }
};

// Test the connection right away
testConnection().then(success => {
    if (success) {
        console.log('🎉 Database connection is WORKING!');
    } else {
        console.log('💥 Database connection FAILED!');
    }
});

export { pool }

export const db = {
    query: (text: string, params: any[]) => {
        console.log('executed query', text)
        return pool.query(text, params)
    }
}

