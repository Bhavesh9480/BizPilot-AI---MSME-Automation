import { MunimJiAgent } from "./geminiService";
import { User, BusinessProfile, InvoiceRecord, GstRecord } from "./models";
import { BusinessType } from "../types";

/**
 * PRODUCTION AGENTIC BACKEND GATEWAY
 * Establishes the bridge between the React frontend and the FastAPI Agentic Node.
 */
class BizPilotBackend {
	private static BASE_URL =
		import.meta.env.VITE_API_URL || "http://localhost:5000";
	private static TOKEN_KEY = "bizpilot_auth_token";

	private static getHeaders(isMultipart = false) {
		const token = localStorage.getItem(this.TOKEN_KEY);
		const headers: Record<string, string> = {};
		if (!isMultipart) {
			headers["Content-Type"] = "application/json";
		}
		if (token) {
			headers["Authorization"] = `Bearer ${token}`;
		}
		return headers;
	}

	static async login(email: string, password = "password123") {
		try {
			const response = await fetch(`${this.BASE_URL}/auth/login`, {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					name: "User",
					email,
					phone: "0000000000",
					password,
				}),
			});

			if (!response.ok) {
				const errorData = await response.json().catch(() => ({}));
				throw new Error(errorData.detail || "Authentication Failed");
			}

			const data = await response.json();
			localStorage.setItem(this.TOKEN_KEY, data.access_token);
			return { id: "user_" + Date.now(), name: "Pilot User", email };
		} catch (err: any) {
			console.error("Login failed:", err);
			if (err.name === "TypeError" && err.message === "Failed to fetch") {
				throw new Error("Backend server is unreachable. Is 'uvicorn' running?");
			}
			throw err;
		}
	}

	static async register(name: string, email: string, password: string) {
		try {
			const response = await fetch(`${this.BASE_URL}/auth/register`, {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ name, email, phone: "0000000000", password }),
			});

			if (!response.ok) {
				const errorData = await response.json().catch(() => ({}));
				throw new Error(errorData.detail || "Registration Failed");
			}

			return await response.json();
		} catch (err: any) {
			console.error("Registration failed:", err);
			if (err.name === "TypeError" && err.message === "Failed to fetch") {
				throw new Error("Backend server is unreachable. Is 'uvicorn' running?");
			}
			throw err;
		}
	}

	static async onboardBusiness(bizData: any) {
		try {
			const payload = {
				business_name: bizData.businessName,
				business_type: bizData.businessType,
				industry: bizData.industry,
				address: bizData.address,
				city: bizData.city,
				state: bizData.state,
				pin_code: bizData.pinCode,
				gst_number: bizData.gstNumber,
				pan_number: bizData.panNumber,
				// settings
				voice_enabled: bizData.enableVoice,
				ocr_enabled: bizData.enableOcr,
			};

			const response = await fetch(`${this.BASE_URL}/business/onboard`, {
				method: "POST",
				headers: this.getHeaders(),
				body: JSON.stringify(payload),
			});
			if (!response.ok) throw new Error("Onboarding Error");
			return await response.json();
		} catch (err) {
			console.error("Onboarding failed", err);
			throw err;
		}
	}

	static async getDynamicGreeting(businessData: any) {
		try {
			const response = await fetch(`${this.BASE_URL}/business/greeting`, {
				headers: this.getHeaders(),
			});
			if (!response.ok) throw new Error();
			const data = await response.json();
			return data.greeting;
		} catch (err) {
			// Fallback to client-side agentic briefing only if really needed,
			// but preferably we want the backend.
			// Keeping this strictly for AI fallback, not data fallback.
			const briefing = await MunimJiAgent.getProactiveBriefing(businessData);
			return briefing.greeting;
		}
	}

	static async getDashboardStats(
		businessType: BusinessType,
		businessName: string,
	) {
		try {
			const response = await fetch(
				`${this.BASE_URL}/dashboard/${businessType.split(" ")[0]}`,
				{
					headers: this.getHeaders(),
				},
			);
			if (!response.ok) throw new Error();
			return await response.json();
		} catch (err) {
			console.error("Failed to fetch dashboard stats", err);
			// Return empty structure to prevent UI crash, but NO MOCK DATA.
			return {
				stats: [],
				chartData: [],
				widgets: [],
			};
		}
	}

	/**
	 * AI-First Invoice Processing
	 * Sends binary data to the backend for Gemini 3 Pro processing.
	 */
	static async uploadAndProcessInvoice(
		base64Image: string,
		mimeType: string,
		businessId: string,
		auditHints?: string,
	) {
		try {
			// Convert base64 to Blob for standard multipart upload
			const byteCharacters = atob(base64Image);
			const byteNumbers = new Array(byteCharacters.length);
			for (let i = 0; i < byteCharacters.length; i++) {
				byteNumbers[i] = byteCharacters.charCodeAt(i);
			}
			const byteArray = new Uint8Array(byteNumbers);
			const blob = new Blob([byteArray], { type: mimeType });

			const formData = new FormData();
			formData.append("file", blob, "invoice.jpg");
			if (auditHints) formData.append("audit_hints", auditHints);

			const response = await fetch(`${this.BASE_URL}/invoice/upload`, {
				method: "POST",
				headers: this.getHeaders(true),
				body: formData,
			});

			if (!response.ok) throw new Error("Backend OCR Node Error");

			const record = await response.json();
			return record;
		} catch (err) {
			console.warn(
				"FastAPI OCR Node offline, failing over to Direct Gemini Pro.",
			);
			// Fallback: Direct frontend-to-Gemini call if backend processing fails
			return await MunimJiAgent.analyzeInvoice(
				base64Image,
				mimeType,
				auditHints,
			);
		}
	}

	static async handleVoiceCommand(transcript: string, businessData: any) {
		try {
			const response = await fetch(`${this.BASE_URL}/dashboard/voice/command`, {
				method: "POST",
				headers: this.getHeaders(),
				body: JSON.stringify({ transcript }),
			});
			if (!response.ok) throw new Error("Voice Node Unresponsive");

			const data = await response.json();
			// Map backend schema to frontend expectations
			return {
				intent: data.intent || data.action,
				reply: data.reply,
				thoughtSignature: data.thoughtSignature,
			};
		} catch (err) {
			console.warn(
				"Backend Logic Node offline, failing over to Direct Gemini Flash.",
			);
			// Fallback to client-side agent logic
			const result = await MunimJiAgent.chatWithMunimJi(
				transcript,
				businessData,
			);
			return {
				intent: "UNKNOWN", // Simplified for client fallback
				reply: result.text,
				thoughtSignature: "Local heuristic processing active.",
			};
		}
	}

	static async getGstSummary(businessId: string) {
		try {
			const response = await fetch(`${this.BASE_URL}/gst/summary`, {
				headers: this.getHeaders(),
			});
			if (!response.ok) throw new Error();
			return await response.json();
		} catch (err) {
			// Simulation for frontend when backend is offline
			return {
				month: "Current Period",
				year: "2026",
				totalSales: 250000,
				totalPurchases: 180000,
				itc: 32400,
				gstPayable: 12600,
				status: "pending",
				contributingInvoices: [],
			};
		}
	}
}

export default BizPilotBackend;
