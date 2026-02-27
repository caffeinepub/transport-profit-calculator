import Int "mo:core/Int";
import Time "mo:core/Time";
import Text "mo:core/Text";
import List "mo:core/List";
import Order "mo:core/Order";
import Nat32 "mo:core/Nat32";
import Map "mo:core/Map";
import Float "mo:core/Float";
import Runtime "mo:core/Runtime";
import Iter "mo:core/Iter";
import Array "mo:core/Array";
import Nat64 "mo:core/Nat64";

actor {
  // Types
  type Vehicle = {
    id : Nat;
    name : Text;
    vehicleType : Text;
    registrationNumber : Text;
    isActive : Bool;
  };

  type VehicleEntry = {
    vehicleId : Nat;
    date : Text;
    entryType : EntryType;
    category : Text;
    amount : Float;
    notes : ?Text;
  };

  type EntryType = { #income; #expense };

  module EntryType {
    public func compare(type1 : EntryType, type2 : EntryType) : Order.Order {
      switch (type1, type2) {
        case (#income, #expense) { #less };
        case (#expense, #income) { #greater };
        case (_, _) { #equal };
      };
    };
  };

  // Persistent state
  let vehiclesMap = Map.empty<Nat, Vehicle>();
  var nextVehicleId = 0;
  var entriesList = List.empty<VehicleEntry>();

  // Vehicle CRUD operations
  public shared ({ caller }) func addVehicle(name : Text, vehicleType : Text, registrationNumber : Text) : async Nat {
    let vehicleId = nextVehicleId;
    let newVehicle : Vehicle = {
      id = vehicleId;
      name;
      vehicleType;
      registrationNumber;
      isActive = true;
    };
    vehiclesMap.add(vehicleId, newVehicle);
    nextVehicleId += 1;
    vehicleId;
  };

  public query ({ caller }) func getVehicle(id : Nat) : async Vehicle {
    switch (vehiclesMap.get(id)) {
      case (null) { Runtime.trap("Vehicle not found") };
      case (?vehicle) { vehicle };
    };
  };

  public shared ({ caller }) func updateVehicle(id : Nat, name : Text, vehicleType : Text, registrationNumber : Text, isActive : Bool) : async () {
    switch (vehiclesMap.get(id)) {
      case (null) { Runtime.trap("Vehicle not found") };
      case (?_) {
        let updatedVehicle : Vehicle = {
          id;
          name;
          vehicleType;
          registrationNumber;
          isActive;
        };
        vehiclesMap.add(id, updatedVehicle);
      };
    };
  };

  public shared ({ caller }) func deleteVehicle(id : Nat) : async () {
    if (not vehiclesMap.containsKey(id)) {
      Runtime.trap("Vehicle not found");
    };
    vehiclesMap.remove(id);
  };

  // Entry operations
  public shared ({ caller }) func addEntry(vehicleId : Nat, date : Text, entryType : EntryType, category : Text, amount : Float, notes : ?Text) : async () {
    switch (vehiclesMap.get(vehicleId)) {
      case (null) { Runtime.trap("Vehicle not found") };
      case (?_) {
        let newEntry : VehicleEntry = {
          vehicleId;
          date;
          entryType;
          category;
          amount;
          notes;
        };
        entriesList.add(newEntry);
      };
    };
  };

  // EntryType.sum Amounts
  func sumAmounts(entries : [VehicleEntry], targetType : EntryType) : Float {
    var total : Float = 0.0;
    for (entry in entries.values()) {
      if (entry.entryType == targetType) {
        total += entry.amount;
      };
    };
    total;
  };

  // Profit calculations
  public query ({ caller }) func getVehicleDailyProfit(vehicleId : Nat, date : Text) : async Float {
    let filteredEntries = entriesList.toArray().filter(
      func(entry) {
        entry.vehicleId == vehicleId and entry.date == date
      }
    );
    calculateProfit(filteredEntries);
  };

  public query ({ caller }) func getVehicleMonthlyProfit(vehicleId : Nat, yearMonth : Text) : async Float {
    let filteredEntries = entriesList.toArray().filter(
      func(entry) {
        entry.vehicleId == vehicleId and entry.date.startsWith(#text yearMonth)
      }
    );
    calculateProfit(filteredEntries);
  };

  public query ({ caller }) func getFleetDailyProfit(date : Text) : async Float {
    let filteredEntries = entriesList.toArray().filter(
      func(entry) {
        entry.date == date;
      }
    );
    calculateProfit(filteredEntries);
  };

  public query ({ caller }) func getFleetMonthlyProfit(yearMonth : Text) : async Float {
    let filteredEntries = entriesList.toArray().filter(
      func(entry) {
        entry.date.startsWith(#text yearMonth);
      }
    );
    calculateProfit(filteredEntries);
  };

  func calculateProfit(entries : [VehicleEntry]) : Float {
    let totalIncome = sumAmounts(entries, #income);
    let totalExpenses = sumAmounts(entries, #expense);
    totalIncome - totalExpenses;
  };

  // Helper to sum amounts by entry type
  public query ({ caller }) func getAllVehicles() : async [Vehicle] {
    vehiclesMap.values().toArray();
  };
};
