import Map "mo:core/Map";
import Principal "mo:core/Principal";
import Iter "mo:core/Iter";
import Runtime "mo:core/Runtime";


import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";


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
  };

  let userProfiles = Map.empty<Principal, UserProfile>();
  let requests = Map.empty<Nat, AppointmentRequest>();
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
    // No authorization check - any user including guests can submit appointment requests
    let id = nextRequestId;
    nextRequestId += 1;
    requests.add(id, request);
  };

  public query ({ caller }) func getAppointmentRequests() : async [AppointmentWithId] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can view appointment requests");
    };

    requests.toArray().map<(Nat, AppointmentRequest), AppointmentWithId>(
      func((id, request)) { { appointment = request; id } }
    );
  };
};

