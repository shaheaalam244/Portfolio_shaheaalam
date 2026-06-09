import { v2 as cloudinary } from 'cloudinary';
import dotenv from 'dotenv';
dotenv.config();
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET
});
cloudinary.uploader.upload('./dist/server/uploads/projects/image.png', { folder: 'portfolio-uploads/projects' })
  .then(result => console.log('UPLOADED_URL:' + result.secure_url))
  .catch(error => console.error(error));
