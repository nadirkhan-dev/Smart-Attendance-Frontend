export interface MonthlyStats {
	attendanceRate: number;
	daysPresent: number;
	totalHours: number;
	onTimePercentage: number;
	workingDays: number;
}

export interface UserShift {
	id: string;
	name: string;
	type?: string | null;
	startTime: string;
	endTime: string;
	breakDurationMinutes?: number | null;
	lateThresholdMinutes?: number | null;
	daysOfWeek?: string[] | null;
	locationType?: string | null;
	locationName?: string | null;
	breakPolicy?: string | null;
	locationRequirements?: string | null;
}

export interface Organization {
	id: string;
	name: string;
	domain?: string | null;
}

export interface ProfileUser {
	id: string;
	name: string;
	email: string;
	role: string;
	department: string;
	contact: string;
	status: string;
	organizationId?: string;
	emailVerified?: boolean;
	shift?: UserShift | null;
	organization?: Organization | null;
	createdAt: string;
	updatedAt: string;
	avatar?: string | null;
	monthlyStats: MonthlyStats;
}

export interface ProfileResponse {
	success: boolean;
	message: string;
	data: ProfileUser;
}

export interface ChangePasswordRequest {
	currentPassword: string;
	newPassword: string;
}

export interface ChangePasswordResponse {
	success: boolean;
	message: string;
}
export interface UpdateProfileRequest {
	name: string;
	contact: string;
	avatar?: string;
}

export interface UpdateProfileResponse {
	success: boolean;
	message: string;
	data: ProfileUser;
}
