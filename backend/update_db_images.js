const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config({ path: './.env' });

const ProductSchema = new mongoose.Schema({}, { strict: false });
const Product = mongoose.model('Product', ProductSchema);

const urlList = [
"https://res.cloudinary.com/dhdmipppx/image/upload/v1780914186/Oxidized_curated_moods_r4oxqw.jpg",
"https://res.cloudinary.com/dhdmipppx/image/upload/v1780914182/classic-jhumka-shine-1_lczt74.jpg",
"https://res.cloudinary.com/dhdmipppx/image/upload/v1780914181/polki-necklaces-1_ticckd.png",
"https://res.cloudinary.com/dhdmipppx/image/upload/v1780914180/antique-peacock-rani-haar-1_my8hjy.png",
"https://res.cloudinary.com/dhdmipppx/image/upload/v1780914180/celestial-chandbalis-1_jlpauj.png",
"https://res.cloudinary.com/dhdmipppx/image/upload/v1780914177/antique-peacock-rani-haar-2_fgo52t.png",
"https://res.cloudinary.com/dhdmipppx/image/upload/v1780914158/oxidized-tribal-studs-3_kuvmzp.png",
"https://res.cloudinary.com/dhdmipppx/image/upload/v1780914154/bridal-kundan-layer_rrn43i.jpg",
"https://res.cloudinary.com/dhdmipppx/image/upload/v1780914149/antique-temple-bangles_soc3qr.jpg",
"https://res.cloudinary.com/dhdmipppx/image/upload/v1780914148/oxidized-tribal-mala-1_ksehrg.png",
"https://res.cloudinary.com/dhdmipppx/image/upload/v1780914147/oxidized-tribal-mala-2_pkmnck.png",
"https://res.cloudinary.com/dhdmipppx/image/upload/v1780914139/oxidized-tribal-studs-1_i0tian.png",
"https://res.cloudinary.com/dhdmipppx/image/upload/v1780914139/antique-elephant-kada_nd8wmq.jpg",
"https://res.cloudinary.com/dhdmipppx/image/upload/v1780914137/jaipur-meenakari-set-2_ijzgy5.png",
"https://res.cloudinary.com/dhdmipppx/image/upload/v1780914132/perfect_macro_iiselx.jpg",
"https://res.cloudinary.com/dhdmipppx/image/upload/v1780914131/oxidized-tribal-studs-2_r3tddn.png",
"https://res.cloudinary.com/dhdmipppx/image/upload/v1780914100/maharani-polki-ring-1_yfw7ck.png",
"https://res.cloudinary.com/dhdmipppx/image/upload/v1780914099/oxidized-tribal-bangles_tstjsg.png",
"https://res.cloudinary.com/dhdmipppx/image/upload/v1780914093/kundan-cocktail-choker-1_dvkdqx.png",
"https://res.cloudinary.com/dhdmipppx/image/upload/v1780914090/heritage-drop-earrings_qvdwlo.png",
"https://res.cloudinary.com/dhdmipppx/image/upload/v1780914088/meenakari-kundan-studs-new_bnkaa9.jpg",
"https://res.cloudinary.com/dhdmipppx/image/upload/v1780914086/meenakari-kundan-studs-1_la3l7t.png",
"https://res.cloudinary.com/dhdmipppx/image/upload/v1780914084/jaipur-meenakari-set-1_tfzego.png",
"https://res.cloudinary.com/dhdmipppx/image/upload/v1780914074/maharani-polki-ring_dqzogj.png",
"https://res.cloudinary.com/dhdmipppx/image/upload/v1780914070/floral-gold-jhumkis-2_mzfsqu.png",
"https://res.cloudinary.com/dhdmipppx/image/upload/v1780914063/macro_diamond_detail_yy8j8l.jpg",
"https://res.cloudinary.com/dhdmipppx/image/upload/v1780914062/gajra-gold-bangles-set-2_zpu0pl.png",
"https://res.cloudinary.com/dhdmipppx/image/upload/v1780914060/floral-gold-jhumkis-3_nsl6ic.png",
"https://res.cloudinary.com/dhdmipppx/image/upload/v1780914059/hero-background-new_q9wd1e.jpg",
"https://res.cloudinary.com/dhdmipppx/image/upload/v1780914058/heritage-drop-earrings-box_jkjnyn.jpg",
"https://res.cloudinary.com/dhdmipppx/image/upload/v1780914056/temple-gold-choker-2_bzav6g.png",
"https://res.cloudinary.com/dhdmipppx/image/upload/v1780914056/heritage-bg_fzxbhp.jpg",
"https://res.cloudinary.com/dhdmipppx/image/upload/v1780914054/gajra-gold-bangles-set_ubizxl.png",
"https://res.cloudinary.com/dhdmipppx/image/upload/v1780914054/festive-gold-string-1_evcso1.png",
"https://res.cloudinary.com/dhdmipppx/image/upload/v1780914037/floral-gold-jhumkis-1_jwpqpk.png",
"https://res.cloudinary.com/dhdmipppx/image/upload/v1780914034/festive-gold-string-2_gumelg.png",
"https://res.cloudinary.com/dhdmipppx/image/upload/v1780914031/temple-gold-choker-1_vwg98x.png",
"https://res.cloudinary.com/dhdmipppx/image/upload/v1780914030/victorian-emerald-string-1_wzeykp.png",
"https://res.cloudinary.com/dhdmipppx/image/upload/v1780914014/sparkling-ad-band-2_gkulzb.png",
"https://res.cloudinary.com/dhdmipppx/image/upload/v1780914013/victorian-emerald-string-2_dyier4.png",
"https://res.cloudinary.com/dhdmipppx/image/upload/v1780914013/sparkling-ad-band-3_ogds0i.png",
"https://res.cloudinary.com/dhdmipppx/image/upload/v1780914006/sparkling-ad-band-1_nm35xa.png",
"https://res.cloudinary.com/dhdmipppx/image/upload/v1780913995/polki-necklaces-2_asno37.png",
"https://res.cloudinary.com/dhdmipppx/image/upload/v1780913994/polki-statement-set-2_eg2a1e.png",
"https://res.cloudinary.com/dhdmipppx/image/upload/v1780913981/step2_artisan_bmfydx.jpg",
"https://res.cloudinary.com/dhdmipppx/image/upload/v1780913979/step1_raw_promise_mhnrwq.jpg",
"https://res.cloudinary.com/dhdmipppx/image/upload/v1780913977/polki-statement-set-box_jphhcm.png",
"https://res.cloudinary.com/dhdmipppx/image/upload/v1780913965/bridal-kundan-layer-box_wpelht.png",
"https://res.cloudinary.com/dhdmipppx/image/upload/v1780913964/royal-velvet-bangle-mix-box_zlnkqo.png",
"https://res.cloudinary.com/dhdmipppx/image/upload/v1780913960/royal-velvet-bangle-mix_u2rkc5.png"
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
    
    return {
        url,
        possibleLocalPaths: [
            `/image/${baseName}.${ext}`,
            `/image/${baseName.replace(/_/g, '-')}.${ext}`,
            `/image/${baseName.replace(/-/g, '_')}.${ext}`
        ]
    };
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

async function updateProducts() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB connected.');

        const products = await Product.find({});
        let updatedCount = 0;

        for (let product of products) {
            let changed = false;
            let doc = product._doc;

            if (doc.imageUrl) {
                const repl = getReplacement(doc.imageUrl);
                if (repl !== doc.imageUrl) {
                    doc.imageUrl = repl;
                    changed = true;
                }
            }

            if (doc.hoverImageUrl) {
                const repl = getReplacement(doc.hoverImageUrl);
                if (repl !== doc.hoverImageUrl) {
                    doc.hoverImageUrl = repl;
                    changed = true;
                }
            }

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

updateProducts();
