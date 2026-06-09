const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config({ path: './.env' });

const ProductSchema = new mongoose.Schema({}, { strict: false });
const Product = mongoose.model('Product', ProductSchema);

const replacements = [
    {
        oldPath: '/image/temple-gold-choker-box.png',
        newUrl: 'https://res.cloudinary.com/dhdmipppx/image/upload/v1780926251/temple-gold-choker-box_v25txy.jpg'
    },
    {
        oldPath: '/image/oxidized-tribal-mala-box.png',
        newUrl: 'https://res.cloudinary.com/dhdmipppx/image/upload/v1780926240/oxidized-tribal-mala-box_kfpyjo.jpg'
    },
    {
        oldPath: '/image/maharani-polki-ring-box.png',
        newUrl: 'https://res.cloudinary.com/dhdmipppx/image/upload/v1780926083/maharani-polki-ring-box_g2b9ba.jpg'
    },
    {
        oldPath: '/image/antique-temple-bangles-box.png',
        newUrl: 'https://res.cloudinary.com/dhdmipppx/image/upload/v1780926064/antique-temple-bangles-box_n2lg67.jpg'
    },
    {
        oldPath: '/image/jaipur-meenakari-set-box.png',
        newUrl: 'https://res.cloudinary.com/dhdmipppx/image/upload/v1780925880/jaipur-meenakari-set-box_mbdhk4.jpg'
    }
];

// 1. Update frontend constants.tsx
const constantsPath = path.join(__dirname, '..', 'frontend', 'constants.tsx');
let content = fs.readFileSync(constantsPath, 'utf8');
let replacedCount = 0;

replacements.forEach(rep => {
    // split/join replaces all instances in the file
    if (content.includes(rep.oldPath)) {
        content = content.split(rep.oldPath).join(rep.newUrl);
        replacedCount++;
    }
});

fs.writeFileSync(constantsPath, content, 'utf8');
console.log(`Updated constants.tsx (${replacedCount} paths replaced)`);

// 2. Update MongoDB
async function updateDB() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB connected.');

        const products = await Product.find({});
        let dbUpdatedCount = 0;

        for (let product of products) {
            let changed = false;
            let doc = product._doc;

            replacements.forEach(rep => {
                if (doc.imageUrl === rep.oldPath) {
                    doc.imageUrl = rep.newUrl;
                    changed = true;
                }
                if (doc.hoverImageUrl === rep.oldPath) {
                    doc.hoverImageUrl = rep.newUrl;
                    changed = true;
                }
                if (doc.detailImages && Array.isArray(doc.detailImages)) {
                    for (let i = 0; i < doc.detailImages.length; i++) {
                        if (doc.detailImages[i] === rep.oldPath) {
                            doc.detailImages[i] = rep.newUrl;
                            changed = true;
                        }
                    }
                }
            });

            if (changed) {
                await Product.updateOne({ _id: product._id }, { $set: doc });
                dbUpdatedCount++;
            }
        }

        console.log(`Updated DB (${dbUpdatedCount} products modified)`);

    } catch (err) {
        console.error('Error updating DB:', err);
    } finally {
        process.exit(0);
    }
}

updateDB();
