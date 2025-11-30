// Dynamically import all images from the assets directory
const resourceIcons = import.meta.glob('/src/assets/icons/resources/*.{png,jpg,jpeg,webp,svg}', { eager: true });
const producerIcons = import.meta.glob('/src/assets/icons/producers/*.{png,jpg,jpeg,webp,svg}', { eager: true });
const backgrounds = import.meta.glob('/src/assets/backgrounds/*.{png,jpg,jpeg,webp,svg}', { eager: true });

// Helper to get the URL from the module
function getUrl(modules: Record<string, unknown>, path: string): string | undefined {
    const mod = modules[path] as { default: string } | undefined;
    return mod?.default;
}

export const AssetLoader = {
    getResourceIcon: (id: string) => {
        // Try to find a matching icon file
        const path = `/src/assets/icons/resources/${id}_icon.png`;
        return getUrl(resourceIcons, path);
    },

    getProducerIcon: (id: string) => {
        // Try snake_case conversion for the file name if needed, or just use the ID
        // Our convention in prompts was snake_case (e.g. time_anchor_icon.png)
        const snakeId = id.replace(/[A-Z]/g, letter => `_${letter.toLowerCase()}`);
        const path = `/src/assets/icons/producers/${snakeId}_icon.png`;
        return getUrl(producerIcons, path);
    },

    getBackground: (name: string) => {
        const path = `/src/assets/backgrounds/${name}.png`;
        return getUrl(backgrounds, path);
    }
};
