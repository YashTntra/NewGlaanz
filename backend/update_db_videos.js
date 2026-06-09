const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config({ path: './.env' });

const ProductSchema = new mongoose.Schema({}, { strict: false });
const Product = mongoose.model('Product', ProductSchema);

const urlList = [
"https://res.cloudinary.com/dhdmipppx/video/upload/v1780925330/POLKI_Necklaces_video_grapyz.mp4",
"https://res.cloudinary.com/dhdmipppx/video/upload/v1780925329/Victorian_Emerald_String_video_mwgsex.mp4",
"https://res.cloudinary.com/dhdmipppx/video/upload/v1780925325/Oxidized_Tribal_Bangles_video_lznnyv.mp4",
"https://res.cloudinary.com/dhdmipppx/video/upload/v1780925322/Oxidized_Tribal_Studs_video_fs3bda.mp4",
"https://res.cloudinary.com/dhdmipppx/video/upload/v1780925321/Meenakari_Kundan_Studs_video_ow1aoz.mp4",
"https://res.cloudinary.com/dhdmipppx/video/upload/v1780925319/polki-statement-set-video_v0hcxf.mp4",
"https://res.cloudinary.com/dhdmipppx/video/upload/v1780925317/Heritage_Drop_Earrings_video_wklhws.mp4",
"https://res.cloudinary.com/dhdmipppx/video/upload/v1780925316/Celestial_Chandbalis_video_d1s4um.mp4",
"https://res.cloudinary.com/dhdmipppx/video/upload/v1780925312/Gajra_Gold_Bangles_Set_video_lfvyxa.mp4",
"https://res.cloudinary.com/dhdmipppx/video/upload/v1780925311/Floral_Gold_Jhumkis_video_dvwcps.mp4",
"https://res.cloudinary.com/dhdmipppx/video/upload/v1780925304/Festive_Gold_String_video_hiuba2.mp4",
"https://res.cloudinary.com/dhdmipppx/video/upload/v1780925300/Designer_AD_Kada_Set_video_xv34oi.mp4",
"https://res.cloudinary.com/dhdmipppx/video/upload/v1780925298/Classic_Jhumka_Shine_video_qlcwwe.mp4",
"https://res.cloudinary.com/dhdmipppx/video/upload/v1780925296/Antique_Elephant_Kada_video_oqenbq.mp4",
"https://res.cloudinary.com/dhdmipppx/video/upload/v1780925288/Antique_Peacock_Rani_Haar_video_cqxz55.mp4",
"https://res.cloudinary.com/dhdmipppx/video/upload/v1780925286/temple-gold-choker-video_l7pw5b.mp4",
"https://res.cloudinary.com/dhdmipppx/video/upload/v1780925284/jaipur-meenakari-set-video_zsunwc.mp4",
"https://res.cloudinary.com/dhdmipppx/video/upload/v1780925280/antique-temple-bangles-video_mrzug1.mp4",
"https://res.cloudinary.com/dhdmipppx/video/upload/v1780925279/oxidized-tribal-mala-video_icpeod.mp4",
"https://res.cloudinary.com/dhdmipppx/video/upload/v1780925275/bridal-kundan-layer-video_lsicix.mp4",
"https://res.cloudinary.com/dhdmipppx/video/upload/v1780925273/maharani-polki-ring-video_k3xnsw.mp4",
"https://res.cloudinary.com/dhdmipppx/video/upload/v1780925267/royal-velvet-bangle-mix-video_jw33lh.mp4"
];

const mappings = urlList.map(url => {
    const parts = url.split('/');
    const filenameWithExt = parts[parts.length - 1];
    const ext = filenameWithExt.split('.').pop();
    const filenameNoExt = filenameWithExt.split('.')[0];
    
    const lastUnderscoreIndex = filenameNoExt.lastIndexOf('_');
    let baseName = filenameNoExt;
    if (lastUnderscoreIndex !== -1 && filenameNoExt.length - lastUnderscoreIndex === 7) {
        baseName = filenameNoExt.substring(0, lastUnderscoreIndex);
    }
    
    let possibleLocalPaths = [
        `/Videos/${baseName}.${ext}`,
        `/Videos/${baseName.replace(/_/g, ' ')}.${ext}`,
        `/Videos/${baseName.replace(/_/g, '-')}.${ext}`
    ];
    
    if (baseName === 'Antique_Peacock_Rani_Haar_video') possibleLocalPaths.push('/Videos/Antique Peacock Rani Haar video.mp4');

    return { url, possibleLocalPaths };
});

function getReplacement(oldPath) {
    if (!oldPath) return oldPath;
    for (let mapping of mappings) {
        if (mapping.possibleLocalPaths.includes(oldPath)) {
            return mapping.url;
        }
    }
    return oldPath;
}

async function updateDB() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB connected.');

        const products = await Product.find({});
        let updatedCount = 0;

        for (let product of products) {
            let changed = false;
            let doc = product._doc;

            if (doc.detailImages && Array.isArray(doc.detailImages)) {
                for (let i = 0; i < doc.detailImages.length; i++) {
                    const repl = getReplacement(doc.detailImages[i]);
                    if (repl !== doc.detailImages[i]) {
                        doc.detailImages[i] = repl;
                        changed = true;
                    }
                }
            }

            if (changed) {
                await Product.updateOne({ _id: product._id }, { $set: doc });
                updatedCount++;
            }
        }

        console.log(`Finished updating. Total products modified in DB: ${updatedCount}`);

    } catch (err) {
        console.error('Error updating DB:', err);
    } finally {
        process.exit(0);
    }
}

updateDB();
