/* ========== Reading logic ========== */
export function readTextFile(file) {
    return new Promise((resolve, reject) => {
        if (!file.name.toLowerCase().endsWith('.txt'))
            return reject(new Error('Only .txt files allowed'));

        const r = new FileReader();
        r.onload = () => resolve(r.result);
        r.onerror = () => reject(r.error);
        r.readAsText(file);
    });
}

export async function readTxtFromZip(zipFile) {
    // 1. turn the raw File into a JSZip instance; 2. loadAsync returns a promise -> await waits until done
    const zip = await JSZip.loadAsync(zipFile);
    const txtEntries = Object.values(zip.files) // zip.files is an object whose values are zip entries
        .filter(
            f => !f.dir                                     // skip folders
                && f.name.split('/').length === 1           // the root one
                && f.name.toLowerCase().endsWith('.txt')    // only .txt
        );
    return txtEntries[0].async('string'); // turn that zip entry into a JS string
}
