export type HrShiftType = "Morning" | "Evening" | "Night" | "Flexible";
export type HrShiftStatus = "Active" | "Inactive";

export interface HrShift {
	id: string | number;
	name: string;
	type: HrShiftType;
	isDefault: boolean;
	active: boolean;
	branch: string;
	timeStart: string;
	timeEnd: string;
	duration: string;
	employees: number;
	status: HrShiftStatus;
	breakDurationMinutes?: number;
	lateThresholdMinutes?: number;
}

export interface CreateHrShiftInput {
	name: string;
	startTime: string;
	endTime: string;
	breakDurationMinutes: number;
	lateThresholdMinutes: number;
}

export type UpdateHrShiftInput = Partial<
	CreateHrShiftInput & {
		type: HrShiftType | string | null;
		active: boolean;
		isDefault: boolean;
		locationName: string | null;
	}
>;

export interface HrShiftStats {
	totalShifts: number;
	activeShifts: number;
	totalEmployees: number;
}
