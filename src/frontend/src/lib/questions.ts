import { Mode, QuestionType } from "../backend.d";

interface LocalQuestion {
  text: string;
  hi: string;
  type: QuestionType;
  mode: Mode;
}

export const localQuestions: LocalQuestion[] = [
  // === NORMAL TRUTHS ===
  {
    text: "What's your most embarrassing moment?",
    hi: "आपका सबसे शर्मनाक पल कौन सा था?",
    type: QuestionType.truth,
    mode: Mode.normal,
  },
  {
    text: "Have you ever lied to get out of plans?",
    hi: "क्या आपने कभी प्लान से बचने के लिए झूठ बोला?",
    type: QuestionType.truth,
    mode: Mode.normal,
  },
  {
    text: "What's the weirdest thing you've searched on Google?",
    hi: "आपने Google पर सबसे अजीब क्या सर्च किया?",
    type: QuestionType.truth,
    mode: Mode.normal,
  },
  {
    text: "Do you have a secret talent no one knows about?",
    hi: "क्या आपके पास कोई छुपी हुई प्रतिभा है जो कोई नहीं जानता?",
    type: QuestionType.truth,
    mode: Mode.normal,
  },
  {
    text: "What's the biggest lie you've told your parents?",
    hi: "आपने अपने माता-पिता से सबसे बड़ा झूठ क्या बोला?",
    type: QuestionType.truth,
    mode: Mode.normal,
  },
  {
    text: "Who in this room do you text the most?",
    hi: "इस कमरे में आप किसको सबसे ज़्यादा मैसेज करते हैं?",
    type: QuestionType.truth,
    mode: Mode.normal,
  },
  {
    text: "Have you ever cheated on a test?",
    hi: "क्या आपने कभी परीक्षा में नकल की?",
    type: QuestionType.truth,
    mode: Mode.normal,
  },
  {
    text: "What's your biggest fear?",
    hi: "आपका सबसे बड़ा डर क्या है?",
    type: QuestionType.truth,
    mode: Mode.normal,
  },
  {
    text: "What's one habit you're ashamed of?",
    hi: "आपकी एक ऐसी आदत कौन सी है जिससे आप शर्मिंदा हैं?",
    type: QuestionType.truth,
    mode: Mode.normal,
  },
  {
    text: "Have you ever ghosted someone? Why?",
    hi: "क्या आपने कभी किसी को ghost किया? क्यों?",
    type: QuestionType.truth,
    mode: Mode.normal,
  },
  {
    text: "What's the most childish thing you still do?",
    hi: "सबसे बचकाना काम कौन सा है जो आप अभी भी करते हैं?",
    type: QuestionType.truth,
    mode: Mode.normal,
  },

  // === NORMAL DARES ===
  {
    text: "Do your best celebrity impression.",
    hi: "किसी मशहूर हस्ती की नकल करो।",
    type: QuestionType.dare,
    mode: Mode.normal,
  },
  {
    text: "Speak in an accent for the next 3 minutes.",
    hi: "अगले 3 मिनट किसी और की बोली में बात करो।",
    type: QuestionType.dare,
    mode: Mode.normal,
  },
  {
    text: "Let someone draw on your face with a marker.",
    hi: "किसी को आपके चेहरे पर मार्कर से कुछ बनाने दो।",
    type: QuestionType.dare,
    mode: Mode.normal,
  },
  {
    text: "Do 20 jumping jacks right now.",
    hi: "अभी 20 जंपिंग जैक करो।",
    type: QuestionType.dare,
    mode: Mode.normal,
  },
  {
    text: "Sing the chorus of your favorite song.",
    hi: "अपने पसंदीदा गाने का कोरस गाओ।",
    type: QuestionType.dare,
    mode: Mode.normal,
  },
  {
    text: "Show your recent search history.",
    hi: "अपनी हाल की सर्च हिस्ट्री दिखाओ।",
    type: QuestionType.dare,
    mode: Mode.normal,
  },
  {
    text: "Do a TikTok dance for 30 seconds.",
    hi: "30 सेकंड के लिए TikTok डांस करो।",
    type: QuestionType.dare,
    mode: Mode.normal,
  },
  {
    text: "Send a voice note to someone saying 'I miss you'.",
    hi: "किसी को voice note भेजो कि 'मुझे तुम्हारी याद आती है'।",
    type: QuestionType.dare,
    mode: Mode.normal,
  },
  {
    text: "Let the group change your WhatsApp status for 10 minutes.",
    hi: "10 मिनट के लिए ग्रुप को आपका WhatsApp status बदलने दो।",
    type: QuestionType.dare,
    mode: Mode.normal,
  },
  {
    text: "Speak only in rhymes for the next round.",
    hi: "अगले राउंड में केवल तुकबंदी में बोलो।",
    type: QuestionType.dare,
    mode: Mode.normal,
  },

  // === PARTY TRUTHS ===
  {
    text: "What's the most rebellious thing you've done?",
    hi: "सबसे विद्रोही काम जो आपने किया?",
    type: QuestionType.truth,
    mode: Mode.party,
  },
  {
    text: "Who was your first crush? Describe them.",
    hi: "आपका पहला क्रश कौन था? उन्हें describe करो।",
    type: QuestionType.truth,
    mode: Mode.party,
  },
  {
    text: "What's your most controversial opinion?",
    hi: "आपकी सबसे विवादास्पद राय क्या है?",
    type: QuestionType.truth,
    mode: Mode.party,
  },
  {
    text: "Have you ever liked someone in this room? Who?",
    hi: "क्या आपको इस कमरे में किसी से पसंद हुई? कौन?",
    type: QuestionType.truth,
    mode: Mode.party,
  },
  {
    text: "What's the most embarrassing photo on your phone?",
    hi: "आपके फोन पर सबसे शर्मनाक फोटो कौन सी है?",
    type: QuestionType.truth,
    mode: Mode.party,
  },
  {
    text: "What's one thing about you that would shock everyone?",
    hi: "आपके बारे में एक ऐसी बात जो सबको चौंका दे?",
    type: QuestionType.truth,
    mode: Mode.party,
  },
  {
    text: "Have you ever been caught doing something you shouldn't?",
    hi: "क्या आप कभी कुछ गलत करते हुए पकड़े गए?",
    type: QuestionType.truth,
    mode: Mode.party,
  },
  {
    text: "What's the worst date you've ever been on?",
    hi: "सबसे बुरी date जिस पर आप गए?",
    type: QuestionType.truth,
    mode: Mode.party,
  },
  {
    text: "Rate everyone in the room 1-10 on looks.",
    hi: "कमरे में सभी को looks पर 1-10 नंबर दो।",
    type: QuestionType.truth,
    mode: Mode.party,
  },
  {
    text: "What's the most money you've ever wasted on something stupid?",
    hi: "किसी बेवकूफ चीज़ पर आपने सबसे ज़्यादा पैसे कब बर्बाद किए?",
    type: QuestionType.truth,
    mode: Mode.party,
  },

  // === PARTY DARES ===
  {
    text: "Text your crush 'I think about you'.",
    hi: "अपने crush को message करो 'तुम बहुत cute हो'।",
    type: QuestionType.dare,
    mode: Mode.party,
  },
  {
    text: "Do your best impression of someone in the room.",
    hi: "कमरे में किसी की सबसे अच्छी नकल करो।",
    type: QuestionType.dare,
    mode: Mode.party,
  },
  {
    text: "Take a selfie making the ugliest face possible and post it.",
    hi: "सबसे बदसूरत चेहरा बनाकर selfie लो और पोस्ट करो।",
    type: QuestionType.dare,
    mode: Mode.party,
  },
  {
    text: "Let the group DM someone from your Instagram.",
    hi: "ग्रुप को आपके Instagram से किसी को DM करने दो।",
    type: QuestionType.dare,
    mode: Mode.party,
  },
  {
    text: "Do a runway walk in the room right now.",
    hi: "अभी कमरे में runway walk करो।",
    type: QuestionType.dare,
    mode: Mode.party,
  },
  {
    text: "Call a random contact and say 'I need to tell you something...' then hang up.",
    hi: "किसी रैंडम contact को call करो और कहो 'मुझे कुछ बताना है...' फिर फोन काट दो।",
    type: QuestionType.dare,
    mode: Mode.party,
  },
  {
    text: "Let someone go through your DMs for 30 seconds.",
    hi: "30 सेकंड के लिए किसी को आपके DMs देखने दो।",
    type: QuestionType.dare,
    mode: Mode.party,
  },
  {
    text: "Blindfolded, let the group feed you something from the snacks.",
    hi: "आंखें बंद करके ग्रुप को snacks से कुछ खिलाने दो।",
    type: QuestionType.dare,
    mode: Mode.party,
  },
  {
    text: "Post a cringe throwback photo on your Instagram story.",
    hi: "अपनी Instagram story पर cringe throwback photo डालो।",
    type: QuestionType.dare,
    mode: Mode.party,
  },
  {
    text: "Reenact your first kiss (with a pillow if needed).",
    hi: "अपने पहले kiss का नाटक करो (ज़रूरत हो तो तकिए से)।",
    type: QuestionType.dare,
    mode: Mode.party,
  },

  // === EXTREME TRUTHS ===
  {
    text: "Have you ever had feelings for a friend's partner?",
    hi: "क्या आपको कभी किसी दोस्त के partner से feelings हुई?",
    type: QuestionType.truth,
    mode: Mode.extreme,
  },
  {
    text: "What's the most morally questionable thing you've done?",
    hi: "सबसे नैतिक रूप से संदिग्ध काम जो आपने किया?",
    type: QuestionType.truth,
    mode: Mode.extreme,
  },
  {
    text: "Have you ever liked two people at the same time?",
    hi: "क्या आपको एक ही समय में दो लोगों से पसंद हुई?",
    type: QuestionType.truth,
    mode: Mode.extreme,
  },
  {
    text: "What's a secret you've never told anyone?",
    hi: "एक राज़ जो आपने कभी किसी को नहीं बताया?",
    type: QuestionType.truth,
    mode: Mode.extreme,
  },
  {
    text: "Have you ever done something embarrassing to impress someone?",
    hi: "क्या आपने किसी को impress करने के लिए शर्मनाक काम किया?",
    type: QuestionType.truth,
    mode: Mode.extreme,
  },
  {
    text: "What's the most desperate thing you've done for attention?",
    hi: "ध्यान पाने के लिए सबसे desperate काम जो आपने किया?",
    type: QuestionType.truth,
    mode: Mode.extreme,
  },
  {
    text: "If you could date anyone in this room, who would it be?",
    hi: "अगर आप इस कमरे में किसी के साथ date कर सकते, तो कौन?",
    type: QuestionType.truth,
    mode: Mode.extreme,
  },
  {
    text: "What's the biggest relationship mistake you've made?",
    hi: "रिश्ते में सबसे बड़ी गलती जो आपने की?",
    type: QuestionType.truth,
    mode: Mode.extreme,
  },
  {
    text: "Have you ever sent something to the wrong person?",
    hi: "क्या आपने कभी गलत व्यक्ति को कुछ भेज दिया?",
    type: QuestionType.truth,
    mode: Mode.extreme,
  },
  {
    text: "What's one thing you hope your parents never find out about?",
    hi: "एक चीज़ जो आप चाहते हो आपके माता-पिता कभी न जानें?",
    type: QuestionType.truth,
    mode: Mode.extreme,
  },

  // === EXTREME DARES ===
  {
    text: "Call a random contact and say 'I miss you'.",
    hi: "किसी रैंडम contact को call करो और कहो 'मुझे तुम्हारी याद आती है'।",
    type: QuestionType.dare,
    mode: Mode.extreme,
  },
  {
    text: "Post a cringe selfie on your status for 10 minutes.",
    hi: "10 मिनट के लिए अपने status पर cringe selfie लगाओ।",
    type: QuestionType.dare,
    mode: Mode.extreme,
  },
  {
    text: "Send a voice note to your ex saying 'I was thinking about you'.",
    hi: "अपने ex को voice note भेजो कि 'मैं तुम्हारे बारे में सोच रहा था'।",
    type: QuestionType.dare,
    mode: Mode.extreme,
  },
  {
    text: "Text your parents 'I need to confess something' and wait for their reaction.",
    hi: "माता-पिता को message करो 'मुझे कुछ confess करना है' और उनकी reaction देखो।",
    type: QuestionType.dare,
    mode: Mode.extreme,
  },
  {
    text: "Let someone post anything they want on your Instagram for 15 minutes.",
    hi: "किसी को 15 मिनट के लिए आपके Instagram पर कुछ भी post करने दो।",
    type: QuestionType.dare,
    mode: Mode.extreme,
  },
  {
    text: "Show the last 5 people you searched on social media.",
    hi: "Social media पर आपने जिन आखिरी 5 लोगों को सर्च किया वो दिखाओ।",
    type: QuestionType.dare,
    mode: Mode.extreme,
  },
  {
    text: "Do a full minute of impersonating your ex.",
    hi: "एक मिनट के लिए अपने ex की नकल करो।",
    type: QuestionType.dare,
    mode: Mode.extreme,
  },
  {
    text: "Read out the last 5 messages in your most private chat.",
    hi: "अपनी सबसे private chat के आखिरी 5 messages ज़ोर से पढ़ो।",
    type: QuestionType.dare,
    mode: Mode.extreme,
  },
  {
    text: "Change your profile picture to the most embarrassing one in your gallery for 30 mins.",
    hi: "30 मिनट के लिए अपनी gallery की सबसे शर्मनाक photo profile picture बनाओ।",
    type: QuestionType.dare,
    mode: Mode.extreme,
  },
  {
    text: "Tell your deepest insecurity out loud.",
    hi: "अपनी सबसे गहरी कमज़ोरी ज़ोर से बोलो।",
    type: QuestionType.dare,
    mode: Mode.extreme,
  },
];

export function getLocalQuestion(
  type: QuestionType,
  mode: Mode,
  lang: "en" | string,
): string {
  const filtered = localQuestions.filter(
    (q) => q.type === type && q.mode === mode,
  );
  if (filtered.length === 0) return "No question available";
  const q = filtered[Math.floor(Math.random() * filtered.length)];
  return lang === "hi" ? q.hi : q.text;
}
