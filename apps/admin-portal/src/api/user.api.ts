import { apiClient } from "@/lib/api-client";

export async function deleteUserById(id: string) {
  await apiClient.delete(`/api/users/${id}`);
}
