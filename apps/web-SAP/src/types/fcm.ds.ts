export type FCMDataPayload = {
	title?: string;
	body?: string;
	icon?: string;
	[key: string]: string | undefined; // allow extra keys
};

export type FCMPayload = {
	data?: FCMDataPayload;
	notification?: {
		title?: string;
		body?: string;
		image?: string;
	};
	[key: string]: any;
};
