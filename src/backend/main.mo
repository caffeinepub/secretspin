import Map "mo:core/Map";
import Array "mo:core/Array";
import List "mo:core/List";
import Text "mo:core/Text";
import Nat "mo:core/Nat";
import Bool "mo:core/Bool";
import Char "mo:core/Char";
import Order "mo:core/Order";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";

import AccessControl "authorization/access-control";
import MixinAuthorization "authorization/MixinAuthorization";

actor {
  public type UserProfile = {
    username : Text;
    xp : Nat;
    streak : Nat;
    referralCode : Text;
    badges : [Text];
    language : Text;
    premium : Bool;
    referralCount : Nat;
    isFoundingPlayer : Bool;
  };

  public type Question = {
    text : Text;
    mode : Mode;
    questionType : QuestionType;
    language : Text;
    author : Principal;
  };

  public type Confession = {
    id : Nat;
    text : Text;
    upvotes : Nat;
    author : Principal;
  };

  public type Mode = { #normal; #party; #extreme };
  public type QuestionType = { #truth; #dare };
  public type ConfessionInput = {
    text : Text;
  };
  public type ConfessionUpdate = {
    id : Nat;
    text : Text;
    upvotes : Nat;
    author : Principal;
  };

  module UserProfile {
    public func compare(profile1 : UserProfile, profile2 : UserProfile) : Order.Order {
      Nat.compare(profile2.xp, profile1.xp);
    };
  };

  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  var userCount = 0;
  var nextConfessionId = 0;

  // Use persistent Map data structures
  let userProfiles = Map.empty<Principal, UserProfile>();
  let questions = Map.empty<Nat, Question>();
  let customDares = Map.empty<Principal, List.List<Text>>();
  let confessions = Map.empty<Nat, Confession>();
  let referralToUser = Map.empty<Text, Principal>();
  let usedUsernames = Map.empty<Text, Bool>();

  func generateReferralCode(name : Text) : Text {
    let cleanName = name.toArray().filter(func(c) { c.isAlphabetic() }).toText();
    if (cleanName.size() > 4) {
      cleanName;
    } else {
      cleanName # "aaa";
    };
  };

  func getTopUsersByXP(limit : Nat) : [UserProfile] {
    let allUsers = userProfiles.values().toArray();
    let sortedUsers = allUsers.sort();

    let actualLimit = if (limit < sortedUsers.size()) { limit } else {
      sortedUsers.size();
    };
    let result = List.empty<UserProfile>();
    for (i in Nat.range(0, actualLimit)) {
      result.add(sortedUsers[i]);
    };
    result.toArray();
  };

  // Required frontend functions
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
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

  // Application-specific functions
  public shared ({ caller }) func createOrUpdateProfile(name : Text, language : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can create profiles");
    };

    // Check if username is already taken by another user
    switch (usedUsernames.get(name)) {
      case (?true) {
        // Check if it's the current user's own username
        switch (userProfiles.get(caller)) {
          case (?existingProfile) {
            if (existingProfile.username != name) {
              Runtime.trap("Username already exists");
            };
          };
          case (null) {
            Runtime.trap("Username already exists");
          };
        };
      };
      case (_) {};
    };

    let referralCode = generateReferralCode(name);
    let isFoundingPlayer = (userCount < 1000);

    let profile : UserProfile = {
      username = name;
      xp = 0;
      streak = 0;
      referralCode;
      badges = [];
      language;
      premium = false;
      referralCount = 0;
      isFoundingPlayer;
    };

    userProfiles.add(caller, profile);
    referralToUser.add(referralCode, caller);
    usedUsernames.add(name, true);
    userCount += 1;
  };

  public query ({ caller }) func getProfile(user : Principal) : async UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view profiles");
    };
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    switch (userProfiles.get(user)) {
      case (null) { Runtime.trap("User not found") };
      case (?profile) { profile };
    };
  };

  public query ({ caller }) func generateRandomQuestion(_questionType : QuestionType, _mode : Mode, _lang : Text) : async ?Question {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access questions");
    };
    questions.values().find(func(q) { true });
  };

  public shared ({ caller }) func saveCustomDare(text : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save custom dares");
    };

    let newDares = List.empty<Text>();
    newDares.add(text);

    switch (customDares.get(caller)) {
      case (null) {
        customDares.add(caller, newDares);
      };
      case (?existing) {
        existing.add(text);
        customDares.add(caller, existing);
      };
    };
  };

  public shared ({ caller }) func removeCustomDare(dare : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can remove custom dares");
    };

    switch (customDares.get(caller)) {
      case (null) { Runtime.trap("No custom dares found") };
      case (?dares) {
        let filtered = List.empty<Text>();
        for (existingDare in dares.values()) {
          if (existingDare != dare) {
            filtered.add(existingDare);
          };
        };
        customDares.add(caller, filtered);
      };
    };
  };

  public shared ({ caller }) func submitConfession(text : Text) : async Nat {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can submit confessions");
    };

    let confession : Confession = {
      id = nextConfessionId;
      text;
      upvotes = 0;
      author = caller;
    };

    confessions.add(nextConfessionId, confession);
    nextConfessionId += 1;
    nextConfessionId - 1;
  };

  public shared ({ caller }) func upvoteConfession(confessionId : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can upvote confessions");
    };

    switch (confessions.get(confessionId)) {
      case (null) { Runtime.trap("Confession does not exist") };
      case (?confession) {
        let updatedConfession : Confession = {
          id = confession.id;
          text = confession.text;
          upvotes = confession.upvotes + 1;
          author = confession.author;
        };

        confessions.add(confessionId, updatedConfession);
      };
    };
  };

  public shared ({ caller }) func removeConfession(confessionId : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can perform this action");
    };
    switch (confessions.get(confessionId)) {
      case (null) { Runtime.trap("Confession not found") };
      case (?_) {
        confessions.remove(confessionId);
      };
    };
  };

  public shared ({ caller }) func sendReferral(referralCode : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can use referral codes");
    };

    switch (referralToUser.get(referralCode)) {
      case (null) { Runtime.trap("Invalid referral code") };
      case (?referrer) {
        if (referrer == caller) {
          Runtime.trap("Cannot use your own referral code");
        };
        switch (userProfiles.get(referrer)) {
          case (null) { Runtime.trap("Referrer not found") };
          case (?profile) {
            let newReferralCount = profile.referralCount + 1;
            let newPremium = if (newReferralCount >= 5) { true } else { profile.premium };

            let updatedProfile : UserProfile = {
              username = profile.username;
              xp = profile.xp;
              streak = profile.streak;
              referralCode = profile.referralCode;
              badges = profile.badges;
              language = profile.language;
              premium = newPremium;
              referralCount = newReferralCount;
              isFoundingPlayer = profile.isFoundingPlayer;
            };

            userProfiles.add(referrer, updatedProfile);
          };
        };
      };
    };
  };

  public query ({ caller }) func getTop10UsersByXP() : async [UserProfile] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view leaderboard");
    };
    getTopUsersByXP(10);
  };

  public query ({ caller }) func getAllQuestions() : async [Question] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view questions");
    };
    questions.values().toArray();
  };

  public query ({ caller }) func getAllConfessions() : async [Confession] {
    // Public feed - any user including guests can view
    confessions.values().toArray();
  };

  public query ({ caller }) func getReferralCode(user : Principal) : async Text {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view referral codes");
    };
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own referral code");
    };
    switch (userProfiles.get(user)) {
      case (null) { Runtime.trap("User not found") };
      case (?profile) { profile.referralCode };
    };
  };

  public query ({ caller }) func getUserLanguage(user : Principal) : async Text {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view language preferences");
    };
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own language preference");
    };
    switch (userProfiles.get(user)) {
      case (null) { Runtime.trap("User not found") };
      case (?profile) { profile.language };
    };
  };

  public shared ({ caller }) func setUserLanguage(language : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can set language preferences");
    };

    switch (userProfiles.get(caller)) {
      case (null) { Runtime.trap("User not found") };
      case (?profile) {
        let updatedProfile : UserProfile = {
          username = profile.username;
          xp = profile.xp;
          streak = profile.streak;
          referralCode = profile.referralCode;
          badges = profile.badges;
          language;
          premium = profile.premium;
          referralCount = profile.referralCount;
          isFoundingPlayer = profile.isFoundingPlayer;
        };

        userProfiles.add(caller, updatedProfile);
      };
    };
  };
};
