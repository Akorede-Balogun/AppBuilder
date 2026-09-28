import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export interface UserProfile {
  name: string;
  username: string;
  bio: string;
}

const DEFAULT_USER: UserProfile = {
  name: "MR WILLZ",
  username: "mrwillz",
  bio: "Follower of Christ ✝️ | Worship leader at Grace Community Church",
};

export function initialsOf(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "MW";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

interface UserContextValue {
  user: UserProfile;
  initials: string;
  updateUser: (patch: Partial<UserProfile>) => void;
}

const UserContext = createContext<UserContextValue>({
  user: DEFAULT_USER,
  initials: initialsOf(DEFAULT_USER.name),
  updateUser: () => {},
});

export function UserProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserProfile>(() => {
    if (typeof window === "undefined") return DEFAULT_USER;
    try {
      const stored = window.localStorage.getItem("faithstream-user");
      if (stored) return { ...DEFAULT_USER, ...JSON.parse(stored) };
    } catch {
      /* ignore malformed storage */
    }
    return DEFAULT_USER;
  });

  useEffect(() => {
    window.localStorage.setItem("faithstream-user", JSON.stringify(user));
  }, [user]);

  const updateUser = (patch: Partial<UserProfile>) => setUser((u) => ({ ...u, ...patch }));

  const value = useMemo(
    () => ({ user, initials: initialsOf(user.name), updateUser }),
    [user],
  );

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
}

export function useUser() {
  return useContext(UserContext);
}
