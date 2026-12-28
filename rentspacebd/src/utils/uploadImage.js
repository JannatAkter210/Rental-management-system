export const uploadImageToImgBB = async (imageFile) => {
  const formData = new FormData();
  formData.append("image", imageFile);

  const apiKey = "YOUR_IMGBB_API_KEY"; // imgbb.com থেকে ফ্রি API key নিয়ে বসাবেন
  const res = await fetch(`https://imgbb.com{apiKey}`, {
    method: "POST",
    body: formData,
  });

  const data = await res.json();
  if (!data.success) {
    throw new Error("Image upload failed");
  }
  return data.data.display_url;
};
