import imageCompression from "browser-image-compression";

export const compressImage = async (file: File) => {
  const options = {
    maxSizeMB: 0.3,
    maxWidthOrHeight: 1280,
    useWebWorker: true,
    initialQuality: 0.7,
  };

  try {
    return await imageCompression(file, options);
  } catch (error) {
    console.error("Compress error:", error);

    return file;
  }
};