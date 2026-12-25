const {spawnSync} = require('child_process');
const path = require('path');

exports.default = async function afterSign(context) {
    if ((context.electronPlatformName === 'darwin' || context.electronPlatformName === 'mas') && !process.env.CSC_LINK) {
        const appBundle = path.join(context.appOutDir, `${context.packager.appInfo.productFilename}.app`);
        const signResult = spawnSync('codesign', ['--force', '--deep', '--sign', '-', appBundle], {stdio: 'inherit'});
        if (signResult.status !== 0) {
            throw new Error(`Failed to deep ad-hoc sign ${appBundle}`);
        }
    }
};
