import { defineStore } from "pinia";
import { type AuthUser } from "../types";
import { http } from "../services/http";

export const useAuthStore = defineStore("auth", {
    state: () => ({
        user: null as AuthUser | null,
        initialized: false,
    }),
    actions: {
        async fetchMe(): Promise<AuthUser>{
            try {
                const { data } = await http.get<AuthUser>("/api/auth/me");
                this.user = data;
                return data;
            } finally {
                this.initialized = true;
            }
        },
        async login(credentials: { email: string; password: string }): Promise<AuthUser> {
            const { data } = await http.post<AuthUser>("/api/auth/login", credentials);
            this.user = data;
            this.initialized = true;
            return data;
        },
        clearSession(){
            this.user = null;
            this.initialized = true;
        },
        async logout(): Promise<void> {
            try {
                await http.post("/api/auth/logout")   
            } finally {
                this.clearSession()
            }
        }
    }
})