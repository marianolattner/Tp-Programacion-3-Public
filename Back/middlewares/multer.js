const multer = require("multer");
const path = require("path");
const fs = require("fs");

// Crear carpeta si no existe
const uploadPath = path.join(__dirname, "../public/images");
if (!fs.existsSync(uploadPath)) {
    fs.mkdirSync(uploadPath, { recursive: true });
}

// Extensiones permitidas
const allowedExtensions = [".jpg", ".jpeg", ".png", ".webp"];

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, uploadPath);
    },
    filename: function (req, file, cb) {
        const ext = path.extname(file.originalname).toLowerCase();
        const name = path.basename(file.originalname, ext).replace(/\s+/g, "_"); // reemplaza espacios por _
        cb(null, `${name}-${Date.now()}${ext}`);
    },
});

const fileFilter = (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    const mimetype = file.mimetype;

    const isExtensionOk = allowedExtensions.includes(ext);
    const isMimeOk = mimetype.startsWith("image/");

    if (isExtensionOk && isMimeOk) {
        cb(null, true);
    } else {
        cb(new Error("Solo se permiten imágenes .jpg, .png y .webp"));
    }
};

// Límite de tamaño: 2 MB
const upload = multer({
    storage,
    limits: {
        fileSize: 2 * 1024 * 1024, // 2MB
    },
    fileFilter,
});

module.exports = upload;
