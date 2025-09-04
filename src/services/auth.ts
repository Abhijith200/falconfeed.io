// src/services/auth.ts
export async function login({ email, password }: { email: string; password: string }) {
  // ✅ Fake login - accept only one test user
  if (email === "test@falcon.io" && password === "123456") {
    return {
      message: "success",
      data: { token: "fake-jwt-token" }
    };
  } else {
    return { message: "Invalid credentials" };
  }
}

export async function signup({ email, password }: { email: string; password: string }) {
  // ✅ Fake signup - accept any email/password
  return {
    message: "success",
    data: { token: "fake-jwt-token" }
  };
}
