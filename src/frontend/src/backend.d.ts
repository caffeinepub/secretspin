import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Question {
    mode: Mode;
    text: string;
    author: Principal;
    questionType: QuestionType;
    language: string;
}
export interface UserProfile {
    xp: bigint;
    streak: bigint;
    referralCode: string;
    username: string;
    premium: boolean;
    badges: Array<string>;
    referralCount: bigint;
    language: string;
    isFoundingPlayer: boolean;
}
export interface Confession {
    id: bigint;
    upvotes: bigint;
    text: string;
    author: Principal;
}
export enum Mode {
    normal = "normal",
    extreme = "extreme",
    party = "party"
}
export enum QuestionType {
    truth = "truth",
    dare = "dare"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    createOrUpdateProfile(name: string, language: string): Promise<void>;
    generateRandomQuestion(_questionType: QuestionType, _mode: Mode, _lang: string): Promise<Question | null>;
    getAllConfessions(): Promise<Array<Confession>>;
    getAllQuestions(): Promise<Array<Question>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getProfile(user: Principal): Promise<UserProfile>;
    getReferralCode(user: Principal): Promise<string>;
    getTop10UsersByXP(): Promise<Array<UserProfile>>;
    getUserLanguage(user: Principal): Promise<string>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    removeConfession(confessionId: bigint): Promise<void>;
    removeCustomDare(dare: string): Promise<void>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    saveCustomDare(text: string): Promise<void>;
    sendReferral(referralCode: string): Promise<void>;
    setUserLanguage(language: string): Promise<void>;
    submitConfession(text: string): Promise<bigint>;
    upvoteConfession(confessionId: bigint): Promise<void>;
}
