const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config({ path: './.env' });

const OrderSchema = new mongoose.Schema({}, { strict: false });
const Order = mongoose.model('Order', OrderSchema);

async function checkOrders() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB connected.');

        const orders = await Order.find({});
        console.log(`Found ${orders.length} orders in the database.`);
        
        if (orders.length > 0) {
            console.log('Most recent order:');
            console.log(JSON.stringify(orders[orders.length - 1], null, 2));
        }

    } catch (err) {
        console.error(err);
    } finally {
        process.exit(0);
    }
}

checkOrders();
