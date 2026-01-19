import { api } from "../../api/axios";
import type { ProfileResponse, ProfileUser } from "./profile.types";

export const fetchProfileApi = async (): Promise<ProfileUser> => {
  const res = await api.get<ProfileResponse>("/api/users/me");
  return res.data.data;
};
