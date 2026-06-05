export const loginUser = async (userData: {
  email: string;
  password: string;
}) => {
  const response = await fetch(
    "http://10.51.2.149:8082/api/auth/login",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(userData),
    }
  );

  const text = await response.text();

  console.log("Backend Response:", text);

  if (!response.ok) {
    throw new Error(text);
  }

  return JSON.parse(text);
};