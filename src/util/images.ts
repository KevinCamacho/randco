// Every image under src/images, resolved to its final bundled URL by Vite.
const images = import.meta.glob<string>('../images/{carousel,StylistsPage,ProductsPage,AboutUsPage}/*.{jpg,jpeg,png}', {
    eager: true,
    query: '?url',
    import: 'default',
});

/** Look up an image in src/images by folder and file name, e.g. getImage('carousel', 'RCO-101.jpg'). */
export const getImage = (folder: string, fileName: string): string => {
    const url = images[`../images/${folder}/${fileName}`];
    if (!url) {
        throw new Error(`Image not found: src/images/${folder}/${fileName}`);
    }
    return url;
};
