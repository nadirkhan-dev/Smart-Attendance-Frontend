import { handleRealtimeNotification } from "./realtimeNotifications";

type WsInboundMessage = {
	type?: string;
	title?: string;
	body?: string;
	data?: any;
	[key: string]: any;
};

function toWsBaseUrl(): string | null {
	const explicit = import.meta.env.VITE_WS_URL?.trim();
	if (explicit) return explicit.replace(/\/+$/, "");

	const apiBase = import.meta.env.VITE_API_BASE_URL?.trim();
	if (!apiBase) return null;

	try {
		const url = new URL(apiBase);
		url.protocol = url.protocol === "https:" ? "wss:" : "ws:";
		url.pathname = "";
		url.search = "";
		url.hash = "";
		return url.toString().replace(/\/+$/, "");
	} catch {
		return null;
	}
}

function buildWsUrl(jwt: string): string | null {
	const base = toWsBaseUrl();
	if (!base) return null;

	const token = encodeURIComponent(jwt);
	return `${base}/?token=${token}`;
}

export class RealtimeWebSocketClient {
	private ws: WebSocket | null = null;
	private token: string | null = null;
	private manuallyClosed = false;
	private reconnectAttempt = 0;
	private reconnectTimer: number | null = null;

	connect(jwt: string) {
		if (!jwt) return;

		if (
			this.token === jwt &&
			this.ws &&
			this.ws.readyState === WebSocket.OPEN
		) {
			return;
		}

		this.token = jwt;
		this.manuallyClosed = false;
		this.reconnectAttempt = 0;
		this.open();
	}

	disconnect() {
		this.manuallyClosed = true;
		this.token = null;

		if (this.reconnectTimer) {
			window.clearTimeout(this.reconnectTimer);
			this.reconnectTimer = null;
		}

		try {
			this.ws?.close();
		} catch {
			// ignore
		}
		this.ws = null;
	}

	private open() {
		const jwt = this.token;
		const url = jwt ? buildWsUrl(jwt) : null;
		if (!url) return;

		if (this.reconnectTimer) {
			window.clearTimeout(this.reconnectTimer);
			this.reconnectTimer = null;
		}

		try {
			this.ws?.close();
		} catch {
			// ignore
		}

		const ws = new WebSocket(url);
		this.ws = ws;

		ws.onopen = () => {
			this.reconnectAttempt = 0;
		};

		ws.onclose = () => {
			this.ws = null;
			if (this.manuallyClosed) return;
			this.scheduleReconnect();
		};

		ws.onerror = () => {
			// Let onclose handle reconnect if it closes.
		};

		ws.onmessage = (event) => {
			let message: WsInboundMessage | null = null;
			try {
				message = JSON.parse(String(event.data)) as WsInboundMessage;
			} catch {
				return;
			}

			if (!message) return;

			if (message.type === "notification" || message.type === "NOTIFICATION") {
				handleRealtimeNotification({
					title: message.title ?? message.data?.title,
					body: message.body ?? message.data?.body,
				});
				return;
			}

			// Fallback: if payload looks like a notification, still surface it.
			if (
				typeof message.title === "string" ||
				typeof message.body === "string"
			) {
				handleRealtimeNotification({
					title: message.title,
					body: message.body,
				});
			}
		};
	}

	private scheduleReconnect() {
		const baseDelay = 1000;
		const maxDelay = 15000;
		const attempt = Math.min(this.reconnectAttempt, 6);
		const delay = Math.min(maxDelay, baseDelay * Math.pow(2, attempt));
		const jitter = Math.floor(Math.random() * 250);
		this.reconnectAttempt += 1;

		this.reconnectTimer = window.setTimeout(() => {
			if (this.manuallyClosed || !this.token) return;
			this.open();
		}, delay + jitter);
	}
}

export const realtimeWebSocket = new RealtimeWebSocketClient();
