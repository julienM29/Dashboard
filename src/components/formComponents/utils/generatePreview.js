export const generatePreview = (file, maxWidth = 300) => {
  return new Promise((resolve) => {
    const img = new Image();
    const url = URL.createObjectURL(file);

    img.src = url;

    img.onload = () => {
      const scale = maxWidth / img.width;
      const width = maxWidth;
      const height = img.height * scale;

      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;

      const ctx = canvas.getContext("2d");

      // 🔥 qualité max resize
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";

      ctx.drawImage(img, 0, 0, width, height);

      const preview = canvas.toDataURL("image/jpeg", 0.9);

      URL.revokeObjectURL(url);
      resolve(preview);
    };
  });
};