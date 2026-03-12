import { AdminLayout } from "@/components/layout/AdminLayout";
import { PageHeader } from "@/components/shared/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { Building2, User, Plus, Trash2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useFieldArray, useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { createOrganization } from "@/api/organization.api";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { isAxiosError } from "axios";
import { useQueryClient } from "@tanstack/react-query";

const hrUserSchema = z.object({
  firstName: z.string().trim().min(1, "First name is required"),
  lastName: z.string().trim().min(1, "Last name is required"),
  email: z.string().trim().email("Valid HR email is required"),
  phone: z.string().optional(),
  designation: z.string().trim().min(1, "Designation is required"),
});

const createOrganizationSchema = z.object({
  organizationName: z.string().trim().min(1, "Organization name is required"),
  domain: z.string().trim().min(1, "Domain is required"),
  contactEmail: z
    .string()
    .trim()
    .optional()
    .refine((value) => !value || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value), {
      message: "Enter a valid email address",
    }),
  contactPhone: z.string().optional(),
  companyAddress: z.string().optional(),
  hrUsers: z
    .array(hrUserSchema)
    .min(1, "At least one HR administrator is required"),
});

type CreateOrganizationFormValues = z.infer<typeof createOrganizationSchema>;

type BackendValidationError = {
  message?: string;
  errors?: Record<string, string | string[]>;
};

export default function CreateOrganizationPage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [invitedEmails, setInvitedEmails] = useState<string[]>([]);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
    setError,
    reset,
  } = useForm<CreateOrganizationFormValues>({
    resolver: zodResolver(createOrganizationSchema),
    defaultValues: {
      organizationName: "",
      domain: "",
      contactEmail: "",
      contactPhone: "",
      companyAddress: "",
      hrUsers: [
        { firstName: "", lastName: "", email: "", phone: "", designation: "" },
      ],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "hrUsers",
  });

  const mapBackendFieldToFormField = (field: string) => {
    const normalized = field.replace(/\[(\d+)\]/g, ".$1");
    const fieldMap: Record<
      string,
      keyof CreateOrganizationFormValues | string
    > = {
      "organization.name": "organizationName",
      "organization.domain": "domain",
      "organization.contactEmail": "contactEmail",
      "organization.contactPhone": "contactPhone",
      "organization.companyAddress": "companyAddress",
    };
    return fieldMap[normalized] ?? normalized;
  };

  const applyBackendErrors = (error: unknown) => {
    let fallbackMessage = "Failed to create organization. Please try again.";

    if (isAxiosError<BackendValidationError>(error)) {
      const responseData = error.response?.data;
      if (responseData?.message) {
        fallbackMessage = responseData.message;
      }

      if (responseData?.errors) {
        Object.entries(responseData.errors).forEach(([field, value]) => {
          const message = Array.isArray(value) ? value[0] : value;
          if (!message) return;
          const formField = mapBackendFieldToFormField(field);
          setError(formField as never, { type: "server", message });
        });
      }

      const lowered = fallbackMessage.toLowerCase();
      if (lowered.includes("domain") && lowered.includes("exist")) {
        setError("domain", {
          type: "server",
          message: "Domain already exists",
        });
      }
      if (lowered.includes("invalid email domain")) {
        setError("contactEmail", {
          type: "server",
          message: "Invalid email domain",
        });
      }
      if (lowered.includes("hr email") && lowered.includes("exist")) {
        setError("hrUsers.0.email", {
          type: "server",
          message: "HR email already exists",
        });
      }
    }

    setSubmitError(fallbackMessage);
    toast.error(fallbackMessage);
  };

  const onSubmit = async (values: CreateOrganizationFormValues) => {
    setSubmitError(null);

    const payload = {
      organization: {
        name: values.organizationName.trim(),
        domain: values.domain.trim(),
        contactEmail: values.contactEmail?.trim() || undefined,
        contactPhone: values.contactPhone?.trim() || undefined,
        companyAddress: values.companyAddress?.trim() || undefined,
      },
      hrUsers: values.hrUsers.map((hr) => ({
        name: `${hr.firstName} ${hr.lastName}`.trim(),
        email: hr.email.trim(),
      })),
    };

    try {
      await createOrganization(payload);
      setInvitedEmails(values.hrUsers.map((hr) => hr.email.trim()));
      toast.success("Organization created successfully. HR invite email sent.");
      await queryClient.invalidateQueries({ queryKey: ["organizations"] });
      reset();
      navigate("/organizations");
    } catch (error) {
      applyBackendErrors(error);
    }
  };

  return (
    <AdminLayout>
      <PageHeader
        title="Create Organization"
        description="Add a new organization along with HR administrator(s)"
      />

      <div className="space-y-6 max-w-3xl">
        {/* Company Details */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Building2 className="h-4 w-4" /> Company Details
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Organization Name *</Label>
                <Input
                  placeholder="Enter organization name"
                  {...register("organizationName")}
                />
                {errors.organizationName && (
                  <p className="text-sm text-destructive">
                    {errors.organizationName.message}
                  </p>
                )}
              </div>
              <div className="space-y-2">
                <Label>Domain *</Label>
                <Input placeholder="e.g. company.com" {...register("domain")} />
                {errors.domain && (
                  <p className="text-sm text-destructive">
                    {errors.domain.message}
                  </p>
                )}
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Contact Email</Label>
                <Input
                  type="email"
                  placeholder="admin@company.com"
                  {...register("contactEmail")}
                />
                {errors.contactEmail && (
                  <p className="text-sm text-destructive">
                    {errors.contactEmail.message}
                  </p>
                )}
              </div>
              <div className="space-y-2">
                <Label>Contact Phone</Label>
                <Input
                  type="tel"
                  placeholder="+1 (555) 000-0000"
                  {...register("contactPhone")}
                />
                {errors.contactPhone && (
                  <p className="text-sm text-destructive">
                    {errors.contactPhone.message}
                  </p>
                )}
              </div>
            </div>
            <div className="space-y-2">
              <Label>Company Address</Label>
              <Textarea
                placeholder="Enter full company address"
                className="resize-none"
                rows={2}
                {...register("companyAddress")}
              />
              {errors.companyAddress && (
                <p className="text-sm text-destructive">
                  {errors.companyAddress.message}
                </p>
              )}
            </div>
          </CardContent>
        </Card>

        {/* HR Users */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-base flex items-center gap-2">
                <User className="h-4 w-4" /> HR Administrator(s)
              </CardTitle>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() =>
                  append({
                    firstName: "",
                    lastName: "",
                    email: "",
                    phone: "",
                    designation: "",
                  })
                }
              >
                <Plus className="h-4 w-4 mr-1" /> Add HR
              </Button>
            </div>
            <p className="text-sm text-muted-foreground">
              At least one HR administrator is required. They will receive login
              credentials via email.
            </p>
            {errors.hrUsers?.message && (
              <p className="text-sm text-destructive">
                {errors.hrUsers.message}
              </p>
            )}
          </CardHeader>
          <CardContent className="space-y-6">
            {fields.map((field, index) => (
              <div
                key={field.id}
                className={cn(
                  "rounded-md",
                  errors.hrUsers?.[index]
                    ? "border border-destructive/50 p-3"
                    : "",
                )}
              >
                {index > 0 && <Separator className="mb-6" />}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-muted-foreground">
                      HR User #{index + 1}
                    </span>
                    {fields.length > 1 && (
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-destructive"
                        onClick={() => remove(index)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>First Name *</Label>
                      <Input
                        placeholder="First name"
                        {...register(`hrUsers.${index}.firstName`)}
                      />
                      {errors.hrUsers?.[index]?.firstName && (
                        <p className="text-sm text-destructive">
                          {errors.hrUsers[index]?.firstName?.message}
                        </p>
                      )}
                    </div>
                    <div className="space-y-2">
                      <Label>Last Name *</Label>
                      <Input
                        placeholder="Last name"
                        {...register(`hrUsers.${index}.lastName`)}
                      />
                      {errors.hrUsers?.[index]?.lastName && (
                        <p className="text-sm text-destructive">
                          {errors.hrUsers[index]?.lastName?.message}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Email *</Label>
                      <Input
                        type="email"
                        placeholder="hr@company.com"
                        {...register(`hrUsers.${index}.email`)}
                      />
                      {errors.hrUsers?.[index]?.email && (
                        <p className="text-sm text-destructive">
                          {errors.hrUsers[index]?.email?.message}
                        </p>
                      )}
                    </div>
                    <div className="space-y-2">
                      <Label>Phone</Label>
                      <Input
                        type="tel"
                        placeholder="+1 (555) 000-0000"
                        {...register(`hrUsers.${index}.phone`)}
                      />
                      {errors.hrUsers?.[index]?.phone && (
                        <p className="text-sm text-destructive">
                          {errors.hrUsers[index]?.phone?.message}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Designation *</Label>
                    <Input
                      placeholder="e.g. HR Manager, People Operations Lead"
                      {...register(`hrUsers.${index}.designation`)}
                    />
                    {errors.hrUsers?.[index]?.designation && (
                      <p className="text-sm text-destructive">
                        {errors.hrUsers[index]?.designation?.message}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {submitError && (
          <Card className="border-destructive/40">
            <CardContent className="py-4">
              <p className="text-sm text-destructive">{submitError}</p>
            </CardContent>
          </Card>
        )}

        {invitedEmails.length > 0 && (
          <Card className="border-success/40">
            <CardHeader>
              <CardTitle className="text-base">Invites Sent</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {invitedEmails.map((email) => (
                <p key={email} className="text-sm text-muted-foreground">
                  {email}
                </p>
              ))}
            </CardContent>
          </Card>
        )}

        {/* Actions */}
        <div className="flex gap-3">
          <Button onClick={handleSubmit(onSubmit)} disabled={isSubmitting}>
            {isSubmitting ? "Creating Organization..." : "Create Organization"}
          </Button>
          <Button variant="outline" onClick={() => navigate("/organizations")}>
            Cancel
          </Button>
        </div>
      </div>
    </AdminLayout>
  );
}
