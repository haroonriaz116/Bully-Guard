// scenarios.js
// Each scenario presents a short situation and three choices.
// Each choice modifies empathy, courage, and awareness scores,
// and provides feedback explaining the consequence of the choice.

const SCENARIOS = [
  {
    location: "Hallway, Before First Period",
    text: "You see a classmate's books knocked out of their hands by a group of older students, who laugh and walk off. The classmate quickly gathers their things, looking embarrassed.",
    choices: [
      {
        label: "Walk over and help them pick up their books",
        effect: { empathy: 8, courage: 4, awareness: 2 },
        feedback: "Helping shows the classmate they are not alone, even if you do not confront the group directly. Small acts of support matter."
      },
      {
        label: "Keep walking, it is not your business",
        effect: { empathy: -4, courage: -2, awareness: -2 },
        feedback: "Ignoring the situation can make the victim feel invisible. Even a small gesture would have helped."
      },
      {
        label: "Tell a teacher what you saw",
        effect: { empathy: 5, courage: 6, awareness: 6 },
        feedback: "Reporting what you witnessed to a trusted adult is one of the most effective things a bystander can do."
      }
    ]
  },
  {
    location: "Group Chat, After School",
    text: "A group chat you are part of starts mocking a student's appearance, sending screenshots and laughing emojis. A few people have already replied with jokes.",
    choices: [
      {
        label: "Add your own joke so you fit in",
        effect: { empathy: -8, courage: -4, awareness: -3 },
        feedback: "Joining in, even briefly, adds to the harm and signals approval to the rest of the group."
      },
      {
        label: "Leave the chat without saying anything",
        effect: { empathy: 1, courage: 1, awareness: 1 },
        feedback: "Removing yourself stops you from participating, but the harmful conversation continues without challenge."
      },
      {
        label: "Message the group asking them to stop, and check in privately with the student being targeted",
        effect: { empathy: 9, courage: 8, awareness: 5 },
        feedback: "Speaking up directly and privately supporting the victim addresses both the group behavior and the person being hurt."
      }
    ]
  },
  {
    location: "Cafeteria, Lunch Period",
    text: "You notice the same student sitting alone every day this week. Today, two students whisper and point in their direction.",
    choices: [
      {
        label: "Sit with them and start a conversation",
        effect: { empathy: 9, courage: 5, awareness: 4 },
        feedback: "Including someone who is being excluded can change their entire day, and discourages further targeting."
      },
      {
        label: "Assume it is none of your concern",
        effect: { empathy: -5, courage: -2, awareness: -3 },
        feedback: "Social exclusion is a common and often overlooked form of bullying. Noticing it is the first step to addressing it."
      },
      {
        label: "Mention it quietly to a school counselor later",
        effect: { empathy: 4, courage: 5, awareness: 7 },
        feedback: "Counselors can monitor patterns over time, especially for quieter forms of bullying like isolation."
      }
    ]
  },
  {
    location: "Locker Room, After Gym Class",
    text: "A student is repeatedly being given an unkind nickname by teammates, who insist it is 'just a joke.' The student forces a laugh but looks uncomfortable.",
    choices: [
      {
        label: "Laugh along since everyone else is",
        effect: { empathy: -6, courage: -3, awareness: -4 },
        feedback: "A forced laugh from the target is often a sign of discomfort, not agreement. Going along with it normalizes the harm."
      },
      {
        label: "Privately ask the student afterward if they are okay with the nickname",
        effect: { empathy: 8, courage: 6, awareness: 6 },
        feedback: "Checking in privately respects the student's comfort while showing you noticed and care about their experience."
      },
      {
        label: "Tell the teammates directly that the nickname is not okay",
        effect: { empathy: 6, courage: 9, awareness: 5 },
        feedback: "Addressing harmful behavior directly, calmly and respectfully, can shift group norms over time."
      }
    ]
  },
  {
    location: "Online Forum, Evening",
    text: "A classmate posts something vulnerable about a personal struggle. Comments quickly turn mocking, and the post is being shared outside the original group.",
    choices: [
      {
        label: "Report the harmful comments on the platform",
        effect: { empathy: 6, courage: 5, awareness: 8 },
        feedback: "Platform reporting tools exist specifically for this kind of harm and can lead to comments being removed."
      },
      {
        label: "Share the post further since it is already public",
        effect: { empathy: -9, courage: -5, awareness: -6 },
        feedback: "Resharing harmful content multiplies the damage, even if you did not create the original comments."
      },
      {
        label: "Send the classmate a supportive private message",
        effect: { empathy: 9, courage: 6, awareness: 5 },
        feedback: "A private message of support can matter enormously to someone facing public mockery online."
      }
    ]
  },
  {
    location: "Classroom, Group Project Time",
    text: "During group work, one student is consistently interrupted and dismissed by teammates whenever they suggest an idea.",
    choices: [
      {
        label: "Point out that their idea deserves to be heard",
        effect: { empathy: 7, courage: 6, awareness: 6 },
        feedback: "Backing up a quieter group member in the moment can immediately shift how the group treats them."
      },
      {
        label: "Stay quiet to avoid conflict with the group",
        effect: { empathy: -3, courage: -4, awareness: -2 },
        feedback: "Avoiding conflict can feel safer, but it leaves the pattern of dismissal unchallenged."
      },
      {
        label: "Suggest the group rotate who shares ideas first",
        effect: { empathy: 6, courage: 5, awareness: 7 },
        feedback: "Structural fixes, like rotating turns, can reduce the chance for one student to be repeatedly overlooked."
      }
    ]
  }
];
