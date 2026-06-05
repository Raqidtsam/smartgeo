export const registerUser = async (userData: any) => {
  const response = await fetch("http://10.51.2.149:8082/api/auth/register", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      ...userData,
      role: "investor", 
    }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data?.message || "Registration failed");
  }

  return data;
};