const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config({ path: './.env' });

const ProductSchema = new mongoose.Schema({}, { strict: false });
const Product = mongoose.model('Product', ProductSchema);

async function updateProducts() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB connected.');

        // Update ear-02
        await Product.updateOne(
            { id: 'ear-02' },
            { 
                $set: { 
                    imageUrl: 'https://res.cloudinary.com/dhdmipppx/image/upload/v1780914216/celestial-chandbalis-3_txm8ph.png',
                    detailImages: [
                        'https://res.cloudinary.com/dhdmipppx/image/upload/v1780914216/celestial-chandbalis-3_txm8ph.png', 
                        '/image/celestial-chandbalis-1.png', 
                        '/Videos/Celestial Chandbalis video.mp4'
                    ]
                } 
            }
        );
        console.log('Updated ear-02');

        // Update kun-01
        await Product.updateOne(
            { id: 'kun-01' },
            { 
                $set: { 
                    imageUrl: 'https://res.cloudinary.com/dhdmipppx/image/upload/v1780914183/bridal-kundan-set-1_xxcfni.png'
                } 
            }
        );
        console.log('Updated kun-01');

        // Update kun-02
        await Product.updateOne(
            { id: 'kun-02' },
            { 
                $set: { 
                    hoverImageUrl: 'https://res.cloudinary.com/dhdmipppx/image/upload/v1780914200/kundan-cocktail-choker-2_n6ylzf.png',
                    detailImages: [
                        '/image/kundan-cocktail-choker-1.png', 
                        'https://res.cloudinary.com/dhdmipppx/image/upload/v1780914200/kundan-cocktail-choker-2_n6ylzf.png'
                    ]
                } 
            }
        );
        console.log('Updated kun-02');

        // Update ban-02
        await Product.updateOne(
            { id: 'ban-02' },
            { 
                $set: { 
                    imageUrl: 'https://res.cloudinary.com/dhdmipppx/image/upload/v1780914214/designer-ad-kada-set_mjfmad.png',
                    detailImages: [
                        'https://res.cloudinary.com/dhdmipppx/image/upload/v1780914214/designer-ad-kada-set_mjfmad.png', 
                        '/Videos/Designer AD Kada Set video.mp4'
                    ]
                } 
            }
        );
        console.log('Updated ban-02');

        // Update ban-04
        await Product.updateOne(
            { id: 'ban-04' },
            { 
                $set: { 
                    imageUrl: 'https://res.cloudinary.com/dhdmipppx/image/upload/v1780914200/oxidized-tribal-bangles-box_diz9bp.png',
                    detailImages: [
                        'https://res.cloudinary.com/dhdmipppx/image/upload/v1780914200/oxidized-tribal-bangles-box_diz9bp.png', 
                        '/image/oxidized-tribal-bangles.png', 
                        '/Videos/Oxidized Tribal Bangles video.mp4'
                    ]
                } 
            }
        );
        console.log('Updated ban-04');

    } catch (err) {
        console.error('Error updating DB:', err);
    } finally {
        process.exit(0);
    }
}

updateProducts();
