// src/utils/uploadthing.ts
import { generateReactHelpers } from "@uploadthing/react";

const BACKEND_URL = "http://localhost:8000/api/uploadthing";

export const { useUploadThing } = generateReactHelpers({
	url: BACKEND_URL,
});
