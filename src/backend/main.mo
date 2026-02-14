import Map "mo:core/Map";
import Iter "mo:core/Iter";
import Runtime "mo:core/Runtime";
import Nat "mo:core/Nat";
import Principal "mo:core/Principal";


import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

// Apply migration on upgrade, but keep old actor state

actor {
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  public type UserProfile = {
    name : Text;
  };

  type AppointmentRequest = {
    userName : Text;
    appointmentDate : Text;
    reason : Text;
    contact : Text;
  };

  type AppointmentWithId = {
    id : Nat;
    appointment : AppointmentRequest;
    submittedBy : Principal;
  };

  let userProfiles = Map.empty<Principal, UserProfile>();
  let requests = Map.empty<Nat, (AppointmentRequest, Principal)>();
  var nextRequestId : Nat = 0;

  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  public shared ({ caller }) func submitAppointmentRequest(request : AppointmentRequest) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can submit appointment requests");
    };
    let id = nextRequestId;
    nextRequestId += 1;
    requests.add(id, (request, caller));
  };

  public query ({ caller }) func getAppointmentRequests() : async [AppointmentWithId] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can view appointment requests");
    };

    requests.entries().map<(Nat, (AppointmentRequest, Principal)), AppointmentWithId>(
        func((id, (request, submitter))) { { appointment = request; id; submittedBy = submitter } }
      ).toArray();
  };

  public query ({ caller }) func getMyAppointmentRequests() : async [AppointmentWithId] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view their appointment requests");
    };

    requests.entries().filter<(Nat, (AppointmentRequest, Principal))>(
          func((_, (_, submitter))) { submitter == caller }
        ).map<(Nat, (AppointmentRequest, Principal)), AppointmentWithId>(
        func((id, (request, submitter))) { { appointment = request; id; submittedBy = submitter } }
      ).toArray();
  };

  public query ({ caller }) func isAdmin() : async Bool {
    AccessControl.isAdmin(accessControlState, caller);
  };

  public shared ({ caller }) func initialize(adminToken : Text, userProvidedToken : Text) : async () {
    AccessControl.initialize(accessControlState, caller, adminToken, userProvidedToken);
  };
};
