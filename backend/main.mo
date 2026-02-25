import Time "mo:core/Time";
import List "mo:core/List";
import Iter "mo:core/Iter";
import Runtime "mo:core/Runtime";

actor {
  type Appeal = {
    text : Text;
    timestamp : Time.Time;
  };

  let appeals = List.empty<Appeal>();

  public shared ({ caller }) func submitAppeal(text : Text) : async () {
    if (text.size() < 5) {
      Runtime.trap("Ban appeal text must be at least 5 characters long. Doxx appeals are not permitted.");
    };

    appeals.add({
      text;
      timestamp = Time.now();
    });
  };

  public query ({ caller }) func getAll() : async [Appeal] {
    appeals.values().toArray();
  };
};
