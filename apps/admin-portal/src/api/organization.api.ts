import { apiClient } from "@/lib/api-client";

export interface CreateOrganizationPayload {
  organization: {
    name: string;
    domain: string;
    contactEmail?: string;
    contactPhone?: string;
    companyAddress?: string;
  };
  hrUsers: Array<{
    name: string;
    email: string;
  }>;
}

export interface CreateOrganizationResponse {
  id?: string;
  message?: string;
}

export async function createOrganization(payload: CreateOrganizationPayload) {
  const { data } = await apiClient.post<CreateOrganizationResponse>(
    "/api/organizations",
    payload,
  );
  return data;
}

export interface OrganizationDTO {
  id: string;
  name: string;
  domain: string;
  status?: string;
  createdAt?: string;
  updatedAt?: string;
  contactEmail?: string;
  contactPhone?: string;
  companyAddress?: string;
  hrUsers?: Array<{
    id?: string;
    name?: string;
    email?: string;
    role?: string;
    status?: string;
  }>;
  employeeCount?: number;
  hrCount?: number;
}

export interface UpdateOrganizationPayload {
  name?: string;
  domain?: string;
  contactEmail?: string;
  contactPhone?: string;
  companyAddress?: string;
  status?: string;
}

function normalizeOrganization(raw: any): OrganizationDTO {
  const users = Array.isArray(raw?.hrUsers)
    ? raw.hrUsers
    : Array.isArray(raw?.users)
      ? raw.users
      : [];

  return {
    id: String(raw?.id ?? raw?._id ?? ""),
    name: raw?.name ?? "",
    domain: raw?.domain ?? "",
    status:
      raw?.status ??
      (typeof raw?.active === "boolean"
        ? raw.active
          ? "Active"
          : "Inactive"
        : "Active"),
    createdAt: raw?.createdAt ?? raw?.created_at,
    updatedAt: raw?.updatedAt ?? raw?.updated_at,
    contactEmail: raw?.contactEmail ?? raw?.contact_email,
    contactPhone: raw?.contactPhone ?? raw?.contact_phone,
    companyAddress: raw?.companyAddress ?? raw?.company_address,
    hrUsers: users.map((user: any) => ({
      id: user?.id ? String(user.id) : undefined,
      name: user?.name ?? "",
      email: user?.email ?? "",
      role: user?.role ?? "",
      status: user?.status ?? "",
    })),
    employeeCount:
      typeof raw?.employeeCount === "number"
        ? raw.employeeCount
        : typeof raw?.empCount === "number"
          ? raw.empCount
          : typeof raw?._count?.users === "number"
            ? raw._count.users
            : 0,
    hrCount:
      typeof raw?.hrCount === "number"
        ? raw.hrCount
        : typeof raw?._count?.users === "number"
          ? raw._count.users
          : users.length
            ? users.length
            : 0,
  };
}

function extractListPayload(data: any): any[] {
  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.items)) return data.items;
  if (Array.isArray(data?.organizations)) return data.organizations;
  if (Array.isArray(data?.data)) return data.data;
  return [];
}

function extractSinglePayload(data: any): any {
  return data?.organization ?? data?.data ?? data;
}

export async function getOrganizations() {
  const { data } = await apiClient.get("/api/organizations");
  return extractListPayload(data).map(normalizeOrganization);
}

export async function getOrganizationById(id: string) {
  const { data } = await apiClient.get(`/api/organizations/${id}`);
  return normalizeOrganization(extractSinglePayload(data));
}

export async function updateOrganization(
  id: string,
  payload: UpdateOrganizationPayload,
) {
  const { data } = await apiClient.patch(`/api/organizations/${id}`, payload);
  return normalizeOrganization(extractSinglePayload(data));
}

export async function deleteOrganization(id: string) {
  await apiClient.delete(`/api/organizations/${id}`);
}
