import axios from "axios";

export const imageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", `dak_dhan_unsigned`);

    try {
        const response = await axios.post(
            `https://api.cloudinary.com/v1_1/krq/image/upload`,
            formData
        );
        return response;
    } catch (error) {
        console.error("Upload failed:", error);
    }
};