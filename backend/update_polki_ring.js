const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('./models/Product');

dotenv.config();

const updateProduct = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB Connected...');

        const result = await Product.findOneAndUpdate(
            { id: 'ring-01' },
            {
                imageUrl: '/image/Maharani Polki Ring 1.png',
                detailImages: ['/image/Maharani Polki Ring 1.png', '/image/Maharani Polki Ring.png']
            },
            { new: true }
        );

        if (result) {
            console.log('Product Updated:', result.name);
        } else {
            console.log('Product not found');
        }

        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

updateProduct();
