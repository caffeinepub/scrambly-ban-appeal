import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Appeal {
    text: string;
    timestamp: Time;
}
export type Time = bigint;
export interface backendInterface {
    getAll(): Promise<Array<Appeal>>;
    submitAppeal(text: string): Promise<void>;
}
