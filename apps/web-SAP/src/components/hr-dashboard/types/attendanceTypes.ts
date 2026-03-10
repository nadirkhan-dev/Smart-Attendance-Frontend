// =============== RAW API MODELS =================

export interface AttendanceRecordRaw {
	id: string;
	userId: string;
	checkInTime: string | null;
	checkOutTime: string | null;
	checkInLocation: string | null;
	checkOutLocation: string | null;
	missingCheckout: boolean;
	workFromHome: boolean;
	status: "LATE" | "PRESENT" | "ABSENT";
	user: {
		id: string;
		name: string;
		email: string;
		department: string | null;
	};
}

export interface UserRaw {
	id: string;
	name: string;
	department: string | null;
}

export interface MissingCheckoutRaw {
	userId: string;
}

// =============== UI MODEL =================

export interface AttendanceRecord {
	id: string;
	name: string;
	department: string | null;
	location: string;
	status: "Present" | "Late" | "Absent" | "Missing Checkout" | "Remote";
	checkInTime: string | null;
	checkOutTime: string | null;
	checkIn: string;
	checkOut: string;
	duration: string;
}
