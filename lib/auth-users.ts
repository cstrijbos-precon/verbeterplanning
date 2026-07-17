interface AppUser {
  email: string;
  passwordHash: string;
}

function parseAppUsers(): AppUser[] {
  const raw = process.env.APP_USERS ?? "";
  return raw
    .split(",")
    .map((entry) => entry.trim())
    .filter(Boolean)
    .map((entry) => {
      const [email, passwordHash] = entry.split(":");
      return {
        email: email?.toLowerCase().trim() ?? "",
        passwordHash: passwordHash?.trim() ?? "",
      };
    })
    .filter((u) => u.email && u.passwordHash.startsWith("$2"));
}

export function findUserByEmail(email: string): AppUser | undefined {
  const normalized = email.toLowerCase().trim();
  return parseAppUsers().find((u) => u.email === normalized);
}
