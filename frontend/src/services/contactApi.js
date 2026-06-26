import authApi from "./authApi";

export async function sendContact(formData) {
  const response = await authApi.post(
    "/contact/send",
    formData
  );

  return response.data;
}

export async function getAllContacts() {
  const response = await authApi.get(
    "/contact/all"
  );

  return response.data;
}