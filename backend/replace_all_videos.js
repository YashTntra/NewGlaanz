const fs = require('fs');
const path = require('path');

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
"https://res.cloudinary.com/dhdmipppx/video/upload/v1780925267/royal-velvet-bangle-mix-video_jw33lh.mp4",
"https://res.cloudinary.com/dhdmipppx/video/upload/v1780914200/Background_video_slkvgn.mp4",
"https://res.cloudinary.com/dhdmipppx/video/upload/v1780914153/Background_video_2_w9bzeb.mp4"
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
        `/Videos/${baseName.replace(/_/g, '-')}.${ext}`,
        `/image/${baseName}.${ext}`,
        `/image/${baseName.replace(/_/g, ' ')}.${ext}`,
        `/image/${baseName.replace(/_/g, '-')}.${ext}`
    ];
    
    // Explicit overrides for known exact matches from previous grep
    if (baseName === 'Background_video' || baseName === 'Background_video_slkvgn') possibleLocalPaths.push('/image/Background video.mp4');
    if (baseName === 'Background_video_2' || baseName === 'Background_video_2_w9bzeb') possibleLocalPaths.push('/image/Background video 2.mp4');
    if (baseName === 'Antique_Peacock_Rani_Haar_video') possibleLocalPaths.push('/Videos/Antique Peacock Rani Haar video.mp4');

    return { url, possibleLocalPaths };
});

function walkDir(dir, callback) {
    fs.readdirSync(dir).forEach(f => {
        let dirPath = path.join(dir, f);
        let isDirectory = fs.statSync(dirPath).isDirectory();
        if (isDirectory) {
            if (f !== 'node_modules' && f !== '.git' && f !== 'dist') {
                walkDir(dirPath, callback);
            }
        } else {
            if (dirPath.endsWith('.tsx') || dirPath.endsWith('.ts') || dirPath.endsWith('.js') || dirPath.endsWith('.css') || dirPath.endsWith('.html')) {
                callback(path.join(dir, f));
            }
        }
    });
}

const frontendDir = path.join(__dirname, '..', 'frontend');
console.log('Replacing videos in frontend dir:', frontendDir);

let totalReplacements = 0;

walkDir(frontendDir, (filePath) => {
    let content = fs.readFileSync(filePath, 'utf8');
    let originalContent = content;
    
    mappings.forEach(mapping => {
        mapping.possibleLocalPaths.forEach(localPath => {
            if (content.includes(localPath)) {
                content = content.split(localPath).join(mapping.url);
                console.log(`Replaced ${localPath} with ${mapping.url} in ${path.basename(filePath)}`);
                totalReplacements++;
            }
        });
    });
    
    if (content !== originalContent) {
        fs.writeFileSync(filePath, content, 'utf8');
    }
});

console.log(`Finished. Total replacements: ${totalReplacements}`);
