import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Vehicle {
    id: bigint;
    vehicleType: string;
    name: string;
    registrationNumber: string;
    isActive: boolean;
}
export enum EntryType {
    expense = "expense",
    income = "income"
}
export interface backendInterface {
    addEntry(vehicleId: bigint, date: string, entryType: EntryType, category: string, amount: number, notes: string | null): Promise<void>;
    addVehicle(name: string, vehicleType: string, registrationNumber: string): Promise<bigint>;
    deleteVehicle(id: bigint): Promise<void>;
    getAllVehicles(): Promise<Array<Vehicle>>;
    getFleetDailyProfit(date: string): Promise<number>;
    getFleetMonthlyProfit(yearMonth: string): Promise<number>;
    getVehicle(id: bigint): Promise<Vehicle>;
    getVehicleDailyProfit(vehicleId: bigint, date: string): Promise<number>;
    getVehicleMonthlyProfit(vehicleId: bigint, yearMonth: string): Promise<number>;
    updateVehicle(id: bigint, name: string, vehicleType: string, registrationNumber: string, isActive: boolean): Promise<void>;
}
