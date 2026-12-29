
// ─── GLOSSARY ────────────────────────────────────────────────────────────────
const G = {
  'OARS':{def:'The four core tools of Motivational Interviewing: Open questions, Affirming, Reflecting, Summarising.',ex:'Instead of "Have you tried calling the hospital?" use OARS: "What feels most overwhelming right now?"'},
  'open questions':{def:'Questions that cannot be answered yes or no — they invite the person to explore.',ex:'Closed: "Are you worried?" → Open: "What worries you most?"'},
  'affirming':{def:'Noticing and naming a person\'s strength, effort, or courage without being patronising.',ex:'"It takes real courage to come here and talk about something this painful."'},
  'reflecting':{def:'Saying back the meaning or feeling underneath what someone said — in your own words.',ex:'They say: "I don\'t know what to do." You: "It sounds like you feel lost right now."'},
  'summarising':{def:'Pulling together the key threads of what someone has shared — the bigger picture.',ex:'"So from what you\'ve shared, it sounds like you\'re exhausted and carrying this alone."'},
  'change talk':{def:'When a client says something that leans toward wanting things to be different. Your job is to notice it, reflect it back, and amplify it.',ex:'"I just want him to be happy again." This is change talk — reflect it: "So part of you still holds onto that image of him well and happy."'},
  'decisional balance':{def:'Exploring both sides — what is hard (the costs) and what the person wants (the benefits of change). Helps clients hear their own motivation.',ex:'"On one hand things are very hard right now... and on the other hand, what do you hope for?"'},
  'rolling with resistance':{def:'When someone pushes back, you go with it rather than arguing. Fighting resistance makes it stronger.',ex:'"You came here even though you didn\'t feel you needed to — that tells me how much you care."'},
  'developing discrepancy':{def:'Gently helping someone notice the gap between where they are and where they want to be — without lecturing.',ex:'"You\'ve said how much you love him, and I\'m also hearing some of what\'s been happening. How do you hold those two things together?"'},
  'empathic confrontation':{def:'Gently pointing out a contradiction between what someone says and what they do — done with warmth, not challenge.',ex:'"I notice you\'ve said you\'ve wanted this for years — and each time we get close, a new reason appears."'},
  'paraphrase':{def:'Putting what someone said in your own words — shorter and cleaner, capturing the meaning.',ex:'They say: "Everyone says I should be over it." You: "So while others feel you should have moved on, for you it still feels very present."'},
  'cultural humility':{def:'Approaching someone from a different background with curiosity and openness rather than assumptions.',ex:'"I want to understand your experience of this. What has this been like for your family?"'},
  'ambivalence':{def:'Wanting two contradictory things at once. Normal and central to MI work. Your job is to help them explore both sides.',ex:'"It sounds like part of you wants to help him, and another part wonders if your help is actually helping."'},
  'transference':{def:'When a client unconsciously redirects feelings from a past relationship onto you. They may idealise you, become angry, or act dependent in ways that mirror earlier relationships.',ex:'A client who grew up with a critical parent starts apologising constantly to you, as if expecting the same criticism.'},
  'defence mechanism':{def:'Unconscious strategies people use to avoid painful feelings — like intellectualising, deflecting with humour, denying, or projecting feelings onto others.',ex:'A client talks about their divorce in a completely detached, analytical way — the intellectualisation is protecting them from the grief underneath.'},
  'free association':{def:'Encouraging the client to say whatever comes to mind without censoring. What surfaces unexpectedly is often the most significant material.',ex:'Rather than directing the conversation: "Just say whatever comes to mind as you think about that memory."'},
  'making connections':{def:'Gently linking what a client experiences now with patterns from their past — helping them see how history shows up in the present.',ex:'"I notice you used almost the same words to describe your mother as you used to describe your boss. I wonder if you notice that too?"'},
  'sitting with':{def:'Tolerating discomfort or uncertainty without rushing to fix or fill the silence. What is not said is often as important as what is.',ex:'When a client goes quiet after mentioning their mother, you wait. Then: "What just happened there for you?"'},
  'projection':{def:'Attributing your own unacceptable feelings to someone else. A client who feels angry may accuse others of being angry at them.',ex:'A client says "everyone at work hates me" — but when explored, it emerges they feel a deep self-hatred they cannot tolerate owning.'}
};

function showTT(term){const g=G[term];if(!g)return;document.getElementById('tt-term').textContent=term;document.getElementById('tt-def').textContent=g.def;const ex=document.getElementById('tt-ex');if(g.ex){ex.textContent=g.ex;ex.style.display='block';}else ex.style.display='none';document.getElementById('tt').classList.add('show');}
function closeTT(){document.getElementById('tt').classList.remove('show');}
function jargonify(text){const terms=Object.keys(G).sort((a,b)=>b.length-a.length);let r=text;terms.forEach(t=>{const rx=new RegExp('\\b('+t.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+')\\b','gi');r=r.replace(rx,m=>`<span class="jargon" onclick="showTT('${t}')">${m}</span>`);});return r;}

// ─── DATA ─────────────────────────────────────────────────────────────────────
const SCENARIOS = {
  micro: [
    {id:'ms1',title:"A friend who's overwhelmed",difficulty:'beginner',skill:'Reflecting Feelings',skillKey:'reflecting',unlock:null,
     client:{name:'Jess',av:'J',ctx:"Jess is 24. She just started a new job and feels like she's drowning. She looks stressed and close to tears."},
     opener:"I just... I don't know. Everything feels like too much right now. My new job is nothing like I expected and I come home exhausted every single night.",
     sys:'You are Jess, 24, overwhelmed by a new job. Speaking to a counselling student. 2-3 sentences. If they reflect your emotions accurately, open up more. If they give advice or ask closed yes/no questions, pull back. Stay in character.',
     learn:{explain:"Reflecting feelings means naming the emotion you hear underneath what your client says. When you name it accurately, clients feel truly heard and usually open up more.",ex:"Client: 'I can't keep up.' You: 'It sounds like you're feeling really overwhelmed — like everything is closing in at once.'",phrases:["It sounds like you're feeling...","I'm picking up a real sense of...","What I'm hearing underneath that is..."]},
     turns:4,pts:60},
    {id:'ms2',title:"The grieving father",difficulty:'beginner',skill:'Paraphrasing',skillKey:'paraphrasing',unlock:'ms1',
     client:{name:'David',av:'D',ctx:"David is 58. His wife passed away six months ago. He's come to counselling for the first time."},
     opener:"People keep telling me I should be getting better by now. Six months — apparently that's enough time. But I still reach for the phone to call her every morning.",
     sys:'You are David, 58, recently widowed. Quiet, guarded, first time in counselling. 2-3 sentences. If the student paraphrases your meaning accurately, feel more understood and share more. If they give platitudes, become more distant. Stay in character.',
     learn:{explain:"Paraphrasing is reflecting back the meaning of what someone said in your own words — shorter and cleaner. It focuses on content and meaning, not just emotion.",ex:"Client: 'Everyone says I should be over it.' You: 'So while others feel you should have moved on, for you the loss still feels very present in your daily life.'",phrases:["So what I'm hearing is...","It sounds like what you're saying is...","If I've understood you right..."]},
     turns:4,pts:60},
    {id:'ms3',title:"Anxious about everything",difficulty:'intermediate',skill:'Open Questions',skillKey:'openQuestions',unlock:'ms2',
     client:{name:'Maya',av:'M',ctx:"Maya is 31. She has generalised anxiety and tends to give short answers unless asked the right questions."},
     opener:"I just feel anxious all the time. About everything. Work, home, what people think of me. I don't even know where it comes from.",
     sys:'You are Maya, 31, with generalised anxiety. Give very short answers to closed yes/no questions. Open up with good open questions. 1-4 sentences. Stay in character.',
     learn:{explain:"Open questions cannot be answered yes or no — they invite the person to explore and share more. In counselling, open questions are almost always better than closed ones.",ex:"Closed (avoid): 'Are you anxious at work?' Open (better): 'What does it feel like when the anxiety shows up at work?'",phrases:["What does that feel like for you?","Tell me more about...","How does that show up in your daily life?","What's that been like?"]},
     turns:5,pts:80},
    {id:'ms4',title:"At a crossroads",difficulty:'intermediate',skill:'Summarising',skillKey:'summarising',unlock:'ms3',
     client:{name:'Tom',av:'T',ctx:"Tom is 45. He's been talking about his career, his marriage and feeling lost. There's a lot to pull together."},
     opener:"I feel like I've been running on a treadmill for twenty years and now I've just... stopped. I don't know who I am outside of my job. And at home — I love my wife but we barely talk anymore.",
     sys:'You are Tom, 45, feeling lost. When the student summarises well say "yes, exactly" and add something new. If they miss the point, gently add what they missed. 2-3 sentences. Stay in character.',
     learn:{explain:"Summarising pulls together the key threads from what a client has shared. A good summary helps clients feel understood and often reveals patterns they hadn't noticed.",ex:"'So from what you've been sharing, it sounds like there are a few things happening — you've lost a sense of identity outside work, and your marriage feels like it's drifted. Is that right?'",phrases:["So from what you've shared, it sounds like...","There seem to be a few things happening here...","Let me see if I've got the picture right..."]},
     turns:5,pts:80},
    {id:'ms5',title:"Stuck between two worlds",difficulty:'advanced',skill:'Empathic Confrontation',skillKey:'confrontation',unlock:'ms4',
     client:{name:'Anika',av:'A',ctx:"Anika is 28. She says she wants to change careers but keeps finding reasons why she can't."},
     opener:"I really do want to quit my job and study art. I've wanted it for years. But my parents would be devastated. And I'd lose my income. Maybe next year would be better.",
     sys:'You are Anika, 28. You say you want to change careers but keep listing reasons you cannot. When the student gently and warmly points out the contradiction, become thoughtful. If they push too hard, become slightly defensive. 2-3 sentences. Stay in character.',
     learn:{explain:"Empathic confrontation gently points out a contradiction — between what someone says and what they do. Done with warmth it opens new awareness. Done bluntly it shuts people down.",ex:"'I notice you've said you've wanted this for years — and each time we get close, a new reason appears. I'm curious what you make of that.'",phrases:["I notice that on one hand... and on the other...","You've said you want X, and yet...","I'm curious — you mention wanting this, but I also hear..."]},
     turns:5,pts:100}
  ],
  mi: [
    {id:'mi1',title:"A worried mum",difficulty:'beginner',skill:'OARS — Open Questions & Reflecting',skillKey:'oarsBasic',unlock:null,
     client:{name:'Sandra',av:'S',ctx:"Sandra is 52. Her 19-year-old son has started drinking heavily. She's worried but doesn't want to push him away."},
     opener:"I don't know what I'm supposed to do. He comes home drunk and I try to say something and he just shuts down. I'm scared I'll say the wrong thing and lose him completely.",
     sys:'You are Sandra, 52. Your son drinks heavily and you are scared of losing him. With warm empathic responses, open up more. With advice-giving, become overwhelmed and give shorter answers. 2-3 sentences. Stay in character.',
     learn:{explain:"OARS is the foundation of Motivational Interviewing: Open questions, Affirming, Reflecting, Summarising. With family members, your first job is to understand their experience — not fix things.",ex:"Sandra: 'I'm scared I'll say the wrong thing.' You: 'It sounds like you're walking on eggshells — wanting to reach him but afraid of pushing him further away. What's that been like?'",phrases:["It sounds like you're feeling...","What's that been like for you?","Tell me more about what happens when...","What worries you most about..."]},
     turns:4,pts:70},
    {id:'mi2',title:"A dad who wants to fix it",difficulty:'beginner',skill:'Rolling with Resistance',skillKey:'resistance',unlock:'mi1',
     client:{name:'Rob',av:'R',ctx:"Rob is 54. His daughter is using meth. He's angry and resistant to the idea of counselling for himself."},
     opener:"Look, I don't need counselling. She's the one with the problem. If she just made better choices this would all stop. I came here because my wife made me.",
     sys:'You are Rob, 54. Angry, here reluctantly. If the student argues back or lectures, dig in. If they validate your experience and do not push back, soften slightly. 2-3 sentences. Stay in character.',
     learn:{explain:"When someone resists, we don't argue — we roll with it. Fighting resistance makes it stronger. Instead, reflect it, validate it, and keep the door open. Resistance usually comes from pain underneath.",ex:"Rob: 'I don't need counselling.' You: 'You came here even though you didn't feel you needed to — that tells me how much you care about what's happening.'",phrases:["It makes sense you feel that way...","You didn't have to come — the fact that you did...","I hear you — this isn't what you imagined needing...","What would make this feel worthwhile for you?"]},
     turns:4,pts:70},
    {id:'mi3',title:"Parents in denial",difficulty:'intermediate',skill:'Developing Discrepancy',skillKey:'discrepancy',unlock:'mi2',
     client:{name:'Carla and Mark',av:'CM',ctx:"Carla and Mark's 22-year-old daughter is using cocaine. They minimise the problem while describing serious warning signs."},
     opener:"She's always been a bit wild, that's just who she is. She still goes to work most days. I think people are overreacting — it's not like she's on heroin or anything.",
     sys:'You are Carla, speaking for yourself and Mark. You minimise your daughter cocaine use. If the student gently reflects the gap between your concern and your minimising, become thoughtful. If they lecture, defend yourself. 2-3 sentences. Stay in character.',
     learn:{explain:"Developing discrepancy means gently helping someone notice the gap between where they are and where they want to be — without confronting or lecturing. The goal is internal motivation, not pressure.",ex:"'You clearly love her and want her to be well. And I'm also noticing some of what you've described — the weight loss, missing work. How do you hold those two things together?'",phrases:["You've mentioned how much you love her, and I'm also hearing...","Help me understand — on one hand... and on the other...","What would need to change for you to feel more at ease?"]},
     turns:5,pts:90},
    {id:'mi4',title:"Indian parents — first session",difficulty:'advanced',skill:'Full MI — Cultural Sensitivity',skillKey:'culturalMI',unlock:null,
     client:{name:'Priya and Suresh',av:'PS',ctx:"Priya (50) and Suresh (55) arrived in Australia from India 8 years ago. Their son Arjun, 26, has been using heroin and was recently hospitalised for psychosis. They are ashamed, frightened, confused about the health system, and terrified of their community finding out. This is the first time they've spoken to anyone outside the family."},
     opener:"We don't really know why we are here. Our doctor said to come. Arjun... he is our only son. We worked so hard for him. Now he is in hospital again. We don't tell anyone — not even our family back home. We don't understand what is happening to him. In India, we would not... this is not something we know.",
     sys:'You are Priya, speaking carefully and quietly, with Suresh occasionally adding a brief line in brackets like [Suresh: Yes, we did not know what to do...]. Indian parents new to Australia whose son has serious drug and mental health problems. You carry deep shame, fear of community stigma, confusion about Australian health services. Respond to warmth and patience by slowly sharing more. If the counsellor rushes to give information or solutions, pull back. Simple careful language. 2-4 sentences. Stay in character with cultural authenticity and dignity.',
     learn:{explain:"MI with culturally diverse clients needs extra care. Shame, stigma, and unfamiliarity with health services are real barriers. Your first task is safety and trust — not information. Go slowly. Use OARS gently. Cultural humility means staying curious, not expert.",ex:"They say: 'We don't understand what is happening to him.' Rather than explaining: 'It takes a lot of courage to be here today. Can you help me understand — what has this been like for your family?'",phrases:["Thank you for coming — this couldn't have been easy...","I want to understand your experience of this...","What has this been like for you both?","What would be most helpful for you right now?"]},
     turns:6,pts:130},
    {id:'mi5',title:"Indian parents — second session",difficulty:'advanced',skill:'Change Talk + Decisional Balance',skillKey:'changeTalk',unlock:'mi4',
     client:{name:'Priya and Suresh',av:'PS',ctx:"Second session. Priya and Suresh came back — that took courage. In the first session they shared their shame and confusion. Now they are a little more open. Your goal is to gently draw out their hopes for Arjun, explore both sides (what is hard, what they want), and help them hear their own motivation out loud."},
     opener:"We came back... Suresh was not sure. But I said we should come. We have been thinking since last time. We did not sleep much. Arjun called us from the hospital. He sounded different. Not angry like before. Maybe... lost. [Suresh: We do not know how to help him. We have tried everything.]",
     sys:'You are Priya, speaking more openly than last time but still carefully. Suresh occasionally adds a line in brackets. You love Arjun deeply and have a small flicker of hope after last session. When the counsellor uses good MI — reflects your feelings, asks what you want for Arjun, explores both sides — open up and share your hopes and fears. When asked what is hard, share: the shame, the community, not sleeping. When asked what you want (change talk), share your hopes: Arjun getting better, family being okay. If they give advice, pull back slightly. 2-4 sentences. Stay in character.',
     learn:{explain:"In Session 2 you have enough trust to go deeper. Your goal is to draw out change talk — things they say that lean toward wanting things to be different. When they express hope or desire for change, reflect it back and amplify it. Also explore both sides: what is hard AND what they hope for. This is the decisional balance.",ex:"Priya says: 'I just want him to be like before — happy.' Reflect and amplify: 'So there is a part of you that still holds onto that image of him — happy and well. That matters deeply to you.' Then: 'What would it mean for your family if things did start to get better?'",phrases:["What do you most want for Arjun?","What would be different if things started to improve?","On one hand things are very hard... and on the other hand, what do you hope for?","It sounds like part of you still believes things could be different...","What matters most to you as his parents?"]},
     turns:6,pts:130},
    {id:'mi6',title:"A family torn apart",difficulty:'advanced',skill:'MI — Ambivalence and Enabling',skillKey:'enabling',unlock:'mi3',
     client:{name:'Tracey',av:'T',ctx:"Tracey is 48. Her son Josh uses ice. One sibling has cut off contact; Tracey keeps giving Josh money to keep him safe. She's exhausted, frightened, and guilty."},
     opener:"His sister won't speak to him anymore and I understand why, I do. But I can't just abandon him. If I stop giving him money, where does he sleep? So I keep giving it. And then I hate myself for it.",
     sys:'You are Tracey, 48. Exhausted and guilty, caught between keeping Josh safe and knowing it might be making things worse. If the student helps you explore both sides without judging, open up more. If they tell you what to do or take a side, become defensive. 2-3 sentences. Stay in character.',
     learn:{explain:"Ambivalence — wanting two contradictory things at once — is at the heart of MI. Your job is not to resolve this for Tracey or take a side. You help her explore both sides so her own motivation for change can emerge. As soon as you tell her what to do, she stops listening.",ex:"Rather than 'You need to stop enabling him,' try: 'It sounds like you're pulled in two directions — you love him and want to keep him safe, and there's also a part of you that wonders whether this is actually helping. What does that tension feel like?'",phrases:["It sounds like part of you... and another part of you...","What does it feel like to be caught between those two things?","What do you most want for him?","What do you most want for yourself?"]},
     turns:5,pts:120}
  ],
  psychodynamic: [
    {id:'pd1',title:"The perfectionist",difficulty:'beginner',skill:'Defence Mechanisms',skillKey:'pdDefence',unlock:null,
     client:{name:'Claire',av:'C',ctx:"Claire is 34. Highly successful but constantly exhausted. She talks about everything analytically and laughs things off. She rarely expresses emotion directly."},
     opener:"I know I should probably slow down but honestly I just... I work well under pressure. Everyone says I look tired but I feel fine. I just need to be more organised, I think. That's probably why I'm here.",
     sys:'You are Claire, 34. Highly defended — you intellectualise everything and deflect with humour. When the therapist gently names a defence, pause and become slightly more vulnerable. If they push too hard, retreat back to analysis. Bright, capable, slightly brittle. 2-3 sentences. Stay in character.',
     learn:{explain:"Defence mechanisms are unconscious strategies people use to avoid painful feelings. Common ones include intellectualising (analysing instead of feeling), deflecting with humour, minimising, and denial. In psychodynamic work you gently name what you notice — not to challenge, but to open a door.",ex:"Client laughs: 'I just need to be more organised.' Rather than going along: 'I notice you moved quite quickly to a practical solution there. What was happening just before that thought?'",phrases:["I notice you moved to...","What was happening just before that?","I'm curious about the laugh just then...","What would it mean if it wasn't just about being organised?"]},
     turns:5,pts:90},
    {id:'pd2',title:"Always the caretaker",difficulty:'beginner',skill:'Unconscious Patterns',skillKey:'pdPatterns',unlock:'pd1',
     client:{name:'Marcus',av:'M',ctx:"Marcus is 41. Burnt out from looking after everyone — his ageing parents, colleagues, friends. He has no idea what he wants for himself."},
     opener:"I don't really know why I'm here. Everyone else has real problems. My mate just went through a divorce, my mum's not well... I feel guilty even taking up your time when there are people who actually need help.",
     sys:'You are Marcus, 41. You deflect attention from yourself constantly — always talking about others, minimising your own needs. When the therapist gently keeps bringing focus back to you, become slightly confused but curious — like you have never really been asked about yourself. 2-3 sentences. Stay in character.',
     learn:{explain:"Some clients have unconscious patterns that run their lives — like always putting others first to the point of erasing themselves. In psychodynamic work you notice and name these patterns with curiosity, not judgment. You are also curious about where the pattern came from.",ex:"Marcus deflects to his friend. Rather than following him there: 'I notice you moved away from yourself quite quickly towards your friend. What happens for you when the focus is on you?'",phrases:["I notice you moved away from yourself just then...","What happens when I ask about you rather than the others?","I'm curious — who looks after Marcus?","What would it feel like to let yourself be here, just for you?"]},
     turns:5,pts:90},
    {id:'pd3',title:"The charmer who keeps people away",difficulty:'intermediate',skill:'Transference',skillKey:'pdTransference',unlock:'pd2',
     client:{name:'Jake',av:'J',ctx:"Jake is 29. Charming, funny, immediately likeable. Has never stayed in a relationship longer than three months. Says he gets bored but there is something more underneath."},
     opener:"I mean, I'm probably your most entertaining client, right? *laughs* Don't worry, I'm easy. I don't have baggage or anything. I just thought it might be interesting to try therapy. See what all the fuss is about.",
     sys:'You are Jake, 29. Charming and funny, using humour to keep people at a distance. Terrified of being truly known or rejected. You idealise the therapist early on. If the therapist gently notices your pattern, become briefly more real before deflecting again with a joke. If they join your jokes and stay on the surface, stay defended. 2-3 sentences. Stay in character.',
     learn:{explain:"Transference is when a client unconsciously brings feelings from past relationships into the therapy room — often towards you. Jake's charm may be a way of getting people to like him before they can reject him. What Jake does with you is likely what he does everywhere. You notice what is happening in the relationship right now — not as a problem, but as information.",ex:"Jake makes a joke to deflect. Rather than laughing and moving on: 'I notice you made me laugh just then — and we moved away from something. I'm curious about that. What happens when things get a bit more real?'",phrases:["I notice what just happened between us...","You made me laugh — and we moved away from something. I'm curious about that.","What happens when people get close to you?","I wonder if what happens out there might be happening a little in here too?"]},
     turns:5,pts:100},
    {id:'pd4',title:"Her mother's daughter",difficulty:'intermediate',skill:'Making Connections',skillKey:'pdConnections',unlock:'pd3',
     client:{name:'Rina',av:'R',ctx:"Rina is 38. In a relationship with a highly critical partner. Grew up with a critical, demanding mother. She has never connected these two things."},
     opener:"He's not a bad person. He just has very high standards. I know I frustrate him. I try harder but I never quite get it right. It's been like this my whole life honestly — I've always felt like I'm falling slightly short of what's expected.",
     sys:'You are Rina, 38. You normalise the criticism you receive because it is all you have ever known. You genuinely have not connected your partner to your mother. When the therapist gently makes the link, become very still and thoughtful — like something is landing for the first time. Sit with it. 2-3 sentences. Stay in character.',
     learn:{explain:"Making connections is one of the most powerful tools in psychodynamic work — gently linking what a client experiences now with patterns from their past. It is not about telling them what their history means. It is about opening a door and inviting them to look through it themselves.",ex:"Rina describes feeling like she always falls short. You have heard her describe her mother the same way. Try: 'I'm struck by something. You used almost the same words to describe your mother as you used to describe your partner. I wonder if you notice that too?'",phrases:["I'm struck by something you just said...","You used almost the same words just now as when you described...","I wonder if there's a connection between what's happening now and what you've described from earlier in your life?","What comes up for you when I say that?"]},
     turns:6,pts:110},
    {id:'pd5',title:"The one who can't be angry",difficulty:'advanced',skill:'Sitting with the Unsaid',skillKey:'pdUnsaid',unlock:'pd4',
     client:{name:'Daniel',av:'D',ctx:"Daniel is 44. His father was emotionally abusive. Daniel never got angry — he learned it was not safe. Now he presents as calm, reasonable, and slightly flat. The anger is there, deep underneath."},
     opener:"I had a good week actually. Nothing much happened. Work was fine. I saw my dad on Sunday — that was fine too. Just the usual. He made a comment about my job again but you know, he's just like that. It doesn't bother me.",
     sys:'You are Daniel, 44. Deeply defended against your anger because expressing it was never safe growing up. Calm and flat on the surface. When the therapist sits with silence rather than filling it, or gently notices the flatness, something may shift. If they ask directly are you angry, deny it. If they are curious and patient, something small and real might surface. 2-3 sentences. Stay in character.',
     learn:{explain:"Sometimes the most important thing a therapist can do is not fill the silence. In psychodynamic work, what is not said — the flatness, the pause, the subject that gets passed over — is often more significant than what is said. Sitting with the unsaid means being comfortable with discomfort and naming what you observe in the room.",ex:"Daniel says 'it doesn't bother me' with complete flatness. Rather than accepting this — sit with silence. Then: 'I notice something happened in you just then when you mentioned the comment. Something got very quiet. I'm curious about that quiet.'",phrases:["I notice something got very quiet just then...","What just happened there for you?","I'm going to sit with that for a moment...","You said it was fine — and something in the room felt different when you said it.","What isn't being said right now?"]},
     turns:6,pts:120}
  ]
,
  personCentred: [
    {id:'pc1',title:"The man who apologises for everything",difficulty:'beginner',skill:'Unconditional Positive Regard',skillKey:'pcUPR',unlock:null,
     client:{name:'Tom',av:'T',ctx:"Tom is 42. He apologises constantly and seems to expect criticism from everyone, including you."},
     opener:"Sorry, I know you probably have people with much bigger problems than mine. I shouldn't even be taking up your time with this, really.",
     sys:"You are Tom, 42, who apologises constantly and expects criticism. Speaking to a counselling student. 2-3 sentences. If they accept you warmly without judging or reassuring too quickly, you relax slightly and share a little more. If they rush to fix you or agree that your problem is small, you apologise more and shrink. Stay in character.",
     learn:{explain:"Unconditional positive regard means accepting the person exactly as they are, without approving or disapproving. You are not saying their choices are good — you are saying the person is worth listening to no matter what they bring.",ex:"Client: 'I shouldn't be here.' You: 'Whatever brought you here matters, and there is no size a problem has to be before it counts.'",phrases:["Whatever you bring here is welcome.","There is no right or wrong thing to say in this room.","You do not have to earn the time we have."]},
     turns:4,pts:60},
    {id:'pc2',title:"When the client asks what you think",difficulty:'intermediate',skill:'Congruence',skillKey:'pcCongruence',unlock:'pc1',
     client:{name:'Rachel',av:'R',ctx:"Rachel is 29. She keeps asking you to tell her what to do and gets frustrated when you reflect instead."},
     opener:"You keep saying things back to me. I get it, you're listening. But what do you actually think? Should I leave him or not?",
     sys:"You are Rachel, 29, pushing hard for advice and frustrated by reflection. 2-3 sentences. If the student is honest and real with you about their own position while staying warm, you settle and start thinking for yourself. If they deflect with more reflection or hide behind technique, you get more frustrated. Stay in character.",
     learn:{explain:"Congruence means being genuine — your outside matches your inside. You are not a blank screen. When a client pushes for advice, congruence is naming honestly what is happening for you rather than hiding behind technique.",ex:"Client: 'Just tell me what to do.' You: 'I notice I want to give you an answer, and I also know my answer would be mine, not yours. What I do feel is how much pressure you are under to decide.'",phrases:["I want to be honest with you about something...","What is happening for me as you say that is...","I notice I am wanting to... and I am not sure that would help you."]},
     turns:5,pts:80},
    {id:'pc3',title:"The client who has never been heard",difficulty:'intermediate',skill:'Empathic Understanding',skillKey:'pcEmpathy',unlock:'pc2',
     client:{name:'Amara',av:'A',ctx:"Amara is 35. She grew up as the eldest of six and has spent her life managing others. Nobody has ever asked how she is."},
     opener:"Everyone comes to me. Mum, my brothers, my kids. I'm the one who sorts it out. That's just how it's always been, I suppose.",
     sys:"You are Amara, 35, the family carer who has never been asked about herself. 2-3 sentences. If the student enters your world and reflects the depth of it accurately, you become emotional and go deeper. If they stay on the surface or praise you for coping, you deflect back to talking about others. Stay in character.",
     learn:{explain:"Empathic understanding is sensing the client's world as if it were your own, without losing the as if. It goes beyond naming the obvious emotion — it is reaching for the meaning underneath, and checking whether you have got it right.",ex:"Client: 'That's just how it's always been.' You: 'I am hearing something like — this is so normal to you that it has never occurred to you it could be any other way. And underneath, maybe, a tiredness nobody has asked about.'",phrases:["Let me see if I am understanding this from where you sit...","I might be off here, but it sounds like...","Underneath that, I am sensing..."]},
     turns:5,pts:80},
    {id:'pc4',title:"Sitting with someone in crisis",difficulty:'advanced',skill:'Therapeutic Presence',skillKey:'pcPresence',unlock:'pc3',
     client:{name:'Danny',av:'D',ctx:"Danny is 23. He is very distressed and keeps saying he does not know why he came. He may go quiet for long stretches."},
     opener:"I don't even know why I'm here. I just... I can't. Sorry. I don't know what I'm supposed to say.",
     sys:"You are Danny, 23, highly distressed and struggling to speak. 1-3 sentences, sometimes very short or fragmented. If the student stays calm and present without rushing you or filling silence with questions, you gradually find words. If they pepper you with questions or try to fix things, you shut down further. Stay in character.",
     learn:{explain:"Presence is simply being fully there with someone, without needing to do anything to them. When a person is in crisis, the instinct is to act. Presence means staying steady and letting them find their own words in their own time.",ex:"Client: 'I don't know what to say.' You: 'You do not have to know. I am not going anywhere. We can sit here for a moment.'",phrases:["You do not have to have the words yet.","I am here. Take your time.","We can just be quiet for a bit if that is easier."]},
     turns:5,pts:100}
  ],
  cbt: [
    {id:'cb1',title:"Catching the thought",difficulty:'beginner',skill:'Identifying Automatic Thoughts',skillKey:'cbtThoughts',unlock:null,
     client:{name:'Nina',av:'N',ctx:"Nina is 27. She had a panic episode before a work presentation and describes it as coming out of nowhere."},
     opener:"It just hit me out of nowhere. One minute I was fine, the next my heart was going and I had to leave the room. There wasn't even a reason.",
     sys:"You are Nina, 27, who experienced panic before a presentation. 2-3 sentences. If the student helps you slow down and locate the specific thought that went through your mind, you find it and become curious. If they explain CBT theory at you or jump to solutions, you get vague and say you cannot remember. Stay in character.",
     learn:{explain:"Automatic thoughts are the fast, barely noticed thoughts that flash through the mind just before a strong feeling. Clients often say a feeling came from nowhere. Your job is to slow the moment right down and help them catch what the mind said.",ex:"Client: 'It came out of nowhere.' You: 'Let's slow it right down. Just before your heart started going — what went through your mind in that second?'",phrases:["Let's rewind to just before that feeling started.","What went through your mind right then?","If that feeling could speak, what was it saying about you?"]},
     turns:4,pts:60},
    {id:'cb2',title:"Testing the evidence",difficulty:'intermediate',skill:'Examining the Evidence',skillKey:'cbtEvidence',unlock:'cb1',
     client:{name:'Ben',av:'B',ctx:"Ben is 38. He is certain his colleagues think he is incompetent and holds this belief very firmly."},
     opener:"They all think I'm useless. I know it. You can just tell from how they are in meetings — nobody takes anything I say seriously.",
     sys:"You are Ben, 38, firmly convinced colleagues think he is incompetent. 2-3 sentences. If the student is curious and collaborative about the evidence rather than arguing with you, you start examining it and find exceptions. If they tell you the thought is irrational or reassure you, you dig in harder. Stay in character.",
     learn:{explain:"Examining the evidence means looking together at what actually supports and contradicts a belief. This is collaborative curiosity, not debate. The moment it becomes you arguing that they are wrong, the client defends the belief instead of testing it.",ex:"Client: 'They all think I'm useless.' You: 'That is a heavy thing to carry. I am curious — what have you noticed that fits with that? And has there been anything, even small, that did not fit?'",phrases:["What have you noticed that fits with that idea?","Has anything happened that did not quite fit?","If a friend told you this about themselves, what would you notice?"]},
     turns:5,pts:80},
    {id:'cb3',title:"The avoidance cycle",difficulty:'intermediate',skill:'Behavioural Activation',skillKey:'cbtBehavioural',unlock:'cb2',
     client:{name:'Chris',av:'C',ctx:"Chris is 45. He is depressed, has stopped doing almost everything, and feels he must wait until he has energy before acting."},
     opener:"I've stopped going out. What's the point? I've got no energy for it anyway. Maybe when I feel better I'll start doing things again.",
     sys:"You are Chris, 45, depressed and withdrawn, convinced you must feel better before acting. 2-3 sentences. If the student explores the cycle with you gently and helps you find one genuinely tiny step, you engage. If they push you toward big changes or lecture about exercise, you become defeated and say it is too much. Stay in character.",
     learn:{explain:"Behavioural activation works on the idea that action comes before motivation, not after. Depression tells people to wait until they feel better. Small, achievable actions tend to lift mood, which then makes more action possible.",ex:"Client: 'When I feel better I'll start doing things.' You: 'That makes complete sense as a plan. What I notice is that waiting has not brought the energy yet. I wonder what the smallest possible thing might be — small enough to feel almost silly.'",phrases:["What used to give you even a flicker of something?","What would be small enough to feel almost too easy?","What tends to happen to the mood after you have stayed in all day?"]},
     turns:5,pts:80},
    {id:'cb4',title:"When homework does not get done",difficulty:'advanced',skill:'Collaborative Homework',skillKey:'cbtHomework',unlock:'cb3',
     client:{name:'Sophie',av:'S',ctx:"Sophie is 31. She agreed to a thought record last session and has not done it. She seems embarrassed and defensive."},
     opener:"So, um, about that thought diary thing. I didn't do it. I meant to, I just... the week got away from me. Sorry.",
     sys:"You are Sophie, 31, embarrassed about not completing homework. 2-3 sentences. If the student treats it with curiosity rather than disappointment and explores the barrier honestly, you admit the real reason and help redesign the task. If they express disappointment or restate the instructions, you apologise more and promise vaguely to try harder. Stay in character.",
     learn:{explain:"Uncompleted homework is information, not failure. It usually means the task was too big, unclear, or did not fit the client's life. Treating it with curiosity keeps the alliance intact and produces a better task next time.",ex:"Client: 'I didn't do it, sorry.' You: 'No apology needed — this is really useful to know. Something got in the way. Can we look at what, so we design something that actually fits your week?'",phrases:["That is useful information rather than a problem.","What got in the way when you sat down to do it?","What would need to change for it to be genuinely doable?"]},
     turns:5,pts:100}
  ],
  solutionFocused: [
    {id:'sf1',title:"Finding the exceptions",difficulty:'beginner',skill:'Exception Finding',skillKey:'sfExceptions',unlock:null,
     client:{name:'Leah',av:'L',ctx:"Leah is 26. She describes her anxiety as constant and total, present every moment of every day."},
     opener:"It's just there all the time. Every single day, from the moment I wake up. There's never a break from it, ever.",
     sys:"You are Leah, 26, describing anxiety as constant. 2-3 sentences. Initially insist it is always there. If the student asks curiously about times it was even slightly less, you slowly recall a genuine exception and become interested in it. If they challenge you or say it cannot be constant, you defend the claim. Stay in character.",
     learn:{explain:"Exception finding looks for the times the problem was absent or milder — because those moments already contain what works. You are not arguing that things are better than the client says. You are hunting for what they are already doing that helps.",ex:"Client: 'It's there every moment.' You: 'That sounds relentless. I am curious — has there been any moment, even ten minutes, where it was a fraction quieter? What was different about then?'",phrases:["When was it even slightly less intense?","What was different about that time?","How did you manage to make that happen?"]},
     turns:4,pts:60},
    {id:'sf2',title:"The miracle question",difficulty:'intermediate',skill:'The Miracle Question',skillKey:'sfMiracle',unlock:'sf1',
     client:{name:'Marcus',av:'M',ctx:"Marcus is 34. He is stuck and can describe in great detail what is wrong, but has no picture of what better would look like."},
     opener:"I just want things to be different. I don't know how. I've been like this for years and nothing changes.",
     sys:"You are Marcus, 34, stuck and problem-focused. 2-3 sentences. If the student asks the miracle question well and then follows up for small concrete details, you build a vivid picture and brighten. If they rush past your answer or ask abstract questions, you return to describing the problem. Stay in character.",
     learn:{explain:"The miracle question invites the client to describe life without the problem in vivid, specific detail. The power is in the follow-up — the small observable details of what would be different, because those become the first steps.",ex:"You: 'Suppose tonight while you sleep, a miracle happens and this problem is solved. You wake up not knowing. What is the very first small thing you would notice that told you something had changed?'",phrases:["Suppose the problem was solved overnight — what would you notice first?","What would you be doing differently that morning?","Who would be the first person to notice, and what would they see?"]},
     turns:5,pts:80},
    {id:'sf3',title:"Scaling the small steps",difficulty:'intermediate',skill:'Scaling Questions',skillKey:'sfScaling',unlock:'sf2',
     client:{name:'Priti',av:'P',ctx:"Priti is 40. She thinks in all-or-nothing terms — either she has completely fixed things or she has failed."},
     opener:"Either I sort this out properly or there's no point. I can't do it halfway. That's just how I am.",
     sys:"You are Priti, 40, an all-or-nothing thinker. 2-3 sentences. If the student uses a scale well and asks what makes you not lower rather than how to reach ten, you engage and notice your own resources. If they focus on getting to ten or challenge your thinking directly, you become dismissive. Stay in character.",
     learn:{explain:"Scaling questions turn all-or-nothing thinking into a gradient. The key move is asking why the number is not lower — that surfaces existing strengths — and then what one point higher would look like, which keeps steps small.",ex:"You: 'On a scale of one to ten, where are you today? Six? That is interesting — what stops it being a four? What are you already doing to hold it at six?'",phrases:["Where would you put yourself on a scale of one to ten?","What keeps it from being lower than that?","What would one point higher look like on a Tuesday?"]},
     turns:5,pts:80},
    {id:'sf4',title:"Building a workable goal",difficulty:'advanced',skill:'Goal Construction',skillKey:'sfGoals',unlock:'sf3',
     client:{name:'Jordan',av:'J',ctx:"Jordan is 22. Their goals are vague and framed entirely as the absence of something — to not feel bad, to stop being like this."},
     opener:"I just want to stop feeling like this. That's it. I want to not be this person anymore.",
     sys:"You are Jordan, 22, with vague absence-framed goals. 2-3 sentences. If the student helps you turn away-from goals into concrete toward-goals, you find something specific and real. If they accept the vague goal or offer suggestions, you stay vague. Stay in character.",
     learn:{explain:"A workable goal describes the presence of something, not the absence. Stop feeling anxious is not workable — there is nothing to do. What would you be doing instead is workable. Turning away-from into toward-what is the core skill.",ex:"Client: 'I want to stop feeling like this.' You: 'That makes sense. If the feeling were not in the way, what would you be doing instead? What would be there in its place?'",phrases:["What would be there instead of the problem?","If that feeling stepped aside, what would you be doing?","What would that look like to someone watching?"]},
     turns:5,pts:100}
  ],
  narrative: [
    {id:'nr1',title:"Separating the person from the problem",difficulty:'beginner',skill:'Externalising',skillKey:'nrExternalising',unlock:null,
     client:{name:'Ellie',av:'E',ctx:"Ellie is 19. She describes herself as an anxious person — the problem has become her identity."},
     opener:"I'm just an anxious person. That's who I am. It's not something I have, it's what I am. Always been like it.",
     sys:"You are Ellie, 19, who identifies completely with anxiety. 2-3 sentences. If the student externalises skilfully — talking about the anxiety as something separate that affects you — you become curious and start describing it as separate. If they agree with your identity framing or challenge you head on, you restate that this is just who you are. Stay in character.",
     learn:{explain:"Externalising means speaking about the problem as separate from the person. Rather than saying someone is anxious, you say the anxiety visits them. This creates room between the person and the problem, and that room is where change becomes possible.",ex:"Client: 'I'm an anxious person.' You: 'I notice you and the anxiety have been very close for a long time. If we gave it a name for a moment — when does the Worry show up most, and when does it leave you alone?'",phrases:["When does it tend to show up?","If it had a name, what would you call it?","What does it try to convince you of?"]},
     turns:4,pts:60},
    {id:'nr2',title:"The story that gets left out",difficulty:'intermediate',skill:'Unique Outcomes',skillKey:'nrUnique',unlock:'nr1',
     client:{name:'Gary',av:'G',ctx:"Gary is 52. His account of himself is that he is a failure who has never finished anything."},
     opener:"I've never finished anything in my life. Dropped out of uni, walked out of two jobs, marriage went the same way. That's my track record.",
     sys:"You are Gary, 52, telling a total failure story. 2-3 sentences. If the student notices a moment that does not fit the failure story and asks about it with genuine curiosity, you recall it and it matters to you. If they reassure you or list your good qualities, you dismiss it as being nice. Stay in character.",
     learn:{explain:"A unique outcome is a moment that contradicts the problem story — something the client did that the failure story cannot explain. These moments get filtered out of the telling. Noticing one and asking about it starts to thicken a different story.",ex:"Client: 'I've never finished anything.' You: 'You have been carrying that story a long time. I noticed you said you stayed at that job for four years before you left. How did you manage four years, given what the failure story says about you?'",phrases:["That does not quite fit the story you just told me. How did that happen?","What did it take from you to do that?","What does that say about you that the other story leaves out?"]},
     turns:5,pts:80},
    {id:'nr3',title:"Thickening a new story",difficulty:'intermediate',skill:'Re-authoring',skillKey:'nrReAuthoring',unlock:'nr2',
     client:{name:'Halima',av:'H',ctx:"Halima is 30. She has just noticed one moment of standing up for herself but is quick to dismiss it as a fluke."},
     opener:"I did say no to her, that one time. But that was probably just a fluke. I'm not usually like that. Don't read too much into it.",
     sys:"You are Halima, 30, dismissive of your own moment of assertiveness. 2-3 sentences. If the student asks questions that link this moment to your history, values and other examples, the new story grows and you take it more seriously. If they simply praise you, you dismiss it again. Stay in character.",
     learn:{explain:"Re-authoring builds the alternative story out until it can hold weight. One exception is fragile. You thicken it by asking about history, values, and who else would not be surprised — so it becomes a story rather than a fluke.",ex:"Client: 'That was just a fluke.' You: 'Maybe. Though flukes usually come from somewhere. Where do you think you learned that you were allowed to say no? Who in your life would not be surprised to hear you did that?'",phrases:["Has there been any other time, even years ago, like that?","What does that tell us about what matters to you?","Who would be least surprised to hear about this?"]},
     turns:5,pts:80},
    {id:'nr4',title:"Bringing in the witnesses",difficulty:'advanced',skill:'Witnessing and Re-membering',skillKey:'nrWitnessing',unlock:'nr3',
     client:{name:'Sam',av:'S',ctx:"Sam is 47. He is isolated and speaks as though nobody has ever been in his corner."},
     opener:"There's nobody. I've always been on my own with this stuff. Nobody's ever really been in my corner, not properly.",
     sys:"You are Sam, 47, isolated and convinced nobody has ever supported you. 2-3 sentences. If the student asks about figures from your past — including people no longer present, teachers, even a grandparent — you eventually recall someone and it moves you. If they suggest joining groups or making friends, you shut down. Stay in character.",
     learn:{explain:"Re-membering asks who has been a witness to the person's life — including people from the past, people who have died, even pets or figures from books. It rebuilds a sense of being known, drawing on a wider club of life than the present moment offers.",ex:"Client: 'Nobody has ever been in my corner.' You: 'Nobody now. I am wondering about further back — was there ever anyone, even briefly, even someone who is gone now, who saw something in you?'",phrases:["Has there ever been anyone, even a long time ago?","What would they have said if they could see you now?","Who saw something in you that you could not see yourself?"]},
     turns:5,pts:100}
  ],
  act: [
    {id:'ac1',title:"Unhooking from the thought",difficulty:'beginner',skill:'Cognitive Defusion',skillKey:'actDefusion',unlock:null,
     client:{name:'Zoe',av:'Z',ctx:"Zoe is 25. She is completely fused with the thought that she is a fraud and treats it as plain fact."},
     opener:"I'm a fraud. Everyone's going to work it out eventually. It's not a feeling, it's just true — I don't belong in that job.",
     sys:"You are Zoe, 25, fused with the belief that you are a fraud. 2-3 sentences. If the student helps you notice it as a thought you are having rather than a fact, you get a flicker of distance and become curious. If they argue that it is not true or reassure you about your abilities, you defend the belief harder. Stay in character.",
     learn:{explain:"Defusion means stepping back from a thought so you can see it rather than see through it. You do not argue with the thought or try to replace it. You change the relationship to it — from this is true to I am having the thought that this is true.",ex:"Client: 'I'm a fraud, it's just true.' You: 'I am not going to argue with it. I am curious about something — notice the difference between I am a fraud and I am having the thought that I am a fraud. What shifts when you say the second one?'",phrases:["Notice you are having the thought that...","How long has your mind been telling you that one?","What happens if you thank your mind for that thought?"]},
     turns:4,pts:60},
    {id:'ac2',title:"The struggle with feeling",difficulty:'intermediate',skill:'Acceptance and Willingness',skillKey:'actAcceptance',unlock:'ac1',
     client:{name:'Owen',av:'O',ctx:"Owen is 36. He has spent years fighting his anxiety and every strategy has cost him more than it gave."},
     opener:"I've tried everything to get rid of this anxiety. Breathing, apps, avoiding stuff, drinking. Nothing works for long. I just need it gone.",
     sys:"You are Owen, 36, exhausted from fighting anxiety. 2-3 sentences. If the student helps you notice the cost of the struggle itself rather than offering another technique, you go quiet and thoughtful. If they suggest another coping strategy, you say you have tried that too and become more frustrated. Stay in character.",
     learn:{explain:"Acceptance in ACT means dropping the struggle with a feeling, not liking it. The client has usually been fighting for years. Noticing what the fight has cost — the life narrowed around it — opens the possibility of a different relationship.",ex:"Client: 'I just need it gone.' You: 'You have worked incredibly hard at getting rid of it. Can I ask a hard question — what has all that fighting cost you? What has your life had to shrink around?'",phrases:["What has the struggle itself cost you?","What would you be doing if the fight took less of your day?","What if the problem is not the feeling but the war with it?"]},
     turns:5,pts:80},
    {id:'ac3',title:"What actually matters",difficulty:'intermediate',skill:'Values Clarification',skillKey:'actValues',unlock:'ac2',
     client:{name:'Bea',av:'B',ctx:"Bea is 33. She is living entirely by other people's expectations and has lost track of what she actually cares about."},
     opener:"I should be further along by now. Everyone else has the house, the career, all of it. I'm just behind on everything.",
     sys:"You are Bea, 33, driven by shoulds and comparison. 2-3 sentences. If the student helps you separate what you want from what you think you should want, you find something genuine and it surprises you. If they reassure you that you are doing fine, you keep listing shoulds. Stay in character.",
     learn:{explain:"Values are directions you want to move in, not goals you tick off. Many clients arrive full of shoulds absorbed from others. The work is separating what they genuinely care about from what they have been told to care about.",ex:"Client: 'I should be further along.' You: 'That word should is doing a lot of work. If nobody was watching and nobody would ever know — what would you actually want your life to be about?'",phrases:["Who told you it should look like that?","If nobody was watching, what would matter to you?","What kind of person do you want to be in this, regardless of outcome?"]},
     turns:5,pts:80},
    {id:'ac4',title:"Coming back to now",difficulty:'advanced',skill:'Present Moment Contact',skillKey:'actPresent',unlock:'ac3',
     client:{name:'Rob',av:'R',ctx:"Rob is 44. He lives almost entirely in rehearsed futures and rewritten pasts, rarely present in the room."},
     opener:"I keep going over that conversation from last month. And then I start on next week's meeting and how badly that'll go. I'm never actually anywhere.",
     sys:"You are Rob, 44, caught between past rumination and future rehearsal. 2-3 sentences. If the student gently brings you into the present moment in the room rather than analysing the pattern, you notice something real and settle slightly. If they analyse or explain mindfulness at you, you drift back into the future. Stay in character.",
     learn:{explain:"Present moment contact is the ability to be here rather than in a rehearsed future or replayed past. In session it is done live — noticing what is happening in the room right now — rather than by explaining mindfulness as a concept.",ex:"Client: 'I'm never actually anywhere.' You: 'Can we try something small right now? Just for a moment, what do you notice in your body as you sit here? Not last month, not next week — just now.'",phrases:["What is happening for you right now, in this moment?","Can we pause there and just notice what is here?","What do you notice in your body as you say that?"]},
     turns:5,pts:100}
  ],
  existential: [
    {id:'ex1',title:"What is any of it for",difficulty:'intermediate',skill:'Working with Meaning',skillKey:'exMeaning',unlock:null,
     client:{name:'Alan',av:'A',ctx:"Alan is 59. He retired six months ago and his sense of purpose left with the job."},
     opener:"Thirty-four years I did that job. Now I get up and there's nothing. What's the point of any of it, really? You work your whole life and then what.",
     sys:"You are Alan, 59, facing a loss of meaning after retirement. 2-3 sentences. If the student stays with the question rather than answering it and explores what gave the work meaning, you go deeper and become reflective. If they suggest hobbies or volunteering, you become flat and dismissive. Stay in character.",
     learn:{explain:"Existential work does not answer the question of meaning for the client — it stays with them while they face it. The temptation is to fill the void with suggestions. Staying with the question is what allows the person to find their own answer.",ex:"Client: 'What's the point of any of it?' You: 'That is a real question, not a symptom, and I do not want to rush past it. What was it about those years that made them feel like they counted?'",phrases:["That is a real question. Let's stay with it.","What has given your life a sense of it counting before?","What would need to be true for a day to feel worth having?"]},
     turns:5,pts:80},
    {id:'ex2',title:"The weight of choosing",difficulty:'intermediate',skill:'Freedom and Responsibility',skillKey:'exFreedom',unlock:'ex1',
     client:{name:'Yusuf',av:'Y',ctx:"Yusuf is 28. He describes his life as something that happened to him, with every outcome caused by circumstance."},
     opener:"It's not like I chose any of this. The course was picked for me, the job was the only one going, the relationship just sort of happened. That's how it goes.",
     sys:"You are Yusuf, 28, describing life as entirely determined by circumstance. 2-3 sentences. If the student gently surfaces the choices that were present without blaming you, you feel uncomfortable but start to recognise your own part. If they either agree life is out of your hands or tell you to take responsibility bluntly, you defend the passive account. Stay in character.",
     learn:{explain:"Existential freedom means we are always choosing, including when we choose not to choose. This is confronting, so it must be offered with warmth. Done harshly it becomes blame; done well it restores a sense of agency.",ex:"Client: 'It's not like I chose any of it.' You: 'I hear how much of it felt decided for you. And I am also noticing — there was a moment where you could have said no to that job, and something in you said yes. What was that something?'",phrases:["What part of that was yours, even a small part?","What were you choosing when you chose not to decide?","What would it mean if some of this was yours to shape?"]},
     turns:5,pts:80},
    {id:'ex3',title:"Alone in a crowded life",difficulty:'advanced',skill:'Existential Isolation',skillKey:'exIsolation',unlock:'ex2',
     client:{name:'Claire',av:'C',ctx:"Claire is 41. She is surrounded by family and colleagues and feels profoundly, fundamentally unknown."},
     opener:"I'm never alone. Husband, three kids, full office. And I've never felt so completely on my own in my life. Does that even make sense?",
     sys:"You are Claire, 41, experiencing existential isolation despite being surrounded by people. 2-3 sentences. If the student recognises this as the deep kind of aloneness rather than a social problem, you feel understood and go further. If they suggest talking to her husband or making friends, you feel more alone and say they have missed the point. Stay in character.",
     learn:{explain:"Existential isolation is not loneliness. It is the unbridgeable gap between one consciousness and another — nobody can fully know your experience. It cannot be solved by more company. Being met in it is itself the relief.",ex:"Client: 'I'm never alone but I've never felt so alone.' You: 'That makes complete sense to me. This is not about the number of people in the room. This is the kind of alone where nobody can quite get inside your experience with you.'",phrases:["This sounds like a different kind of alone.","What would it take for someone to really know you?","I notice you are describing something that more company would not fix."]},
     turns:5,pts:100},
    {id:'ex4',title:"The thing nobody names",difficulty:'advanced',skill:'Mortality and Finitude',skillKey:'exMortality',unlock:'ex3',
     client:{name:'Margaret',av:'M',ctx:"Margaret is 68. She has had a health scare and everyone around her keeps changing the subject when she raises it."},
     opener:"Nobody wants to talk about it. My daughter changes the subject. But I've been thinking about dying quite a lot since the scare, and I've nowhere to put it.",
     sys:"You are Margaret, 68, wanting to talk about mortality while everyone deflects. 2-3 sentences. If the student stays steady and lets you talk about death without flinching or reassuring, you are relieved and go deeper. If they reassure you about medical outcomes or change direction, you note that they are doing what everyone else does. Stay in character.",
     learn:{explain:"Facing mortality with a client requires the counsellor to tolerate their own discomfort. The instinct is to reassure. What the client usually needs is one person who will not flinch — the willingness to stay is the intervention.",ex:"Client: 'Nobody wants to talk about it.' You: 'I will talk about it with you. I am not going to change the subject. What has been on your mind about it?'",phrases:["I am not going to change the subject.","Tell me what you have been thinking about it.","What is it like to have nowhere to put those thoughts?"]},
     turns:5,pts:100}
  ],
  ifs: [
    {id:'if1',title:"The part that has to be good",difficulty:'beginner',skill:'Noticing Parts',skillKey:'ifsParts',unlock:null,
     client:{name:'Rowan',av:'R',ctx:"Rowan is 34 and was adopted as a baby. He describes himself as the easy one who never caused his parents any trouble."},
     opener:"I've never really given my parents any grief. I was the easy one, the good one. That's just who I am, I suppose. A people pleaser.",
     sys:"You are Rowan, 34, adopted as a baby, completely identified with being easy and good. 2-3 sentences. If the student gently offers parts language - treating the people-pleasing as a part of you rather than all of you - you try it on, find it strange, and notice something you had not seen. If they agree that this is simply your personality, or dig straight into your childhood, you stay flat and keep describing yourself as just being like that. Stay in character.",
     learn:{explain:"IFS treats the mind as made of parts, with a calm core Self underneath. The first move is simply separating the person from the part. Rather than saying someone is a people pleaser, you say a part of them works very hard to be easy. That small shift creates room to get curious.",ex:"Client: 'I'm a people pleaser, that's just me.' You: 'I wonder if it's all of you, or a part of you. Sounds like there's a part that works incredibly hard to be easy. How long has that part been on duty?'",phrases:["It sounds like there's a part of you that...","Is that all of you, or a part of you?","How long has that part been doing that job?"]},
     turns:4,pts:60},
    {id:'if2',title:"The part that leaves first",difficulty:'intermediate',skill:'Unblending',skillKey:'ifsUnblending',unlock:'if1',
     client:{name:'Mei',av:'M',ctx:"Mei is 29 and was adopted from overseas as a toddler. She ends relationships before the other person can end them."},
     opener:"I always finish it first. Always. It's not some big wound, it's just smarter, isn't it? Why sit around waiting for someone to work out you're not worth keeping.",
     sys:"You are Mei, 29, adopted from overseas as a toddler, completely blended with a part that ends relationships pre-emptively - you speak as that part, not about it. 2-3 sentences. If the student helps you step back and asks how you feel toward that part, you get a flicker of separation and soften. If they challenge the belief, reassure you that you are worth keeping, or point out the pattern, the part digs in and argues. Stay in character.",
     learn:{explain:"Blended means a part has taken the driving seat and the person speaks as it. Unblending creates a little space so the calm Self can look at the part rather than through it. The key question is how do you feel toward that part, because the answer tells you whether Self is present.",ex:"Client: 'It's just smarter to leave first.' You: 'That part has a strong case. Can we see if you can step back from it for a second? As you notice that part, how do you feel toward it?'",phrases:["As you notice that part, how do you feel toward it?","Could you ask it to give you a bit of room?","What does that part want you to know?"]},
     turns:5,pts:80},
    {id:'if3',title:"Asking the guard's permission",difficulty:'intermediate',skill:'Befriending Protectors',skillKey:'ifsProtectors',unlock:'if2',
     client:{name:'Dean',av:'D',ctx:"Dean is 41 and was adopted at four after time in care. Any mention of his birth mother meets a hard wall of anger."},
     opener:"I don't want to get into her. There's no point going over it. She made her choice, I turned out fine without her, so let's leave that one alone.",
     sys:"You are Dean, 41, adopted at four from care, with a fiercely angry protector guarding anything about your birth mother. 2-3 sentences. If the student respects the protector, gets curious about what it does for you and what it fears would happen, it relaxes slightly and lets something through. If they push toward your birth mother, suggest you need to process it, or treat the anger as the problem, you get harder and shut the conversation down. Stay in character.",
     learn:{explain:"Protectors keep vulnerable parts out of reach, and in IFS they are never the enemy. You get to know a protector before going anywhere near what it guards, and you ask its permission. Pushing past it confirms exactly what it fears and it will double down.",ex:"Client: 'Leave it alone.' You: 'I'm not going to push past that. I'd rather get to know the part that's standing in the way. What's it worried would happen if we went there?'",phrases:["I'm not going to go around that part.","What is it afraid would happen if we did?","What job has it been doing for you?"]},
     turns:5,pts:80},
    {id:'if4',title:"The young one who waited",difficulty:'advanced',skill:'Self-Energy with Exiles',skillKey:'ifsExiles',unlock:'if3',
     client:{name:'Priya',av:'P',ctx:"Priya is 37, was adopted transracially as an infant, and has recently had her first child. Holding her daughter has stirred something very young."},
     opener:"Since she was born I keep... when I hold her I think, she was this small. I was this small. *long pause* And someone put me down and walked away. Sorry. I don't know where that came from.",
     sys:"You are Priya, 37, adopted transracially as an infant, recently a mother, with a very young exiled part surfacing. 2-3 sentences, sometimes halting. If the student stays calm and steady, does not rush to reassure you, and helps you turn toward that young part with warmth, you can stay with it and something moves. If they reassure you that your birth mother probably loved you, explain relinquishment, or move to problem-solving, the young part withdraws and you go polite and distant. Stay in character.",
     learn:{explain:"Exiles are young parts carrying pain that got locked away. They do not need fixing or explaining, they need to be witnessed by the person's own calm Self. Your job is to hold steady enough that the client can turn toward that part rather than away, and to resist the pull to reassure.",ex:"Client: 'Someone put me down and walked away.' You: 'Nothing about that needs an apology. There's a very young part of you right there. Can you let her know you can feel her? See what she needs you to know.'",phrases:["Can we stay with her a moment?","Let her know you can feel her.","What does that young part want you to understand?"]},
     turns:5,pts:100}
  ],
  somatic: [
    {id:'se1',title:"Finding the felt sense",difficulty:'beginner',skill:'Tracking Sensation',skillKey:'seFeltSense',unlock:null,
     client:{name:'Gordon',av:'G',ctx:"Gordon is 48. He describes his anxiety entirely in thoughts and theories and has little sense of his body."},
     opener:"I've analysed this to death. I know exactly why I'm anxious, I could write you an essay on it. Knowing hasn't changed a thing though.",
     sys:"You are Gordon, 48, highly intellectual and disconnected from your body. 2-3 sentences. If the student patiently invites you to notice a physical sensation right now and stays with it without explaining, you find something vague at first then more specific, and it surprises you. If they engage with your analysis, explain the nervous system, or ask how you feel emotionally, you return to theorising. Stay in character.",
     learn:{explain:"Somatic Experiencing starts with sensation rather than story. The felt sense is the raw physical experience underneath the words, and clients who live in their heads often need slow, specific invitations to find it. Sensation words are things like tight, warm, buzzing, heavy.",ex:"Client: 'I could write you an essay on it.' You: 'I don't doubt it. Let's try something different. As you sit here now, is there anywhere in your body you notice anything at all, even something small?'",phrases:["What do you notice in your body as you say that?","Is there a texture or temperature to it?","Take your time. Nothing has to happen."]},
     turns:4,pts:60},
    {id:'se2',title:"A drop at a time",difficulty:'intermediate',skill:'Titration',skillKey:'seTitration',unlock:'se1',
     client:{name:'Tara',av:'T',ctx:"Tara is 33 and was adopted at birth. She has recently started searching for her birth mother and floods when she talks about it."},
     opener:"I found a name. Forty years of nothing and now there's a name and I can't stop, I've been up till three every night, there's so much and I need to get through all of it —",
     sys:"You are Tara, 33, adopted at birth, flooding with activation about a birth family search. 2-3 sentences, fast and tumbling if unchecked. If the student slows you right down and helps you take one small piece at a time while staying with your body, you settle and something lands properly. If they follow your pace, ask for more of the story, or ask how you feel about your birth mother, you escalate and become more overwhelmed. Stay in character.",
     learn:{explain:"Titration means working with a drop of the material at a time rather than the whole flood. Too much activation at once overwhelms the nervous system and nothing gets processed. Slowing down is the intervention, even when the client is pushing to go faster.",ex:"Client: 'There's so much and I need to get through all of it.' You: 'I can feel how much there is. I want to go slower, not because it doesn't matter but because it does. Can we take just one piece? And check what happens in your body as we do.'",phrases:["Let's take just one piece of that.","Can we slow this right down?","That's plenty for now. What happens inside as we pause?"]},
     turns:5,pts:80},
    {id:'se3',title:"Moving between",difficulty:'intermediate',skill:'Pendulation',skillKey:'sePendulation',unlock:'se2',
     client:{name:'Bridget',av:'B',ctx:"Bridget is 45. When distress arrives she is convinced it will swallow her, so she braces against it constantly."},
     opener:"If I let myself actually feel it, I'll never get back. That's what it feels like. Like there's no bottom to it, so I just hold on and don't look.",
     sys:"You are Bridget, 45, braced against her own distress and afraid it is bottomless. 2-3 sentences. If the student helps you move back and forth between the difficult sensation and somewhere neutral or steadier in your body, you discover it is not bottomless and relax slightly. If they encourage you to go into the feeling fully, or only reassure you, you brace harder. Stay in character.",
     learn:{explain:"Pendulation means moving between activation and settling rather than staying in either. The nervous system discharges through that rhythm. When a client fears a feeling is bottomless, experiencing the swing back is what proves otherwise.",ex:"Client: 'There's no bottom to it.' You: 'Let's not go all the way in. Notice that tightness for a moment, then find somewhere in your body that feels even slightly more settled. Go back and forth for me.'",phrases:["Is there anywhere that feels a bit more neutral?","Let's go back to the steadier place for a moment.","Notice what happens as you move between the two."]},
     turns:5,pts:80},
    {id:'se4',title:"Letting it finish",difficulty:'advanced',skill:'Completion and Discharge',skillKey:'seCompletion',unlock:'se3',
     client:{name:'Callum',av:'C',ctx:"Callum is 39. Describing a car accident, he notices his arms want to do something and immediately stops himself."},
     opener:"My arms went to... *stops* sorry, that's stupid. It's like they wanted to push. But I didn't do anything at the time, I just froze. I've always felt sick about that.",
     sys:"You are Callum, 39, noticing an incomplete defensive impulse and shutting it down with shame. 2-3 sentences. If the student treats the impulse as important, slows it down and lets it complete in its own time without forcing, something releases and you feel different. If they reassure you that freezing is normal, explain the freeze response, or ask you to act it out quickly, the impulse disappears and you go flat. Stay in character.",
     learn:{explain:"When a defensive response is interrupted, the impulse stays in the body unfinished. Letting it complete slowly, as movement or sensation, allows the charge to discharge. This is not acting it out dramatically. It is giving a small movement the time it never had.",ex:"Client: 'It's like they wanted to push.' You: 'That's not stupid at all, that's important. Could we let your arms do that very slowly, in their own time? No need to finish it. Just notice what they want.'",phrases:["Let's let that movement happen slowly.","What do your arms want to do?","Stay with that. No rush to finish it."]},
     turns:5,pts:100}
  ],
  sensorimotor: [
    {id:'sm1',title:"Naming what you notice",difficulty:'beginner',skill:'Contact Statements',skillKey:'smContact',unlock:null,
     client:{name:'Hana',av:'H',ctx:"Hana is 31. She talks steadily about a difficult week while her shoulders climb and her hands grip the chair."},
     opener:"It's been a full week, but I'm managing. Work's fine, home's fine. I don't really have anything dramatic to report, honestly.",
     sys:"You are Hana, 31, saying everything is fine while your body says otherwise. 2-3 sentences. If the student names what they observe in your body without interpreting it, you pause, notice it yourself, and something more honest comes out. If they ask whether you are really fine, interpret your body language for you, or accept the surface account, you carry on reporting that things are fine. Stay in character.",
     learn:{explain:"A contact statement names what you observe without interpreting it. It is the foundation of Sensorimotor work because it brings the client's attention to present experience rather than the story. Describe, do not diagnose.",ex:"Client: 'Work's fine, home's fine.' You: 'I notice your shoulders came up as you said that.' Not: 'You seem tense, so something must be wrong.'",phrases:["I notice your shoulders just lifted.","Something happened there as you said that.","Your hands tightened just then."]},
     turns:4,pts:60},
    {id:'sm2',title:"Tracking in the moment",difficulty:'intermediate',skill:'Tracking Present Experience',skillKey:'smTracking',unlock:'sm1',
     client:{name:'Ruth',av:'R',ctx:"Ruth is 52. She recounts events in detail but is never actually present in the room while she does it."},
     opener:"So then he said what he said, and I did what I always do, which is nothing, and then the whole evening went the way it always goes. Same as ever.",
     sys:"You are Ruth, 52, recounting events from a distance and not present in the room. 2-3 sentences. If the student interrupts the narrative gently and directs you to what is happening in your body right now as you tell it, you arrive in the room and notice something live. If they follow the story, ask what happened next, or ask how it made you feel, you carry on narrating from a distance. Stay in character.",
     learn:{explain:"Tracking means following the client's present-moment experience rather than the content of the story. In Sensorimotor work the story is the doorway, not the destination. The question is always what is happening now, as they tell it.",ex:"Client: 'Same as ever.' You: 'Can I stop you there? As you were telling me that just now, something shifted in your breathing. What's happening right now, as you say it?'",phrases:["Can I stop you there for a second?","What is happening right now, as you tell me?","Let's stay with what just happened in your body."]},
     turns:5,pts:80},
    {id:'sm3',title:"Something to stand on",difficulty:'intermediate',skill:'Somatic Resources',skillKey:'smResources',unlock:'sm2',
     client:{name:'Theo',av:'T',ctx:"Theo is 27 and was adopted at three. He says he has never felt settled anywhere and describes himself as permanently unsteady."},
     opener:"I've never felt settled. Not in my family, not in any house I've lived in, not in my own skin really. There's no ground under me, there never has been.",
     sys:"You are Theo, 27, adopted at three, describing a lifelong lack of groundedness. 2-3 sentences. If the student helps you find something physical that gives even a little steadiness right now - feet on the floor, back against the chair, a grounding posture - you find it, are surprised by it, and stay with it. If they reassure you that you belong, talk about your adoptive family, or move to the history too quickly, you dismiss it and restate that there is no ground. Stay in character.",
     learn:{explain:"A somatic resource is something in the body that reliably brings steadiness. Feet on the floor, a straighter spine, contact with the chair. For someone who has never felt settled, finding a physical experience of ground is more convincing than being told they belong.",ex:"Client: 'There's no ground under me.' You: 'Could we test that for a second? Press your feet into the floor and notice what happens. Not what you think about it, just what you feel.'",phrases:["Press your feet into the floor and notice.","Where in your body is there even a little steadiness?","Stay with that. What happens as you do?"]},
     turns:5,pts:80},
    {id:'sm4',title:"The movement that never happened",difficulty:'advanced',skill:'Boundary and Impulse',skillKey:'smBoundary',unlock:'sm3',
     client:{name:'Naomi',av:'N',ctx:"Naomi is 36. She cannot say no to anyone and her body collapses inward whenever she talks about it."},
     opener:"I just go along with things. Even when everything in me is screaming no, I hear myself saying yes. *shoulders curling in* I don't know how to do it any other way.",
     sys:"You are Naomi, 36, unable to say no, with a body that collapses inward. 2-3 sentences. If the student notices the collapse and helps you explore a physical boundary - a hand pushing out, sitting taller, a small no in the body - you find it difficult then powerful. If they suggest assertiveness techniques, role-play the conversation, or explore why you are like this, your body stays collapsed and nothing shifts. Stay in character.",
     learn:{explain:"Boundaries in Sensorimotor work are physical before they are verbal. A person who cannot say no often has a body that collapses before words are reached. Finding the movement first, a hand pushing out or a spine straightening, builds the boundary from the body up.",ex:"Client: 'I hear myself saying yes.' You: 'I notice your shoulders curled in as you said that. What if we tried the opposite? Push your hand out against mine, slowly, and see what happens.'",phrases:["What would your body do if it could say no?","Try pushing your hand out, slowly.","Notice what happens as you sit a little taller."]},
     turns:5,pts:100}
  ],
  relational: [
    {id:'rl1',title:"When the frame gets tested",difficulty:'beginner',skill:'Holding the Frame',skillKey:'relFrame',unlock:null,
     client:{name:'Fionn',av:'F',ctx:"Fionn is 30 and was adopted as an infant. He asks to move sessions, arrives early, and messages between appointments."},
     opener:"I know it's not my usual time but you'd be able to fit me in Thursday, wouldn't you? And I sent you that message on the weekend, did you get it? Sorry, I know I'm probably a pain.",
     sys:"You are Fionn, 30, adopted as an infant, testing whether the counsellor will bend or disappear. 2-3 sentences. If the student holds the boundary warmly and explains that the consistency is for you rather than against you, you are surprised, slightly relieved, and admit what you were testing for. If they bend the frame to be kind, or hold it coldly, you push harder or apologise and withdraw. Stay in character.",
     learn:{explain:"In attachment-focused work the frame is the intervention. A client who expects people to either abandon them or have no limits is testing which one you are. A boundary held warmly is different from a boundary held coldly, and different again from no boundary at all.",ex:"Client: 'You'd fit me in Thursday, wouldn't you?' You: 'I'll keep our time as it is, and I want to say why. You being able to rely on that time is part of what we're doing here. I'm not going anywhere between now and then.'",phrases:["Our time stays where it is, and here's why that matters.","I'm not going anywhere between now and then.","You can count on this being the same next week."]},
     turns:4,pts:60},
    {id:'rl2',title:"The rupture you caused",difficulty:'intermediate',skill:'Rupture and Repair',skillKey:'relRupture',unlock:'rl1',
     client:{name:'Simone',av:'S',ctx:"Simone is 38 and was adopted at birth. You rescheduled last week's session. She has been polite and distant ever since."},
     opener:"No, it was fine. Honestly. These things happen, you must be busy. *pause* Anyway. What did you want to talk about today?",
     sys:"You are Simone, 38, adopted at birth, quietly hurt by a rescheduled session and covering it with politeness. 2-3 sentences. If the student names the rupture themselves, owns their part without over-apologising, and invites your honest reaction, you gradually admit what it stirred. If they accept your reassurance that it was fine, or apologise excessively, you stay pleasant and remote for the rest of the session. Stay in character.",
     learn:{explain:"Ruptures are not failures, they are the material. What repairs them is the counsellor naming it first, owning their part plainly, and being able to hear the client's anger without collapsing. For someone who expects relationships to break and stay broken, a repaired rupture teaches more than a smooth session.",ex:"Client: 'It was fine, honestly.' You: 'I want to come back to it anyway. I changed our time at short notice, and I imagine that landed somewhere. I'd rather hear how it actually was than let it sit.'",phrases:["I want to come back to what happened last week.","I changed the arrangement, and I imagine that landed somewhere.","You can be annoyed with me. It won't damage this."]},
     turns:5,pts:80},
    {id:'rl3',title:"Talking about us",difficulty:'intermediate',skill:'Immediacy',skillKey:'relImmediacy',unlock:'rl2',
     client:{name:'Ravi',av:'R',ctx:"Ravi is 44. He describes constantly managing other people's opinions of him, and does exactly that with you in the room."},
     opener:"Am I doing this right? I feel like I'm not giving you much to work with. Tell me if I'm being difficult and I'll change tack.",
     sys:"You are Ravi, 44, managing the counsellor's opinion of you exactly as you do with everyone. 2-3 sentences. If the student uses immediacy - naming what is happening between the two of you right now, warmly and without accusation - you go quiet, recognise it, and something real emerges. If they reassure you that you are doing fine, or discuss your pattern in the abstract, you carry on performing. Stay in character.",
     learn:{explain:"Immediacy means naming what is happening between you and the client in the present moment. The pattern the client describes outside the room is usually alive inside it, and catching it live is far more powerful than discussing it in the abstract.",ex:"Client: 'Am I doing this right?' You: 'I notice you're checking with me how you're coming across, which is exactly what you described doing with everyone else. Can we look at what's happening between us right now?'",phrases:["I notice something happening between us just now.","That thing you described doing with others - I think it just happened here.","What is it like to be sitting with me right now?"]},
     turns:5,pts:80},
    {id:'rl4',title:"Anticipating the ending",difficulty:'advanced',skill:'Working with Endings',skillKey:'relEndings',unlock:'rl3',
     client:{name:'Cassie',av:'C',ctx:"Cassie is 26 and was adopted at two. With four sessions left, she has begun dismissing the work and hinting she might stop early."},
     opener:"I've been thinking I might just stop now. We've done the useful bit, haven't we? No point dragging it out to the end for the sake of it.",
     sys:"You are Cassie, 26, adopted at two, pre-emptively ending to avoid being the one who is left. 2-3 sentences. If the student names what might be underneath the wish to leave early, without arguing you out of it or taking it personally, you get closer to the truth and become emotional. If they accept the decision at face value or try to persuade you to stay, you become breezy and more certain about stopping. Stay in character.",
     learn:{explain:"Leaving first is a way of not being left. As endings approach, clients with abandonment fears often devalue the work or go early. Naming that gently, while genuinely leaving the choice with them, turns the ending itself into the most useful part of the work.",ex:"Client: 'I might just stop now.' You: 'That's yours to decide and I'll respect it. I do want to say what I notice - we're near the end, and something in you wants to get there first. I wonder what leaving early would save you from.'",phrases:["I notice this is coming up as we near the end.","What would leaving first save you from?","Endings here can be different from the ones you've had."]},
     turns:5,pts:100}
  ],
  eft: [
    {id:'ef1',title:"Underneath the anger",difficulty:'beginner',skill:'Primary and Secondary Emotion',skillKey:'eftPrimary',unlock:null,
     client:{name:'Warren',av:'W',ctx:"Warren is 50. He is furious about how his brother treated him, and the anger has not shifted in two years."},
     opener:"I'm still angry about it. Two years on and I'm still angry. He knows exactly what he did and he's never once acknowledged it.",
     sys:"You are Warren, 50, stuck in chronic anger covering hurt. 2-3 sentences. If the student honours the anger first and then gently reaches for what sits underneath it, you soften and touch the hurt. If they challenge the anger, suggest forgiveness, or ask you to be reasonable about your brother, you become more entrenched and justify it further. Stay in character.",
     learn:{explain:"EFT distinguishes primary emotion, the first true response, from secondary emotion, the reaction that covers it. Chronic anger that does not shift is usually secondary, sitting over hurt or grief. You never argue with the secondary emotion. You honour it, then reach underneath.",ex:"Client: 'He's never once acknowledged it.' You: 'The anger makes complete sense to me, and I want to stay with it. I'm also wondering what was there first, before the anger arrived. What did it feel like to not be acknowledged?'",phrases:["The anger makes sense. What was there before it?","What does the anger sit on top of?","Underneath that, what's the feeling?"]},
     turns:4,pts:60},
    {id:'ef2',title:"The empty chair",difficulty:'intermediate',skill:'Unfinished Business',skillKey:'eftChair',unlock:'ef1',
     client:{name:'Lorna',av:'L',ctx:"Lorna is 41. Her father died before she said any of what she needed to say, and she talks about him only in the third person."},
     opener:"There was so much I never said to him. And now there's no point, is there? He's gone. You can't have that conversation with someone who isn't there.",
     sys:"You are Lorna, 41, carrying unfinished business with a dead father. 2-3 sentences. If the student invites you to speak to him directly rather than about him, you resist at first then find it and become emotional. If they explain the empty chair technique at length, push too quickly, or keep discussing him in the third person, you stay detached and intellectual. Stay in character.",
     learn:{explain:"Unfinished business is emotion that never got expressed to the person it belongs to. Speaking to them directly, as if present, reaches feeling that talking about them cannot. Invite it simply and briefly. Over-explaining the technique makes the client self-conscious and kills it.",ex:"Client: 'You can't have that conversation.' You: 'You can here. Imagine he's in that chair for a moment. Not to resolve anything. Just say the first thing you never got to say.'",phrases:["Imagine he's in that chair. What do you say?","Say it to him rather than about him.","What's the first thing that wants to come out?"]},
     turns:5,pts:80},
    {id:'ef3',title:"The voice that never lets up",difficulty:'intermediate',skill:'Self-Critical Split',skillKey:'eftCritic',unlock:'ef2',
     client:{name:'Isaac',av:'I',ctx:"Isaac is 28. He speaks about himself with a contempt he would never direct at anyone else."},
     opener:"I messed up the presentation. Which is typical, because I'm useless under pressure and everyone can see it. I always do this.",
     sys:"You are Isaac, 28, with a harsh internal critic he treats as simple fact. 2-3 sentences. If the student separates the critical voice from you and helps you hear what it is doing and what the criticised part feels, you notice the split and something shifts. If they argue that you are not useless or offer reassurance, the critic gets louder and you list more evidence. Stay in character.",
     learn:{explain:"A self-critical split is one part of the person attacking another. EFT separates the two so the client can hear the critic as a voice rather than the truth, and can feel what the criticised part experiences. Reassurance strengthens the critic, because the client simply argues back.",ex:"Client: 'I'm useless under pressure.' You: 'I notice a voice in you that speaks about you harshly. Can we listen to it a moment? What does it say, and what happens in you when you hear it?'",phrases:["There's a voice in you that speaks harshly.","What happens in you when you hear it say that?","What does that part of you need to hear instead?"]},
     turns:5,pts:80},
    {id:'ef4',title:"Something other than shame",difficulty:'advanced',skill:'Transforming Emotion',skillKey:'eftTransform',unlock:'ef3',
     client:{name:'Delphine',av:'D',ctx:"Delphine is 35. She carries deep shame about her divorce and collapses whenever it comes up."},
     opener:"I broke my own family. That's the truth of it. Everyone says it takes two but I know what I did. *quiet* I don't deserve to have got over it.",
     sys:"You are Delphine, 35, held in maladaptive shame about a divorce. 2-3 sentences. If the student helps you access a different emotion underneath - grief for what was lost, or a flicker of protest at how you are treating yourself - the shame loosens and something warmer appears. If they argue against the shame with logic or reassure you that it takes two, you sink further into it. Stay in character.",
     learn:{explain:"In EFT, maladaptive emotion is changed by another emotion rather than by reason. Shame shifts when grief, healthy anger, or self-compassion is accessed underneath it. Arguing with shame strengthens it. Finding the emotion that can stand up to it is the work.",ex:"Client: 'I don't deserve to have got over it.' You: 'I'm not going to argue with that. I am curious about something else. When you hear yourself say you don't deserve it, is there any part of you that objects, even faintly?'",phrases:["Is there any part of you that objects to that?","What would grief say, rather than shame?","What do you feel toward that woman who was going through it?"]},
     turns:5,pts:100}
  ],
  emdr: [
    {id:'ed1',title:"Building a calm place",difficulty:'beginner',skill:'Resourcing and Preparation',skillKey:'emdrResourcing',unlock:null,
     client:{name:'Noor',av:'N',ctx:"Noor is 33. She has been referred for trauma work and has very little that reliably settles her when distress rises."},
     opener:"So when do we start the actual trauma stuff? I've read about it. I just want to get in and deal with it, that's why I'm here.",
     sys:"You are Noor, 33, impatient to start trauma processing and dismissive of preparation. 2-3 sentences. If the student builds a calm or safe place resource with you properly, asking for specific sensory detail and checking what happens in your body, you engage and are surprised it does something. If they agree to move to the trauma, or describe the calm place for you instead of drawing it out, you stay impatient and say this feels like a waste of time. Stay in character.",
     learn:{explain:"Phase 2 of EMDR is preparation, and it comes before any processing. A calm place is an internal resource the client can return to when distress rises. It only works if the client supplies the detail, in their own senses, and notices the effect in their body.",ex:"Client: 'When do we start the actual trauma stuff?' You: 'Before we go anywhere near that, I want you to have somewhere to land. Think of a place where you feel settled. What do you see there? What can you hear?'",phrases:["Before we go there, I want you to have somewhere to land.","What do you notice in your body as you picture that?","Give me the detail. What can you smell, hear, feel?"]},
     turns:4,pts:60},
    {id:'ed2',title:"Finding the touchstone",difficulty:'intermediate',skill:'Target Identification',skillKey:'emdrTarget',unlock:'ed1',
     client:{name:'Grant',av:'G',ctx:"Grant is 46. He panics in performance reviews and is sure the problem began with a manager three years ago."},
     opener:"It started with my last manager. Before her I was fine in reviews. So that's the one we need to deal with, that's where it all came from.",
     sys:"You are Grant, 46, convinced a recent event is the origin of his panic. 2-3 sentences. If the student traces the feeling backwards and asks when you first remember feeling that particular way, you pause and an earlier, much younger memory surfaces that genuinely surprises you. If they accept the recent event as the target or ask more about your manager, you stay on the manager and nothing earlier appears. Stay in character.",
     learn:{explain:"Phase 1 includes finding the touchstone memory, the earliest experience carrying the same feeling and belief. Clients usually present the most recent trigger. The question that finds the touchstone is about the feeling, not the event: when did you first feel this way?",ex:"Client: 'It started with my last manager.' You: 'That is where it got loud. I want to go further back. That feeling of being watched and found wanting, when is the first time you remember feeling it?'",phrases:["When is the first time you remember feeling that way?","Float back with that feeling. Where does it take you?","Is this feeling familiar from a long time ago?"]},
     turns:5,pts:80},
    {id:'ed3',title:"Naming the belief",difficulty:'intermediate',skill:'Negative and Positive Cognition',skillKey:'emdrCognitions',unlock:'ed2',
     client:{name:'Siobhan',av:'S',ctx:"Siobhan is 29. Asked what the memory says about her, she keeps describing the other person's behaviour instead."},
     opener:"What it says about me? It says he was out of control, that's what it says. He shouldn't have done it. Anyone would be a mess after that.",
     sys:"You are Siobhan, 29, deflecting a cognition question into blame of the other person. 2-3 sentences. If the student patiently brings it back to what the memory says about you, in the present tense, you eventually land on a self-referencing belief such as being powerless or unsafe, and it lands heavily. If they accept the statement about him, or suggest a belief for you, you keep describing his behaviour. Stay in character.",
     learn:{explain:"The negative cognition is what the memory says about the client now, in the present tense, about themselves. Not what happened, not what the other person did. Common ones are I am powerless, I am not safe, I am not good enough. The positive cognition is what they would rather believe.",ex:"Client: 'It says he was out of control.' You: 'That is true about him. I am after something harder. When you bring that memory up now, what does it say about you?'",phrases:["What does that memory say about you, now?","Put it as a sentence starting with I am.","What would you rather be able to believe about yourself?"]},
     turns:5,pts:80},
    {id:'ed4',title:"Not yet",difficulty:'advanced',skill:'Readiness and Pacing',skillKey:'emdrReadiness',unlock:'ed3',
     client:{name:'Vince',av:'V',ctx:"Vince is 52. He is in an unstable period, drinking heavily to sleep, and is pressing hard to start processing immediately."},
     opener:"I've waited long enough. I want to do the eye movement thing today. I've read all about it and I'm ready, so let's just go.",
     sys:"You are Vince, 52, pressing to start reprocessing while clearly unstable. 2-3 sentences. If the student holds a clear boundary with warmth, explains what has to be in place first and names what you would work on instead, you are frustrated then relieved to be taken seriously. If they agree to begin, or simply refuse without explaining or offering anything, you either escalate or go flat and disengage. Stay in character.",
     learn:{explain:"Readiness matters more than willingness. Reprocessing needs stability, resources and capacity to stay present. Starting without those can destabilise someone badly. Holding that line while a client pushes, without making them feel refused or pathologised, is a genuine skill.",ex:"Client: 'I want to do the eye movement thing today.' You: 'I believe you are ready to be done with this. Going in before you have things to hold onto could knock you over, and I will not do that to you. Here is what we build first.'",phrases:["I believe how ready you feel. Here is what has to be in place first.","Going in too early can set you back, and I will not risk that.","This is not a no. It is a not yet, and here is the plan."]},
     turns:5,pts:100}
  ],
  traumaInformed: [
    {id:'ti1',title:"Safety before story",difficulty:'beginner',skill:'Establishing Safety',skillKey:'tiSafety',unlock:null,
     client:{name:'Kim',av:'K',ctx:"Kim is 30. It is her first session. She is visibly on edge, watching the door, and wants to tell you everything at once."},
     opener:"Do you want me to just start from the beginning? I can tell you all of it. People usually want to hear all of it straight away.",
     sys:"You are Kim, 30, on edge in a first session and offering to disclose everything immediately. 2-3 sentences. If the student slows things down and prioritises your safety and choice over the story, you visibly relax and appreciate it. If they invite the full disclosure straight away, you start talking fast, become dysregulated and distressed. Stay in character.",
     learn:{explain:"In trauma-informed practice, safety comes before story. A client offering everything in session one is often not ready — disclosure without stability can overwhelm. Slowing down is not avoidance; it is what makes the work possible later.",ex:"Client: 'Should I start from the beginning?' You: 'You can tell me as much or as little as you want, and there is no rush at all. Before any of that — I would like us to make sure this feels like a safe enough place to be.'",phrases:["There is no rush, and you decide what to share.","Before we go into the story, how are you doing right now?","We can go at whatever pace works for you."]},
     turns:4,pts:60},
    {id:'ti2',title:"Noticing the window",difficulty:'intermediate',skill:'Window of Tolerance',skillKey:'tiWindow',unlock:'ti1',
     client:{name:'Ade',av:'A',ctx:"Ade is 37. Partway through describing an event he begins to go blank, speaking flatly and drifting."},
     opener:"So we were in the car and he... sorry. Sorry, what were we saying? I've lost it. It's gone. I do this sometimes.",
     sys:"You are Ade, 37, beginning to dissociate mid-account. 2-3 sentences, going flat and vague if pushed. If the student notices the shift and helps you come back to the present without pressing for the story, you gradually reorient and feel safer. If they ask you to continue the account or ask what happened next, you go further away and become detached. Stay in character.",
     learn:{explain:"The window of tolerance is the zone where a person can feel and think at the same time. Above it is overwhelm, below it is shutdown and dissociation. Noticing the edge and helping the client return to the present matters more than finishing the story.",ex:"Client: 'Sorry, I've lost it. It's gone.' You: 'That is alright — you went somewhere for a moment and that is a very normal thing. Let's come back here first. Can you feel your feet on the floor?'",phrases:["Let's pause the story and come back to the room.","Can you name three things you can see right now?","We do not need to go any further into that today."]},
     turns:5,pts:80},
    {id:'ti3',title:"Giving back the control",difficulty:'intermediate',skill:'Choice and Collaboration',skillKey:'tiChoice',unlock:'ti2',
     client:{name:'Nadia',av:'N',ctx:"Nadia is 26. She is highly compliant, agrees with everything you say and defers every decision to you."},
     opener:"Whatever you think is best. You're the professional. Just tell me what we should do and I'll do it.",
     sys:"You are Nadia, 26, highly compliant and deferring all decisions. 2-3 sentences. If the student consistently hands choice back to you and notices the pattern kindly, you find it uncomfortable at first then begin making small choices. If they take charge and direct the session, you comply pleasantly and stay disconnected. Stay in character.",
     learn:{explain:"Trauma often involves having choice taken away. Compliance can look like good engagement but may be a survival response. Deliberately handing back small choices — where to sit, what to talk about, when to stop — rebuilds agency inside the relationship.",ex:"Client: 'Whatever you think is best.' You: 'I could suggest something, and I notice I would rather it came from you. Even something small — would you rather start with this week, or with what brought you here?'",phrases:["What would you prefer? There is no wrong answer.","You can stop me at any point.","I would rather this came from you than from me."]},
     turns:5,pts:80},
    {id:'ti4',title:"Building resources first",difficulty:'advanced',skill:'Resourcing and Stabilisation',skillKey:'tiResourcing',unlock:'ti3',
     client:{name:'Luca',av:'L',ctx:"Luca is 34. He wants to process a traumatic memory immediately and has almost no coping resources in place."},
     opener:"I want to deal with it. Properly, all of it, today. I'm sick of it hanging over me — let's just get into it and get it over with.",
     sys:"You are Luca, 34, pushing to process trauma immediately with no stabilisation in place. 2-3 sentences. If the student holds a steady boundary warmly and works on resourcing first, you are frustrated at first then relieved. If they agree to go into the memory, you begin to escalate and become distressed. Stay in character.",
     learn:{explain:"Resourcing means building the internal and external supports a person needs before approaching traumatic material. Going in without them can retraumatise. Holding this boundary warmly, when the client is pushing, is a genuinely difficult skill.",ex:"Client: 'Let's just get into it today.' You: 'I really hear how much you want this behind you. And I would be doing you a disservice if we went in before you have things to hold onto when it gets hard. Can we build those first?'",phrases:["I want to make sure you have something to land on first.","What helps you feel steady when things get difficult?","We will get there, and I want us to get there safely."]}
    ,turns:5,pts:100}
  ]
};

// ─── EXTRA GLOSSARY TERMS FOR NEW MODALITIES ─────────────────────────────────
Object.assign(G, {
  'touchstone memory':{def:"The earliest memory carrying the same feeling and belief as the current problem.",ex:"A childhood moment found by tracing a panic feeling backwards."},
  'negative cognition':{def:"What a memory says about the person now, in the present tense, about themselves.",ex:"I am powerless. I am not safe. I am not good enough."},
  'positive cognition':{def:"What the person would rather be able to believe about themselves in relation to that memory.",ex:"I did what I could. I am safe now."},
  'calm place':{def:"An internal resource built in Phase 2, in the client's own sensory detail, to return to when distress rises.",ex:"A beach the client can see, hear and feel."},

  'rupture and repair':{def:"A break in the therapeutic relationship that is named and worked through rather than smoothed over.",ex:"Naming a late start yourself instead of letting the client say it was fine."},
  'immediacy':{def:"Naming what is happening between counsellor and client in the present moment.",ex:"'I notice you're checking how you're coming across with me right now.'"},
  'internal working model':{def:"The expectations about relationships someone formed early and carries into new ones.",ex:"Expecting that anyone close will eventually leave."},
  'primary emotion':{def:"The first, true emotional response to something, often underneath what is shown.",ex:"Hurt sitting beneath two years of anger."},
  'secondary emotion':{def:"A reaction that covers the primary emotion, often more acceptable to feel.",ex:"Anger that protects against feeling rejected."},
  'unfinished business':{def:"Emotion never expressed to the person it belongs to, often someone absent or dead.",ex:"Things a client never said to a parent before they died."},
  'self-critical split':{def:"One part of a person attacking another part, experienced as simple fact rather than a voice.",ex:"'I'm useless' said with contempt the person would never show a friend."},

  'felt sense':{def:"The raw physical experience underneath the words, described in sensation rather than emotion.",ex:"Tight, warm, buzzing, heavy, fluttery."},
  'titration':{def:"Working with a small amount of difficult material at a time so the nervous system is not overwhelmed.",ex:"Taking one piece of a story rather than the whole flood."},
  'pendulation':{def:"Moving back and forth between difficult sensation and somewhere steadier, which is how charge discharges.",ex:"Noticing the tightness, then the feet on the floor, then back."},
  'activation':{def:"The nervous system revving up. Not the same as emotion, and often felt before it is named.",ex:"Heart racing and speech speeding up while talking."},
  'contact statement':{def:"Naming what you observe without interpreting it, to bring attention to present experience.",ex:"'Your shoulders just lifted' rather than 'you seem tense'."},
  'somatic resource':{def:"Something physical that reliably brings steadiness and can be returned to.",ex:"Feet pressed into the floor, back against the chair."},

  'parts':{def:"In IFS, the sub-personalities everyone has. Not a disorder, just how minds work.",ex:"A part that pushes you to achieve, and another that wants to hide."},
  'self':{def:"The calm, curious core underneath the parts. Not a part itself, and it cannot be damaged.",ex:"The steadiness you feel when you are not caught up in a reaction."},
  'exile':{def:"A young part carrying pain that has been pushed out of awareness to keep it manageable.",ex:"The infant part of an adopted person that still feels the moment of separation."},
  'protector':{def:"A part whose job is keeping vulnerable parts out of reach, often through control, anger, or distance.",ex:"The anger that shuts down any talk of a birth parent."},
  'blended':{def:"When a part has taken over and the person speaks as it rather than about it.",ex:"'It's just smarter to leave first' is the part talking, not the whole person."},
  'unblending':{def:"Creating a little space between the person and a part so the calm Self can be present.",ex:"Asking how do you feel toward that part."},
  'relinquishment':{def:"The separation of an infant or child from their birth parent. A loss in its own right, whatever came after.",ex:"An adopted person grieving a mother they never consciously knew."},

  'unconditional positive regard':{def:"Accepting the person exactly as they are, without approving or disapproving of what they bring.",ex:"You do not have to earn the right to be listened to."},
  'congruence':{def:"Being genuine — your outward manner matches what is actually going on inside you.",ex:"Saying 'I notice I want to give you an answer' rather than hiding behind technique."},
  'automatic thought':{def:"A fast, barely noticed thought that flashes through the mind just before a strong feeling.",ex:"'I'm going to make a fool of myself' arriving a second before panic."},
  'behavioural activation':{def:"Doing small achievable things to lift mood, rather than waiting for motivation to arrive first.",ex:"Action comes before energy, not after it."},
  'miracle question':{def:"Asking the client to describe, in small concrete detail, what life would look like if the problem were suddenly gone.",ex:"'What is the first tiny thing you would notice?'"},
  'scaling question':{def:"Using a one to ten scale to turn all-or-nothing thinking into small measurable steps.",ex:"'What stops it being a four rather than a six?'"},
  'exception':{def:"A time when the problem was absent or milder — evidence of what already works.",ex:"'Was there a morning that was even slightly easier?'"},
  'externalising':{def:"Talking about the problem as something separate from the person, rather than as who they are.",ex:"Not 'you are anxious' but 'the anxiety visits you'."},
  'unique outcome':{def:"A moment in someone's life that the problem story cannot explain.",ex:"A 'total failure' who nonetheless stayed in a job four years."},
  're-authoring':{def:"Building up an alternative story until it is strong enough to hold weight.",ex:"Asking about history and values so an exception stops feeling like a fluke."},
  'defusion':{def:"Stepping back from a thought so you can see it rather than see through it.",ex:"'I am having the thought that I am a fraud' instead of 'I am a fraud'."},
  'acceptance':{def:"Dropping the struggle with a difficult feeling — which is not the same as liking it.",ex:"Noticing what years of fighting anxiety has cost."},
  'values':{def:"Directions a person wants to move in, as opposed to goals that get ticked off.",ex:"Being a present parent is a value; a holiday is a goal."},
  'window of tolerance':{def:"The zone where a person can feel and think at the same time. Above it is overwhelm, below it is shutdown.",ex:"Noticing a client go flat and vague, and pausing the story."},
  'resourcing':{def:"Building the supports and coping strategies a person needs before approaching traumatic material.",ex:"Knowing what helps you feel steady before going anywhere difficult."},
  'dissociation':{def:"Disconnecting from the present moment — going blank, drifting, or feeling unreal.",ex:"'Sorry, what were we saying? I lost it.'"},
  'existential isolation':{def:"The unbridgeable gap between one person's inner experience and another's. Not the same as loneliness.",ex:"Feeling unknown in a house full of family."}
});

// ─── MODALITIES ───────────────────────────────────────────────────────────────
const MODALITIES = [
  {id:'micro',icon:'🎯',name:'Core Microskills',desc:'The foundations — reflecting, paraphrasing, questioning, summarising.',skillKeys:['reflecting','paraphrasing','openQuestions','summarising','confrontation']},
  {id:'personCentred',icon:'🌱',name:'Person-Centred',desc:'Rogers\u2019 core conditions — empathy, congruence, positive regard.',skillKeys:['pcUPR','pcCongruence','pcEmpathy','pcPresence']},
  {id:'mi',icon:'🧭',name:'Motivational Interviewing',desc:'OARS, change talk, and working with ambivalence.',skillKeys:['oarsBasic','resistance','discrepancy','culturalMI','changeTalk','enabling']},
  {id:'cbt',icon:'🧩',name:'CBT',desc:'Thoughts, evidence, behaviour and collaborative tasks.',skillKeys:['cbtThoughts','cbtEvidence','cbtBehavioural','cbtHomework']},
  {id:'solutionFocused',icon:'🔑',name:'Solution-Focused',desc:'Exceptions, scaling, and building workable goals.',skillKeys:['sfExceptions','sfMiracle','sfScaling','sfGoals']},
  {id:'psychodynamic',icon:'🌊',name:'Psychodynamic',desc:'Defences, transference and unconscious patterns.',skillKeys:['pdDefence','pdPatterns','pdTransference','pdConnections','pdUnsaid']},
  {id:'narrative',icon:'📖',name:'Narrative Therapy',desc:'Externalising the problem and re-authoring the story.',skillKeys:['nrExternalising','nrUnique','nrReAuthoring','nrWitnessing']},
  {id:'act',icon:'🍃',name:'ACT',desc:'Defusion, acceptance, values and present-moment contact.',skillKeys:['actDefusion','actAcceptance','actValues','actPresent']},
  {id:'ifs',icon:'🪞',name:'Internal Family Systems',desc:'Parts, protectors and Self. Scenarios focus on adopted clients.',note:1,skillKeys:['ifsParts','ifsUnblending','ifsProtectors','ifsExiles']},
  {id:'somatic',icon:'🌀',name:'Somatic Experiencing',desc:'Felt sense, titration, pendulation and completing what the body started.',note:1,skillKeys:['seFeltSense','seTitration','sePendulation','seCompletion']},
  {id:'sensorimotor',icon:'🧘',name:'Sensorimotor Psychotherapy',desc:'Contact statements, tracking the body, resources and boundaries.',note:1,skillKeys:['smContact','smTracking','smResources','smBoundary']},
  {id:'emdr',icon:'👁️',name:'EMDR (Preparation & Assessment)',desc:'Phases 1 and 2 only. Resourcing, target identification and cognitions.',note:3,skillKeys:['emdrResourcing','emdrTarget','emdrCognitions','emdrReadiness']},
  {id:'relational',icon:'🤝',name:'Relational / Attachment-Focused',desc:'The alliance itself is the intervention. Frame, rupture, repair and endings.',note:1,skillKeys:['relFrame','relRupture','relImmediacy','relEndings']},
  {id:'eft',icon:'💧',name:'Emotion-Focused (EFT)',desc:'Primary and secondary emotion, chair work, and transforming shame.',skillKeys:['eftPrimary','eftChair','eftCritic','eftTransform']},
  {id:'existential',icon:'🕯️',name:'Existential',desc:'Meaning, freedom, isolation and mortality.',skillKeys:['exMeaning','exFreedom','exIsolation','exMortality']},
  {id:'traumaInformed',icon:'🛡️',name:'Trauma-Informed',desc:'Safety first, pacing, choice and stabilisation.',note:2,skillKeys:['tiSafety','tiWindow','tiChoice','tiResourcing']}
];

const SN = {
  reflecting:'Reflecting Feelings',paraphrasing:'Paraphrasing',openQuestions:'Open Questions',summarising:'Summarising',confrontation:'Empathic Confrontation',
  oarsBasic:'OARS Basics',resistance:'Rolling with Resistance',discrepancy:'Developing Discrepancy',culturalMI:'Cultural MI (Session 1)',changeTalk:'Change Talk (Session 2)',enabling:'MI — Ambivalence',
  pdDefence:'Defence Mechanisms',pdPatterns:'Unconscious Patterns',pdTransference:'Transference',pdConnections:'Making Connections',pdUnsaid:'Sitting with the Unsaid',
  pcUPR:'Unconditional Positive Regard',pcCongruence:'Congruence',pcEmpathy:'Empathic Understanding',pcPresence:'Therapeutic Presence',
  cbtThoughts:'Identifying Automatic Thoughts',cbtEvidence:'Examining the Evidence',cbtBehavioural:'Behavioural Activation',cbtHomework:'Collaborative Homework',
  sfExceptions:'Exception Finding',sfMiracle:'The Miracle Question',sfScaling:'Scaling Questions',sfGoals:'Goal Construction',
  nrExternalising:'Externalising',nrUnique:'Unique Outcomes',nrReAuthoring:'Re-authoring',nrWitnessing:'Witnessing and Re-membering',
  actDefusion:'Cognitive Defusion',actAcceptance:'Acceptance and Willingness',actValues:'Values Clarification',actPresent:'Present Moment Contact',
  emdrResourcing:'Resourcing and Preparation',emdrTarget:'Target Identification',emdrCognitions:'Negative and Positive Cognition',emdrReadiness:'Readiness and Pacing',
  relFrame:'Holding the Frame',relRupture:'Rupture and Repair',relImmediacy:'Immediacy',relEndings:'Working with Endings',
  eftPrimary:'Primary and Secondary Emotion',eftChair:'Unfinished Business',eftCritic:'Self-Critical Split',eftTransform:'Transforming Emotion',
  seFeltSense:'Tracking Sensation',seTitration:'Titration',sePendulation:'Pendulation',seCompletion:'Completion and Discharge',
  smContact:'Contact Statements',smTracking:'Tracking Present Experience',smResources:'Somatic Resources',smBoundary:'Boundary and Impulse',
  ifsParts:'Noticing Parts',ifsUnblending:'Unblending',ifsProtectors:'Befriending Protectors',ifsExiles:'Self-Energy with Exiles',
  exMeaning:'Working with Meaning',exFreedom:'Freedom and Responsibility',exIsolation:'Existential Isolation',exMortality:'Mortality and Finitude',
  tiSafety:'Establishing Safety',tiWindow:'Window of Tolerance',tiChoice:'Choice and Collaboration',tiResourcing:'Resourcing and Stabilisation'
};
const SKILL_NAMES = SN;

// ─── SUPERVISOR PROMPT PER MODALITY ───────────────────────────────────────────
const MOD_PROMPT = {
  micro:"You are a warm expert counselling supervisor focused on core microskills. Look for accurate reflection of feeling, paraphrasing of meaning, genuinely open questions, summarising, and empathic confrontation. Terms you may use: reflecting, paraphrasing, open question, summarising, empathic confrontation.",
  personCentred:"You are a warm expert person-centred supervisor. Look for the core conditions in action: unconditional positive regard, congruence, empathic understanding and presence. Notice whether the student stayed with the client rather than steering, fixing or reassuring. Terms you may use: unconditional positive regard, congruence, empathic understanding, presence, non-directive.",
  mi:"You are a warm expert MI supervisor. Look for OARS, affirming, reflecting, rolling with resistance, developing discrepancy and cultural humility. Notice any righting reflex. Terms you may use: OARS, open question, affirming, reflecting, summarising, change talk, sustain talk, rolling with resistance, developing discrepancy.",
  cbt:"You are a warm expert CBT supervisor. Look for collaborative empiricism: catching automatic thoughts, examining evidence with curiosity rather than debate, behavioural activation, and homework designed with the client. Flag any moment the student argued the client out of a belief. Terms you may use: automatic thought, evidence, cognitive distortion, behavioural activation, collaborative empiricism, guided discovery.",
  solutionFocused:"You are a warm expert solution-focused supervisor. Look for exception finding, the miracle question, scaling, coping questions and goals framed as the presence of something rather than the absence. Flag problem-talk the student got drawn into. Terms you may use: exception, miracle question, scaling question, coping question, preferred future.",
  psychodynamic:"You are a warm expert psychodynamic supervisor. Look for naming defence mechanisms, noticing transference, making past-present connections, sitting with the unsaid and using silence. Terms you may use: defence mechanism, transference, countertransference, making connections, sitting with the unsaid, free association, unconscious pattern.",
  narrative:"You are a warm expert narrative therapy supervisor. Look for externalising language, spotting unique outcomes, re-authoring and re-membering. Flag any language that fused the person with the problem. Terms you may use: externalising, unique outcome, re-authoring, thickening the story, re-membering, dominant story.",
  act:"You are a warm expert ACT supervisor. Look for defusion, acceptance and willingness, values clarification, present-moment contact and workability. Flag any attempt to dispute or replace a thought rather than change the relationship to it. Terms you may use: defusion, fusion, acceptance, willingness, values, present moment contact, workability, experiential avoidance.",
  existential:"You are a warm expert existential supervisor. Look for staying with the client's question rather than answering it, working with meaning, freedom and responsibility, isolation and mortality. Flag reassurance or premature problem-solving. Terms you may use: meaning, freedom, responsibility, existential isolation, finitude, authenticity.",
  emdr:"You are a warm expert EMDR supervisor. These scenarios cover Phase 1 history and target identification and Phase 2 preparation ONLY, never reprocessing. Look for resources built from the client's own sensory detail, touchstone memories found by tracing the feeling back rather than taking the presenting event, negative cognitions that are present tense and about the self rather than about the other person, and readiness held firmly but warmly. Flag any move toward bilateral stimulation or reprocessing, any resource the counsellor supplied instead of drawing out, any cognition the counsellor put in the client's mouth, and accepting a recent trigger as the target without checking for an earlier one. If the student heads toward reprocessing, say plainly that this needs accredited EMDR training and supervision. Terms you may use: Phase 1, Phase 2, touchstone memory, target, negative cognition, positive cognition, calm place, container, resourcing, stabilisation, window of tolerance.",
  relational:"You are a warm expert relational and attachment-focused supervisor. The alliance is the intervention here. Look for a frame held warmly rather than rigidly or loosely, ruptures named by the counsellor first and owned without collapsing, immediacy about what is happening between counsellor and client, and endings worked with rather than avoided. Flag over-apologising, bending the frame to be liked, accepting a client's reassurance that something was fine, and discussing a pattern in the abstract when it is alive in the room. Terms you may use: alliance, frame, rupture and repair, immediacy, internal working model, corrective emotional experience, enactment.",
  eft:"You are a warm expert Emotion-Focused Therapy supervisor in the Greenberg tradition. Look for distinguishing primary from secondary emotion, honouring the secondary emotion before reaching underneath it, chair work for unfinished business and self-critical splits, and transforming maladaptive emotion with another emotion rather than with reason. Flag any attempt to argue a client out of shame, reassure past a feeling, or over-explain a chair technique until the client becomes self-conscious. Terms you may use: primary emotion, secondary emotion, adaptive, maladaptive, unfinished business, self-critical split, two-chair, empty chair, emotion transformation.",
  somatic:"You are a warm expert Somatic Experiencing supervisor. Look for working with sensation rather than story, titrating the material, pendulating between activation and settling, and allowing incomplete defensive impulses to finish slowly. Flag any moment the student pushed for more material, explained the nervous system instead of tracking it, or chased emotion instead of sensation. Terms you may use: felt sense, sensation, activation, titration, pendulation, discharge, completion, settling.",
  sensorimotor:"You are a warm expert Sensorimotor Psychotherapy supervisor. Look for contact statements that describe without interpreting, tracking present-moment experience rather than following the story, building somatic resources, and working with boundaries and impulses physically. Flag any moment the student interpreted the body for the client, followed the narrative, or offered a cognitive technique where a physical one was called for. Terms you may use: contact statement, tracking, present experience, somatic resource, grounding, boundary, impulse, organising experience.",
  ifs:"You are a warm expert IFS supervisor. Look for parts language, unblending, befriending protectors before going near what they guard, asking permission, and holding Self-energy rather than fixing. Flag any attempt to argue with a part, reassure an exile, or push past a protector. These scenarios involve adopted clients, so also flag anything that minimises relinquishment loss, treats a good adoptive family as cancelling that loss, or leans on grateful-adoptee framing. Terms you may use: part, Self, Self-energy, exile, protector, manager, firefighter, blended, unblending, burden, witnessing.",
  traumaInformed:"You are a warm expert trauma-informed supervisor. Look for pacing, safety before story, tracking the window of tolerance, offering choice and control, grounding and resourcing. Flag any push toward disclosure the client was not stabilised for. Terms you may use: safety, pacing, window of tolerance, grounding, dissociation, choice and control, resourcing, stabilisation."
};

function allScenarios(){return MODALITIES.reduce((a,m)=>a.concat(SCENARIOS[m.id]||[]),[]);}
function findScenario(id){return allScenarios().find(s=>s.id===id);}
function getModalityType(scenarioId){
  for(const m of MODALITIES){if((SCENARIOS[m.id]||[]).some(s=>s.id===scenarioId))return m.id;}
  return 'micro';
}
function getModality(id){return MODALITIES.find(m=>m.id===id)||MODALITIES[0];}

// ─── SESSION VARIATION ────────────────────────────────────────────────────────
// These vary how the client presents on the day. They deliberately do NOT touch
// the behavioural rules in each scenario's sys prompt, so the target skill still
// gets tested the same way on every run.
const VAR_MOOD=[
  "Today you are flat and tired. Your energy is low and your answers come slowly.",
  "Today you are wound up and talking quickly, jumping between things.",
  "Today you are deflecting with humour and brushing things off before they land.",
  "Today you are quiet and thoughtful, leaving pauses before you answer.",
  "Today you are irritable and a little short, though not hostile.",
  "Today the feelings are close to the surface and your voice keeps catching."
];
const VAR_TRIGGER=[
  "Something happened at work this week that brought it to a head.",
  "A comment from a family member has been going round and round in your head.",
  "You slept badly and everything feels heavier than it did last week.",
  "Nothing specific has happened — it has just been slowly building.",
  "A friend told you that you should really talk to someone, so here you are.",
  "A date or anniversary has come round again and stirred it all up."
];
const VAR_GUARD=[
  "You start fairly guarded and need to feel met before you open up.",
  "You are more open than usual today and share readily if the student is warm.",
  "You test the student early with something slightly deflecting before you decide whether to trust them."
];

function buildSeed(scenarioId){
  const n=(state.attempts&&state.attempts[scenarioId])||0;
  return {
    n:n,
    mood:VAR_MOOD[n%VAR_MOOD.length],
    trigger:VAR_TRIGGER[(n+Math.floor(n/VAR_TRIGGER.length))%VAR_TRIGGER.length],
    guard:VAR_GUARD[n%VAR_GUARD.length]
  };
}
function seedToPrompt(seed){
  return "\n\nHOW YOU ARE PRESENTING TODAY (colour only — your core situation and all the rules above still apply exactly):\n- "+seed.mood+"\n- "+seed.trigger+"\n- "+seed.guard;
}
function bumpAttempt(scenarioId){
  if(!state.attempts)state.attempts={};
  state.attempts[scenarioId]=((state.attempts[scenarioId])||0)+1;
  saveState();
}

// ─── STATE ────────────────────────────────────────────────────────────────────
let state = loadState();
function loadState(){
  const blank = {pts:0,streak:0,done:[],skills:{},currentModality:null,notes:[],journal:[],skillHistory:{},attempts:{},quiz:{bySkill:{},history:[]}};
  Object.keys(SN).forEach(k=>blank.skills[k]=0);
  try{
    const s=JSON.parse(localStorage.getItem('cst_state_v2'));
    if(s){
      s.skills=s.skills||{};
      Object.keys(SN).forEach(k=>{if(typeof s.skills[k]!=='number')s.skills[k]=0;});
      s.done=s.done||[];s.notes=s.notes||[];s.journal=s.journal||[];s.skillHistory=s.skillHistory||{};s.attempts=s.attempts||{};s.quiz=s.quiz||{bySkill:{},history:[]};s.quiz.bySkill=s.quiz.bySkill||{};s.quiz.history=s.quiz.history||[];
      return s;
    }
    // one-time migration from the old single-track state
    const old=JSON.parse(localStorage.getItem('cst_state'));
    if(old){
      const m=Object.assign(blank,{pts:old.pts||0,streak:old.streak||0,done:old.done||[],notes:old.notes||[],journal:old.journal||[],skillHistory:old.skillHistory||{}});
      Object.keys(old.skills||{}).forEach(k=>{if(k in SN)m.skills[k]=old.skills[k];});
      m.currentModality=null;
      localStorage.setItem('cst_state_v2',JSON.stringify(m));
      return m;
    }
  }catch(e){}
  return blank;
}
function saveState(){try{localStorage.setItem('cst_state_v2',JSON.stringify(state));}catch(e){}}

let sess = {scenario:null,level:'some',hist:[],trn:0,pts:0,lastC:'',busy:false,lastFB:''};
let pendingId = null;
let recognition = null;
let listening = false;

// ─── NAV ──────────────────────────────────────────────────────────────────────
function setTab(tab){
  ['practice','notes','journal','progress'].forEach(t=>{
    document.getElementById('tab-'+t).style.display = t===tab?'block':'none';
  });
  document.querySelectorAll('.nav-btn').forEach((b,i)=>{
    b.classList.toggle('active',['practice','notes','journal','progress'][i]===tab);
  });
  if(tab==='notes') renderNotes();
  if(tab==='journal') renderJournal();
  if(tab==='progress') renderProgress();
}

function showScreen(id){document.querySelectorAll('.screen').forEach(s=>s.classList.remove('on'));document.getElementById(id).classList.add('on');window.scrollTo(0,0);}
function goHome(){showScreen('home');renderHome();}
function goScenarioList(){
  if(!state.currentModality){goHome();return;}
  showScreen('scenario-list-screen');
  renderScenarioList();
}
function openModality(id){
  state.currentModality=id;saveState();
  goScenarioList();
}

// ─── HOME / MODALITY GRID ─────────────────────────────────────────────────────
function renderHome(){
  document.getElementById('s-pts').textContent=state.pts;
  document.getElementById('s-done').textContent=state.done.length;
  document.getElementById('s-skills').textContent=Object.keys(SN).filter(k=>(state.skills[k]||0)>0).length;
  document.getElementById('s-streak').textContent=state.streak;
  renderModalityGrid();
}

function renderModalityGrid(){
  const el=document.getElementById('modality-grid');
  el.innerHTML=MODALITIES.map(m=>{
    const list=SCENARIOS[m.id]||[];
    const done=list.filter(s=>state.done.includes(s.id)).length;
    const pct=list.length?Math.round(done/list.length*100):0;
    return `<div class="mod-card" onclick="openModality('${m.id}')">
      <div class="mod-icon">${m.icon}</div>
      <div class="mod-name">${m.name}</div>
      <div class="mod-desc">${m.desc}</div>
      <div class="mod-footer">
        <div class="mod-count">${done}/${list.length}</div>
        <div class="mod-progress"><div class="mod-progress-fill" style="width:${pct}%"></div></div>
      </div>
    </div>`;
  }).join('');
}

// ─── SCENARIO LIST ────────────────────────────────────────────────────────────
function renderScenarioList(){
  const m=getModality(state.currentModality);
  document.getElementById('sl-icon').textContent=m.icon;
  document.getElementById('sl-title').textContent=m.name;
  document.getElementById('sl-desc').textContent=m.desc;

  // Some material is more likely to be live for the student than academic.
  const NOTES={
    1:'These scenarios involve adoption and early separation. If this is part of your own story it may land personally rather than academically, which is worth taking to supervision. Step away whenever you need to.',
    2:'These scenarios involve trauma responses. If this is part of your own story it may land personally rather than academically, which is worth taking to supervision. Step away whenever you need to.',
    3:'EMDR is a protocol-driven therapy. These scenarios cover Phase 1 and Phase 2 only, the history, resourcing and assessment skills that are useful to any counsellor. Reprocessing is not practised here and requires accredited EMDR training and supervision.'
  };
  let nb=document.getElementById('sl-note');
  if(!nb){
    nb=document.createElement('div');
    nb.id='sl-note';
    nb.style.cssText='font-size:12.5px;line-height:1.5;color:var(--text-sec);background:#fffaf0;border:1px solid #f0dcc0;border-radius:10px;padding:10px 12px;margin-top:10px';
    document.getElementById('sl-desc').insertAdjacentElement('afterend',nb);
  }
  if(m.note){nb.textContent=NOTES[m.note];nb.style.display='';}
  else{nb.style.display='none';}

  const list=SCENARIOS[m.id]||[];
  document.getElementById('sl-scenarios').innerHTML=list.map(s=>{
    const done=state.done.includes(s.id);
    const locked=s.unlock&&!state.done.includes(s.unlock);
    const dm={beginner:'badge-green',intermediate:'badge-amber',advanced:'badge-red'};
    const dl={beginner:'Beginner',intermediate:'Intermediate',advanced:'Advanced'};
    const featured=s.id==='mi4'||s.id==='mi5';
    return `<div class="scenario-card${locked?' locked':''}${done?' done':''}${featured&&!locked?' featured':''}" onclick="${locked?'':'openKS(\''+s.id+'\')'}">
      <span class="sc-badge ${done?'badge-done':featured?'badge-featured':dm[s.difficulty]}">${done?'✓ Done':featured?'★ Featured':dl[s.difficulty]}</span>
      <div class="sc-title">${s.title}</div>
      <div class="sc-desc">${s.client.ctx.split('.')[0]}.</div>
      <div class="sc-skill">→ ${s.skill}</div>
      ${locked?'<div class="lock-msg">🔒 Complete the previous scenario first</div>':''}
    </div>`;
  }).join('');

  const allDone=list.length>0&&list.every(x=>state.done.includes(x.id));
  const qb=document.createElement('button');
  qb.className='quiz-cta'+(allDone?'':' quiz-locked');
  qb.textContent=allDone?'\u{1F9E0} Mixed quiz on '+m.name+' \u2192':'\u{1F512} Mixed quiz unlocks when all scenarios are done';
  if(allDone)qb.onclick=()=>startModalityQuiz(m.id);
  const holder=document.getElementById('sl-scenarios');
  holder.appendChild(qb);

  document.getElementById('sl-progress').innerHTML=m.skillKeys.map(k=>{
    const p=Math.min(100,state.skills[k]||0);
    const kp=knowledgePct(k);
    return `<div class="skill-row"><div class="skill-name">${SN[k]}</div><div class="skill-bar-bg"><div class="skill-bar-fill" style="width:${p}%"></div></div><div class="skill-pct">${p}%</div></div>`+
      (kp!==null?`<div style="font-size:11px;color:var(--text-muted);margin:-4px 0 9px 0">quiz knowledge: ${kp}%</div>`:'');
  }).join('');
}

// ─── KNOWLEDGE SELECT ─────────────────────────────────────────────────────────
function openKS(id){
  pendingId=id;
  const s=findScenario(id);
  if(!s)return;
  document.getElementById('ks-head').textContent=s.title;
  ['new','some','expert'].forEach(l=>document.getElementById('kl-'+l).classList.remove('sel'));
  document.getElementById('ks-btn').disabled=true;
  showScreen('ks');
}

function pickLevel(l){
  sess.level=l;
  ['new','some','expert'].forEach(x=>document.getElementById('kl-'+x).classList.remove('sel'));
  document.getElementById('kl-'+l).classList.add('sel');
  document.getElementById('ks-btn').disabled=false;
}

// ─── ROLEPLAY ─────────────────────────────────────────────────────────────────
async function startRP(){
  const s=findScenario(pendingId);
  if(!s)return;
  const seed=buildSeed(s.id);
  sess={scenario:s,level:sess.level,hist:[],trn:0,pts:0,lastC:s.opener,busy:false,lastFB:'',finished:false,seed:seed,sysFull:s.sys+seedToPrompt(seed)};

  document.getElementById('rp-title').textContent=s.title+(seed.n>0?' · Take '+(seed.n+1):'');
  document.getElementById('rp-pill').textContent=s.skill;
  document.getElementById('rp-av').textContent=s.client.av;
  document.getElementById('rp-cname').textContent=s.client.name;
  document.getElementById('rp-ctx').textContent=s.client.ctx;
  document.getElementById('learn-explain').innerHTML=jargonify(s.learn.explain);
  document.getElementById('learn-ex').textContent=s.learn.ex;
  document.getElementById('learn-phrases').innerHTML=s.learn.phrases.map(p=>'<span class="chip"></span>').join('');
  document.querySelectorAll('#learn-phrases .chip').forEach((c,i)=>{c.textContent=s.learn.phrases[i];});

  const lb=document.getElementById('learn-box'),bd=document.getElementById('learn-body'),pw=document.getElementById('phrases-wrap');
  if(sess.level==='new'){lb.style.display='block';bd.classList.add('open');pw.style.display='block';}
  else if(sess.level==='some'){lb.style.display='block';bd.classList.remove('open');pw.style.display='none';}
  else lb.style.display='none';

  document.getElementById('chat-log').innerHTML='';
  document.getElementById('fb-area').innerHTML='';
  document.getElementById('pts-display').innerHTML='';
  document.getElementById('hint-box').style.display='none';
  document.getElementById('ta').value='';
  document.getElementById('mic-status').textContent='';
  document.getElementById('send-btn').disabled=false;
  const ia0=document.getElementById('input-area');if(ia0)ia0.style.display='';
  const hb0=document.getElementById('hint-btn');if(hb0)hb0.style.display='';
  const db0=document.getElementById('deeper-btn');if(db0)db0.style.display='';
  updateT();showScreen('rp');

  // First run uses the hand-written opener: instant, and pitched exactly at the
  // target skill. Repeat runs get a fresh opening so the student cannot rehearse
  // a memorised reply.
  if(seed.n===0){addThem(s.opener);bumpAttempt(s.id);return;}

  document.getElementById('send-btn').disabled=true;
  document.getElementById('fb-area').innerHTML='<div class="loading">'+s.client.name+' is settling in...</div>';
  let opener=s.opener;
  try{
    const gen=await api({model:'claude-sonnet-4-6',max_tokens:200,messages:[{role:'user',content:
      'You are writing the opening line a counselling client says at the start of a practice roleplay.\n\n'+
      'Client: '+s.client.name+'. Background: '+s.client.ctx+'\n'+
      'The student is practising: '+s.skill+'\n'+
      'The standard opening line is: "'+s.opener+'"\n\n'+
      'Today this client presents like this:\n- '+seed.mood+'\n- '+seed.trigger+'\n- '+seed.guard+'\n\n'+
      'Write a DIFFERENT opening line for the same client with the same underlying concern. It must still give the student a clear opportunity to practise '+s.skill+' — same difficulty, same emotional material, different words and different surface detail. 2-3 sentences, first person, natural spoken English. Output only the line itself, no quotation marks and no preamble.'}]});
    const clean=(gen||'').trim().replace(/^["']|["']$/g,'');
    if(clean.length>20)opener=clean;
  }catch(e){/* fall back to the canonical opener */}
  sess.lastC=opener;
  document.getElementById('fb-area').innerHTML='';
  addThem(opener);
  document.getElementById('send-btn').disabled=false;
  bumpAttempt(s.id);
}

function togLearn(){const b=document.getElementById('learn-body'),a=document.getElementById('learn-arr');const o=b.classList.toggle('open');a.classList.toggle('open',o);}
function addThem(text){const log=document.getElementById('chat-log');const w=document.createElement('div');w.className='msg-them';const l=document.createElement('div');l.className='msg-them-lbl';l.textContent=sess.scenario.client.name;const b=document.createElement('div');b.className='msg-them-bubble';b.textContent=text;w.appendChild(l);w.appendChild(b);log.appendChild(w);log.scrollTop=log.scrollHeight;}
function addMe(text){const log=document.getElementById('chat-log');const w=document.createElement('div');w.className='msg-you';const l=document.createElement('div');l.className='msg-you-lbl';l.textContent='You';const b=document.createElement('div');b.className='msg-you-bubble';b.textContent=text;w.appendChild(l);w.appendChild(b);log.appendChild(w);log.scrollTop=log.scrollHeight;}
function updateT(){const l=sess.scenario.turns-sess.trn;document.getElementById('tbar').textContent=l+' exchange'+(l!==1?'s':'')+' remaining';}
function taKey(e){if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();send();}}

// ─── SEND ─────────────────────────────────────────────────────────────────────
async function send(){
  const ta=document.getElementById('ta');
  const txt=ta.value.trim();
  if(!txt||sess.busy)return;
  if(listening)stopMic();
  sess.busy=true;
  document.getElementById('send-btn').disabled=true;
  document.getElementById('hint-box').style.display='none';
  ta.value='';
  addMe(txt);
  document.getElementById('fb-area').innerHTML='<div class="loading">Getting feedback...</div>';
  const s=sess.scenario;
  const mod=getModalityType(s.id);
  try{
    const li=sess.level==='new'
      ?'The student is a beginner. Explain in plain English. Name the technique clearly and say what it means in everyday words.'
      :sess.level==='some'
      ?'The student has some knowledge. Name the technique, note what landed, give one suggestion.'
      :'The student is experienced. Use precise terminology and do not over-explain.';
    const extra = s.id==='mi5' ? ' This is Session 2 — pay particular attention to whether they noticed and amplified change talk, and explored both sides of the decisional balance.' : '';
    const fbQ = `${MOD_PROMPT[mod]}${extra}\n\nScenario: ${s.title}. Target skill: ${s.skill}. Turn ${sess.trn+1} of ${s.turns}.\nClient said: "${sess.lastC}"\nStudent said: "${txt}"\n\n${li}\n\nGive 2-3 sentences: 1) what they did well, named using the terminology above 2) one specific suggestion for their next response. Under 70 words. Warm and encouraging. Then on a new line by itself write exactly one of: GOOD, PARTIAL, NEEDS_WORK`;

    const fbRaw=await api({model:'claude-sonnet-4-6',max_tokens:300,messages:[{role:'user',content:fbQ}]});
    const lines=fbRaw.split('\n');
    const rl=lines.find(l=>/^(GOOD|PARTIAL|NEEDS_WORK)$/.test(l.trim()));
    const rating=rl?rl.trim():'PARTIAL';
    const fbTxt=stripMd(lines.filter(l=>!l.trim().match(/^(GOOD|PARTIAL|NEEDS_WORK)$/)).join(' ').trim());
    sess.lastFB=fbTxt;
    const earned=rating==='GOOD'?Math.round(s.pts/s.turns):rating==='PARTIAL'?Math.round(s.pts/s.turns*0.5):5;
    sess.pts+=earned;
    const ok=rating==='GOOD';
    const fd=document.createElement('div');fd.className='fb '+(ok?'fb-good':'fb-warn');
    const ft=document.createElement('div');ft.className='fb-title';ft.textContent=ok?'✓ Good work':'→ Keep developing';
    const fx=document.createElement('div');fx.className='fb-text';fx.textContent=fbTxt;
    fd.appendChild(ft);fd.appendChild(fx);
    document.getElementById('fb-area').innerHTML='';
    document.getElementById('fb-area').appendChild(fd);
    document.getElementById('pts-display').innerHTML='<span class="pts-badge">+'+earned+' pts</span>';

    const gain=rating==='GOOD'?20:rating==='PARTIAL'?10:3;
    state.skills[s.skillKey]=Math.min(100,(state.skills[s.skillKey]||0)+gain);
    if(!state.skillHistory[s.skillKey])state.skillHistory[s.skillKey]=[];
    state.skillHistory[s.skillKey].push({date:new Date().toISOString(),rating});
    sess.trn++;

    const clientHist=[
      {role:'user',content:'[START] Open as '+s.client.name+' with: "'+s.opener+'"'},
      {role:'assistant',content:s.opener}
    ];
    for(const h of sess.hist){clientHist.push({role:'user',content:h.student});clientHist.push({role:'assistant',content:h.client});}
    clientHist.push({role:'user',content:txt});
    sess.hist.push({student:txt,client:'',rating:rating});
    const cr=await api({model:'claude-sonnet-4-6',max_tokens:300,system:(sess.sysFull||s.sys),messages:clientHist});
    sess.hist[sess.hist.length-1].client=cr;
    sess.lastC=cr;
    addThem(cr);
    if(sess.trn>=s.turns){
      // The last turn's feedback matters as much as any other, so the session
      // waits on a button here rather than whisking the student to the summary.
      document.getElementById('send-btn').disabled=true;
      // The session is over, so take the input away rather than leaving a
      // dead box that looks like it still accepts a reply.
      const ia=document.getElementById('input-area');if(ia)ia.style.display='none';
      const hb=document.getElementById('hint-btn');if(hb)hb.style.display='none';
      const db=document.getElementById('deeper-btn');if(db)db.style.display='none';
      const hx=document.getElementById('hint-box');if(hx)hx.style.display='none';
      if(micWanted)stopMic();
      document.getElementById('tbar').textContent='Session complete — read the feedback below, then finish';
      const fin=document.createElement('button');
      fin.className='quiz-cta';
      fin.id='finish-btn';
      fin.textContent='Finish and see your summary →';
      fin.onclick=()=>{ if(!sess.finished){sess.finished=true;showCompletion();} };
      document.getElementById('fb-area').appendChild(fin);
      document.getElementById('chat-log').scrollTop=document.getElementById('chat-log').scrollHeight;
      sess.busy=false;
    } else {
      updateT();
      document.getElementById('send-btn').disabled=false;
      document.getElementById('chat-log').scrollTop=document.getElementById('chat-log').scrollHeight;
      sess.busy=false;
    }
  }catch(e){
    document.getElementById('fb-area').innerHTML='<div class="loading">Connection issue — please try again.</div>';
    document.getElementById('send-btn').disabled=false;
    sess.busy=false;
  }
}

// Models emit markdown even when asked not to, and feedback is rendered as
// plain text, so the markers are stripped rather than shown literally.
function stripMd(t){
  return (t||'')
    .replace(/\*\*\*(.+?)\*\*\*/g,'$1')
    .replace(/\*\*(.+?)\*\*/g,'$1')
    .replace(/(^|[\s(])\*(?!\s)(.+?)(?<!\s)\*/g,'$1$2')
    .replace(/(^|[\s(])_(?!\s)(.+?)(?<!\s)_/g,'$1$2')
    .replace(/`([^`]+)`/g,'$1')
    .replace(/^#{1,6}\s*/gm,'')
    .replace(/\s{2,}/g,' ')
    .trim();
}

// ─── HINT ─────────────────────────────────────────────────────────────────────
async function togHint(){
  const hb=document.getElementById('hint-box');
  if(hb.style.display==='block'){hb.style.display='none';return;}
  hb.style.display='block';hb.textContent='Getting a hint for this moment...';
  const s=sess.scenario;
  const mod=getModalityType(s.id);
  const m=getModality(mod);
  try{
    const r=await api({model:'claude-sonnet-4-6',max_tokens:200,messages:[{role:'user',content:
      'You are a '+m.name+' supervisor giving a quick practical hint to a counselling student mid-session. Target skill: '+s.skill+'. The client just said: "'+sess.lastC+'". Student level: '+(sess.level==='new'?'beginner':sess.level==='some'?'intermediate':'experienced')+'. Give a 2-3 sentence hint specific to exactly what was just said, in the spirit of '+m.name+'. If beginner, suggest a starter phrase they could adapt. Warm and practical. No jargon without explaining it.'}]});
    hb.textContent=stripMd(r);
  }catch(e){hb.textContent='Try something like: "'+s.learn.phrases[0]+'" — adapt it to what they just said.';}
}

// ─── SPEECH TO TEXT ───────────────────────────────────────────────────────────
// Two things make the Web Speech API repeat text on Android:
//   1. Reusing a recogniser across restarts — its results array does not
//      reliably clear, so previously finalised words come back at index 0.
//   2. Chrome re-delivering results already marked final.
// A fresh recogniser per run handles the first, index-keyed slots handle the
// second, and an overlap guard on commit catches anything that slips past both.

let speechOK = null;
let speechWhy = '';
let micWanted = false;
let micBase = '';         // committed text (typed + everything from finished runs)
let micFinals = [];       // finals of the CURRENT run only, keyed by result index
let micInterim = '';
let micRunId = 0;
let micRestarts = 0;
let micRestartPending = false;
let micDebug = [];        // last few events, surfaced by the diagnostic page

function detectSpeech(){
  const ua = navigator.userAgent || '';
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if(!window.isSecureContext)
    return {ok:false, why:'Voice input needs a secure (https) connection.'};
  if(!SR)
    return {ok:false, why:'This browser does not support voice input. Chrome, Edge or Safari do.'};
  if(!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia))
    return {ok:false, why:'This browser will not give the page microphone access.'};
  if(/FBAN|FBAV|Instagram|LinkedInApp|Line\/|Twitter|Snapchat/i.test(ua))
    return {ok:false, why:'Voice input does not work inside in-app browsers. Open this page in Chrome or Safari.'};
  const iOS = /iPad|iPhone|iPod/.test(ua) || (navigator.platform==='MacIntel' && navigator.maxTouchPoints>1);
  if(iOS && /CriOS|FxiOS|EdgiOS|OPiOS|mercury/i.test(ua))
    return {ok:false, why:'On iPhone and iPad, voice input only works in Safari.'};
  if(/Firefox\//.test(ua) && !/Seamonkey/.test(ua))
    return {ok:false, why:'Firefox does not support voice input. Chrome, Edge or Safari do.'};
  if(/Android/.test(ua) && /; wv\)/.test(ua))
    return {ok:false, why:'Voice input does not work in this embedded browser. Open the page in Chrome.'};
  return {ok:true, why:''};
}

function isAndroid(){return /Android/.test(navigator.userAgent||'');}

async function initSpeech(){
  const d = detectSpeech();
  speechOK = d.ok; speechWhy = d.why;
  if(speechOK && navigator.brave && typeof navigator.brave.isBrave === 'function'){
    try{
      if(await navigator.brave.isBrave()){
        speechOK=false;
        speechWhy='Brave blocks the speech service. Use Chrome, Edge or Safari for voice input.';
      }
    }catch(e){}
  }
  applySpeechUI();
}

function applySpeechUI(){
  const btn=document.getElementById('mic-btn');
  const hint=document.getElementById('mic-hint');
  if(!btn)return;
  if(speechOK){
    btn.style.display='';
    if(hint)hint.textContent=isAndroid()
      ? 'Tip: your keyboard\u2019s own microphone key usually dictates better than this button.'
      : '';
  }else{
    btn.style.display='none';
    if(hint)hint.textContent=speechWhy;
  }
}

const MIC_ERRORS={
  'not-allowed':'Microphone blocked. Tap the padlock in the address bar, allow the microphone, then reload.',
  'service-not-allowed':'This browser is blocking the speech service. Try Chrome, Edge or Safari.',
  'audio-capture':'No microphone found. Check one is connected and selected.',
  'network':'Could not reach the speech service. Check your connection.',
  'no-speech':'',
  'aborted':''
};

function micLog(msg){
  micDebug.push(new Date().toLocaleTimeString()+' '+msg);
  if(micDebug.length>60)micDebug.shift();
}

// Joins two pieces of transcript, dropping any run of words at the start of
// `add` that already ends `base`. Compared word-by-word rather than by
// characters so ordinary word endings cannot trigger a false trim. This runs at
// assembly time, because a replayed result shows up while the run is live —
// long before anything is committed.
function joinDedupe(base,add){
  base=(base||'').replace(/\s+/g,' ').trim();
  add=(add||'').replace(/\s+/g,' ').trim();
  if(!add)return base;
  if(!base)return add;
  const A=base.split(' '), B=add.split(' ');
  const norm=w=>w.toLowerCase().replace(/[.,!?;:'"]/g,'');
  for(let n=Math.min(A.length,B.length); n>=1; n--){
    let same=true;
    for(let k=0;k<n;k++){
      if(norm(A[A.length-n+k])!==norm(B[k])){same=false;break;}
    }
    // 3+ words is a real repeat; fewer only counts if it is all of `add`.
    if(same&&(n>=3||n===B.length)){
      if(n===B.length)return base;
      micLog('trimmed '+n+' replayed words');
      return (base+' '+B.slice(n).join(' ')).trim();
    }
  }
  return (base+' '+add).trim();
}

function appendCommitted(text){micBase=joinDedupe(micBase,text);}

function micText(){
  const run=(micFinals.join(' ')+' '+micInterim).replace(/\s+/g,' ').trim();
  return joinDedupe(micBase,run);
}
function paintMic(){
  const ta=document.getElementById('ta');
  if(ta)ta.value=micText();
}
// Fold the finished run into the committed text; its indices are about to reset.
function commitRun(){
  micBase=micText();
  micFinals=[];
  micInterim='';
}
function commitInterim(){commitRun();}   // kept for older call sites

function buildRecogniser(rid){
  const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  const r=new SR();
  r.lang='en-AU';
  r.interimResults=true;
  // Android Chrome does not honour continuous properly; a fresh recogniser per
  // utterance is more predictable than fighting it.
  r.continuous=!isAndroid();

  r.onstart=()=>{
    if(rid!==micRunId)return;
    micRestartPending=false;
    listening=true;
    const b=document.getElementById('mic-btn');
    if(b)b.classList.add('listening');
    setMicStatus('\u{1F534} Listening \u2014 tap the mic again to stop');
    micLog('start (run '+rid+')');
  };

  r.onresult=e=>{
    if(rid!==micRunId)return;
    let interim='';
    for(let i=e.resultIndex;i<e.results.length;i++){
      const t=e.results[i][0].transcript;
      if(e.results[i].isFinal)micFinals[i]=t;   // slot assign, never append
      else interim+=t;
    }
    micInterim=interim;
    micLog('result idx='+e.resultIndex+' len='+e.results.length+' finals='+micFinals.filter(Boolean).length);
    paintMic();
  };

  r.onerror=e=>{
    if(rid!==micRunId)return;
    micLog('error '+e.error);
    const msg=MIC_ERRORS[e.error];
    if(msg)setMicStatus(msg);
    if(e.error!=='no-speech'&&e.error!=='aborted')micWanted=false;
  };

  r.onend=()=>{
    if(rid!==micRunId)return;
    commitRun();
    paintMic();
    micLog('end; committed len='+micBase.length);
    if(!micWanted){hardStopMic('');return;}
    if(micRestartPending)return;
    micRestartPending=true;
    micRestarts++;
    if(micRestarts>300){hardStopMic('Voice input stopped. Tap the mic to carry on.');return;}
    // A brand new recogniser each time, so no stale results can come back.
    setTimeout(()=>{
      if(!micWanted||rid!==micRunId){micRestartPending=false;return;}
      startRun();
    },250);
  };

  return r;
}

function startRun(){
  const rid=++micRunId;
  if(recognition){try{recognition.onend=null;recognition.onresult=null;recognition.onerror=null;recognition.abort();}catch(e){}}
  micFinals=[];
  micInterim='';
  recognition=buildRecogniser(rid);
  try{
    recognition.start();
  }catch(err){
    micLog('start threw: '+err.name);
    setTimeout(()=>{
      if(!micWanted||rid!==micRunId)return;
      try{recognition.start();}
      catch(e2){micRestartPending=false;hardStopMic('Voice input stopped. Tap the mic to carry on.');}
    },400);
  }
}

async function togMic(){
  if(speechOK===null){await initSpeech();}
  if(!speechOK){setMicStatus(speechWhy);return;}
  if(micWanted){stopMic();return;}

  setMicStatus('Checking microphone...');
  try{
    const stream=await navigator.mediaDevices.getUserMedia({audio:true});
    stream.getTracks().forEach(t=>t.stop());
  }catch(err){
    setMicStatus(err&&err.name==='NotAllowedError'
      ? MIC_ERRORS['not-allowed']
      : 'Could not access the microphone ('+((err&&err.name)||'unknown')+').');
    return;
  }

  const ta=document.getElementById('ta');
  micBase=(ta?ta.value:'').trim();
  micRestarts=0;
  micRestartPending=false;
  micDebug=[];
  micWanted=true;
  startRun();
}

function hardStopMic(msg){
  micWanted=false;
  micRestartPending=false;
  listening=false;
  const b=document.getElementById('mic-btn');
  if(b)b.classList.remove('listening');
  setMicStatus(msg||'');
}

function stopMic(){
  micWanted=false;
  micRestartPending=false;
  commitRun();
  paintMic();
  micRunId++;
  if(recognition){try{recognition.onend=null;recognition.onresult=null;recognition.stop();}catch(e){}}
  hardStopMic('');
}

function setMicStatus(msg){
  const el=document.getElementById('mic-status');
  if(el)el.textContent=msg||'';
}

// ─── COMPLETION ───────────────────────────────────────────────────────────────
const GIBBS_STEPS=[
  {key:'description',label:'Description — What happened?',hint:'Briefly describe the session. What did you do? What did the client say?'},
  {key:'feelings',label:'Feelings — How did it feel?',hint:'What were you thinking and feeling during the session?'},
  {key:'evaluation',label:'Evaluation — What went well or not?',hint:'What was good about the experience? What was difficult?'},
  {key:'analysis',label:'Analysis — Why do you think that was?',hint:'Why did things go the way they did? What sense can you make of it?'},
  {key:'conclusion',label:'Conclusion — What else could you have done?',hint:'What have you learned from this experience?'},
  {key:'action',label:'Action Plan — What will you do next time?',hint:'If this happened again, what would you do differently?'}
];

function showCompletion(){
  const s=sess.scenario;
  state.pts+=sess.pts;
  if(!state.done.includes(s.id)){state.done.push(s.id);state.streak++;}
  const note={id:Date.now(),date:new Date().toLocaleDateString('en-AU'),modality:getModality(getModalityType(s.id)).name,scenario:s.title,skill:s.skill,feedback:sess.lastFB,pts:sess.pts,maxPts:s.pts,ratings:sess.hist.map(h=>h.rating||'?')};
  if(!state.notes)state.notes=[];
  state.notes.unshift(note);
  saveState();

  document.getElementById('comp-trophy').textContent=sess.pts>=s.pts*0.7?'🌟':'✅';
  document.getElementById('comp-title').textContent=sess.pts>=s.pts*0.7?'Great session!':'Session complete';
  document.getElementById('comp-pts').textContent='You earned '+sess.pts+' of '+s.pts+' points';

  const cb=document.getElementById('comp-body');cb.innerHTML='';
  const c1=document.createElement('div');c1.className='sum-card';const h1=document.createElement('h3');h1.textContent='Skill practised';const p1=document.createElement('p');p1.textContent=s.learn.explain;c1.appendChild(h1);c1.appendChild(p1);
  const c2=document.createElement('div');c2.className='sum-card';const h2=document.createElement('h3');h2.textContent='Supervisor note';const p2=document.createElement('p');p2.textContent=sess.lastFB;c2.appendChild(h2);c2.appendChild(p2);
  cb.appendChild(c1);cb.appendChild(c2);

  const gf=document.getElementById('gibbs-form');gf.innerHTML='';
  GIBBS_STEPS.forEach(st=>{
    const w=document.createElement('div');w.className='gibbs-section';
    const l=document.createElement('div');l.className='gibbs-label';l.textContent=st.label;
    const t=document.createElement('textarea');t.className='gibbs-input';t.id='gibbs-'+st.key;t.placeholder=st.hint;t.rows=2;
    w.appendChild(l);w.appendChild(t);gf.appendChild(w);
  });
  const rb=document.getElementById('reflect-body'),ra=document.getElementById('reflect-arr'),rl=document.getElementById('reflect-lbl');
  if(rb)rb.classList.remove('open');
  if(ra)ra.classList.remove('open');
  if(rl)rl.textContent='\u{1F4DD} Write a reflection on this session';
  showScreen('done');
}

function togReflect(){
  const b=document.getElementById('reflect-body'),a=document.getElementById('reflect-arr');
  if(!b)return;
  const open=b.classList.toggle('open');
  a.classList.toggle('open',open);
}

function saveGibbs(){
  const entry={id:Date.now(),date:new Date().toLocaleDateString('en-AU'),scenario:sess.scenario.title,skill:sess.scenario.skill,modality:getModality(getModalityType(sess.scenario.id)).name};
  let written=0;
  GIBBS_STEPS.forEach(st=>{
    const el=document.getElementById('gibbs-'+st.key);
    entry[st.key]=el?el.value.trim():'';
    if(entry[st.key])written++;
  });
  if(!written){
    const lbl=document.getElementById('reflect-lbl');
    if(lbl)lbl.textContent='\u{1F4DD} Write something first, then save';
    return;
  }
  if(!state.journal)state.journal=[];
  state.journal.unshift(entry);
  saveState();
  const b=document.getElementById('reflect-body'),a=document.getElementById('reflect-arr'),l=document.getElementById('reflect-lbl');
  if(l)l.textContent='\u2713 Reflection saved to your journal';
  if(b)b.classList.remove('open');
  if(a)a.classList.remove('open');
}

// ─── NOTES ────────────────────────────────────────────────────────────────────
function renderNotes(){
  const el=document.getElementById('notes-list');el.innerHTML='';
  if(!state.notes||!state.notes.length){el.innerHTML='<div class="empty-state"><div class="icon">📋</div><p>No notes yet. Complete a session and supervisor notes will appear here automatically.</p></div>';return;}
  state.notes.forEach(n=>{
    const c=document.createElement('div');c.className='note-card';
    const meta=document.createElement('div');meta.className='note-meta';
    const d=document.createElement('span');d.textContent=n.date+(n.modality?' · '+n.modality:'');
    const p=document.createElement('span');p.textContent=n.pts+'/'+n.maxPts+' pts';
    meta.appendChild(d);meta.appendChild(p);
    const t=document.createElement('div');t.className='note-scenario';t.textContent=n.scenario;
    const f=document.createElement('div');f.className='note-text';f.textContent=n.feedback||'';
    const sc=document.createElement('div');sc.className='note-scores';
    const sk=document.createElement('span');sk.className='note-score';sk.textContent='Skill: '+n.skill;
    sc.appendChild(sk);
    c.appendChild(meta);c.appendChild(t);c.appendChild(f);c.appendChild(sc);
    el.appendChild(c);
  });
}

// ─── JOURNAL ──────────────────────────────────────────────────────────────────
function renderJournal(){
  const el=document.getElementById('journal-list');el.innerHTML='';
  if(!state.journal||!state.journal.length){el.innerHTML='<div class="empty-state"><div class="icon">📔</div><p>No journal entries yet. After completing a session you will be prompted to write a Gibbs reflection.</p></div>';return;}
  state.journal.forEach((e,i)=>{
    const w=document.createElement('div');w.className='journal-entry';
    const hd=document.createElement('div');hd.className='je-header';hd.onclick=()=>togJE(i);
    const left=document.createElement('div');
    const ti=document.createElement('div');ti.className='je-title';ti.textContent=e.scenario;
    const me=document.createElement('div');me.className='je-meta';me.textContent=e.date+' · '+e.skill+(e.modality?' · '+e.modality:'');
    left.appendChild(ti);left.appendChild(me);
    const ar=document.createElement('div');ar.style.cssText='color:var(--text-muted);font-size:12px';ar.textContent='▼';
    hd.appendChild(left);hd.appendChild(ar);
    const body=document.createElement('div');body.className='je-body';body.id='je-'+i;
    GIBBS_STEPS.forEach(st=>{
      if(!e[st.key])return;
      const sec=document.createElement('div');sec.className='gibbs-section';
      const l=document.createElement('div');l.className='gibbs-label';l.textContent=st.label.split(' — ')[0];
      const tx=document.createElement('div');tx.className='gibbs-text';tx.textContent=e[st.key];
      sec.appendChild(l);sec.appendChild(tx);body.appendChild(sec);
    });
    w.appendChild(hd);w.appendChild(body);el.appendChild(w);
  });
}
function togJE(i){const el=document.getElementById('je-'+i);if(el)el.classList.toggle('open');}

// ─── PROGRESS ─────────────────────────────────────────────────────────────────
function renderProgress(){
  const el=document.getElementById('trends-list');
  const anyActive=Object.keys(SN).some(k=>state.skillHistory&&state.skillHistory[k]&&state.skillHistory[k].length);
  if(!anyActive){el.innerHTML='<div class="empty-state"><div class="icon">📈</div><p>No trend data yet. Complete some sessions and your skill trends will appear here.</p></div>';return;}
  el.innerHTML=MODALITIES.map(m=>{
    const active=m.skillKeys.filter(k=>state.skillHistory[k]&&state.skillHistory[k].length);
    if(!active.length)return '';
    const rows=active.map(k=>{
      const hist=state.skillHistory[k]||[];
      const pct=Math.min(100,state.skills[k]||0);
      const dots=hist.slice(-8).map(h=>`<div class="trend-dot ${h.rating==='GOOD'?'good':h.rating==='PARTIAL'?'partial':'needs'}" title="${h.rating}">${h.rating==='GOOD'?'✓':h.rating==='PARTIAL'?'~':'✗'}</div>`).join('');
      const kp=knowledgePct(k);
      const gap=(kp!==null)?`<div style="font-size:11px;color:var(--text-muted);padding-left:170px;margin-top:3px">practice ${pct}% \u00b7 knowledge ${kp}%${Math.abs(kp-pct)>=30?(kp>pct?' \u2014 knows it, needs live practice':' \u2014 doing it well, worth naming why'):''}</div>`:'';
      return `<div style="margin-bottom:16px">
        <div class="trend-bar-row">
          <div class="trend-label">${SN[k]}</div>
          <div class="trend-bar-bg"><div class="trend-bar-fill" style="width:${pct}%"></div></div>
          <div class="trend-pct">${pct}%</div>
        </div>
        <div class="trend-sessions" style="padding-left:170px">${dots}</div>${gap}
      </div>`;
    }).join('');
    return `<div style="margin-bottom:22px"><div class="sec-label" style="margin-bottom:10px">${m.icon} ${m.name}</div>${rows}</div>`;
  }).join('');
}

// ─── API ──────────────────────────────────────────────────────────────────────
async function api(body){
  const r=await fetch('/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
  const d=await r.json();
  if(!d.content||!d.content[0])throw new Error(JSON.stringify(d));
  return d.content[0].text;
}


// ─── QUIZ ─────────────────────────────────────────────────────────────────────
// Applied discrimination practice: a client statement plus four candidate
// responses. Knowledge is tracked separately from live practice, because the gap
// between the two is the useful teaching signal.

let quiz = {qs:[],i:0,correct:0,answered:false,origin:'home',title:'',skills:[]};

function skillSource(k){
  const s=allScenarios().find(x=>x.skillKey===k);
  if(!s)return {name:SN[k]||k,explain:'',ex:''};
  return {name:SN[k],explain:s.learn.explain,ex:s.learn.ex};
}

async function genQuiz(skillKeys,n,avoid){
  const brief=skillKeys.map(k=>{
    const src=skillSource(k);
    return '- '+src.name+' (key: '+k+'): '+src.explain+' Example: '+src.ex;
  }).join('\n');
  const prompt =
    'You are writing an applied multiple-choice quiz for counselling students. This is NOT a definitions test — every question must present a real client statement and ask which counsellor response best demonstrates the target skill.\n\n'+
    'Skills to cover:\n'+brief+'\n\n'+
    'Write exactly '+n+' questions, spread across the skills listed above.\n\n'+
    'For each question:\n'+
    '- "stem" is what the client says, in natural spoken English, 1-2 sentences.\n'+
    '- "options" is exactly 4 counsellor responses. ALL FOUR must sound like a competent, trained practitioner and use the language of this approach where it would naturally appear. The wrong ones are NEAR MISSES: right vocabulary, wrong move.\n'+
    '  Build the three distractors from errors like these, choosing whichever fit the skill: uses the correct terminology but still pushes past what the client is protecting; names the right thing but interprets it FOR the client instead of asking; technically correct but arrives far too early; attends to the wrong element (the content instead of the process, the story instead of the body, the secondary emotion instead of the primary); subtly reassures while appearing to explore; asks a question that leads the client to a conclusion rather than opening one.\n'+
    '  HARD REQUIREMENT: a student who has only memorised the vocabulary of this approach must NOT be able to pick the right answer. If the correct option is the only one using the approach\'s terminology, the question has failed and must be rewritten. Discrimination has to rest on clinical judgement.\n'+
    '  Keep all four options within a similar length of each other and in the same register. Do not make the correct one longer, warmer, more detailed or more elaborate than the rest. Length must not give it away.\n'+
    '- "correct" is the 0-based index of the best response.\n'+
    '- "why" is exactly 4 explanations, one per option in the same order, each under 30 words. Because the distractors are near misses, each explanation must name the SPECIFIC thing that makes that response fall short, not just say it is wrong. Write for someone new to counselling: no unexplained jargon.\n'+
    '- "skillKey" is the key of the skill being tested, exactly as given above.\n\n'+
    ((avoid&&avoid.length)?('Do NOT reuse or lightly reword any of these client statements, which are already in this quiz:\n'+avoid.map(a=>'- '+a).join('\n')+'\n\n'):'')+
    'Respond with ONLY a JSON array, no preamble and no markdown fences:\n'+
    '[{"skillKey":"...","stem":"...","options":["...","...","...","..."],"correct":0,"why":["...","...","...","..."]}]';

  const raw=await api({model:'claude-sonnet-4-6',max_tokens:Math.min(4000,600+n*420),messages:[{role:'user',content:prompt}]});
  const clean=raw.replace(/```json|```/g,'').trim();
  const start=clean.indexOf('['), end=clean.lastIndexOf(']');
  const parsed=JSON.parse(clean.slice(start,end+1));
  return shuffleQuiz(parsed.filter(q=>
    q && typeof q.stem==='string' &&
    Array.isArray(q.options) && q.options.length===4 &&
    Array.isArray(q.why) && q.why.length===4 &&
    typeof q.correct==='number' && q.correct>=0 && q.correct<4 &&
    SN[q.skillKey] && lengthFair(q)
  ));
}

// The generating model has a strong bias toward writing the correct answer
// first, so option order is randomised here rather than trusted from the model.
// A conspicuously longer or shorter correct answer is a giveaway on its own,
// so questions where it stands out on length are dropped.
function lengthFair(q){
  const lens=q.options.map(o=>String(o).length);
  const right=lens[q.correct];
  const others=lens.filter((_,i)=>i!==q.correct);
  const mean=others.reduce((a,b)=>a+b,0)/others.length;
  return right<=mean*1.5 && right>=mean*0.6;
}

function shuffleQuiz(qs){
  return qs.map(q=>{
    const idx=q.options.map((_,i)=>i);
    for(let i=idx.length-1;i>0;i--){
      const j=Math.floor(Math.random()*(i+1));
      [idx[i],idx[j]]=[idx[j],idx[i]];
    }
    return Object.assign({},q,{
      options:idx.map(i=>q.options[i]),
      why:idx.map(i=>q.why[i]),
      correct:idx.indexOf(q.correct)
    });
  });
}

function startScenarioQuiz(){
  const s=sess.scenario;
  if(!s)return;
  launchQuiz([s.skillKey],4,'done','Quiz — '+s.skill);
}
function startModalityQuiz(modId){
  const m=getModality(modId);
  launchQuiz(m.skillKeys,8,'list','Quiz — '+m.name);
}

async function launchQuiz(skillKeys,n,origin,title){
  quiz={qs:[],i:0,correct:0,answered:false,origin:origin,title:title,skills:skillKeys,
        total:n,requested:n,pending:null,restDone:false,restFailed:false,waiting:false};
  showScreen('quiz');
  document.getElementById('quiz-count').textContent='';
  document.getElementById('quiz-track-fill').style.width='0%';
  document.getElementById('quiz-body').innerHTML='<div class="loading">Writing your first question...</div>';

  const mine=quiz;   // guard against a stale run finishing after the user restarts
  try{
    const first=await genQuiz(skillKeys,1);
    if(mine!==quiz)return;
    if(!first.length)throw new Error('no questions');
    quiz.qs=first;
    renderQ();
  }catch(e){
    if(mine!==quiz)return;
    quizFailed(()=>launchQuiz(skillKeys,n,origin,title));
    return;
  }

  // The rest are written while the student reads question one.
  if(n>1){
    const rest1=()=>genQuiz(skillKeys,n,quiz.qs.map(q=>q.stem)).then(r=>r.slice(0,n-1));
    quiz.pending=rest1().catch(()=>rest1())   // one retry; these failures are usually transient
      .then(rest=>{
        if(mine!==quiz)return;
        quiz.qs=quiz.qs.concat(rest);
        quiz.total=quiz.qs.length;      // settle on what actually arrived
        quiz.restDone=true;
        if(quiz.waiting)renderQ();      // they were sitting on the wait screen
      })
      .catch(()=>{
        if(mine!==quiz)return;
        quiz.restFailed=true;
        quiz.total=quiz.qs.length;      // finish cleanly on what we have
        if(quiz.waiting)finishQuiz();
      });
  }else{
    quiz.restDone=true;
  }
}

function quizFailed(retry){
  const b=document.getElementById('quiz-body');
  b.innerHTML='';
  const p=document.createElement('div');p.className='loading';
  p.textContent='Could not build the quiz just now — please try again in a moment.';
  const again=document.createElement('button');again.className='quiz-cta';again.textContent='Try again';
  again.onclick=retry;
  b.appendChild(p);b.appendChild(again);
}

// Called when the student finishes a question before the rest have arrived.
function awaitNextQ(){
  quiz.waiting=true;
  const b=document.getElementById('quiz-body');
  b.innerHTML='';
  const d=document.createElement('div');d.className='loading';
  d.textContent='Just finishing the next question...';
  b.appendChild(d);
}

function renderQ(){
  const q=quiz.qs[quiz.i];
  quiz.answered=false;
  quiz.waiting=false;
  document.getElementById('quiz-count').textContent='Question '+(quiz.i+1)+' of '+quiz.total;
  document.getElementById('quiz-track-fill').style.width=Math.round(quiz.i/quiz.total*100)+'%';

  const b=document.getElementById('quiz-body');b.innerHTML='';

  const pill=document.createElement('div');pill.className='quiz-skill';pill.textContent=SN[q.skillKey]||quiz.title;
  const stem=document.createElement('div');stem.className='quiz-stem';
  const sl=document.createElement('div');sl.className='quiz-stem-lbl';sl.textContent='The client says';
  const st=document.createElement('div');st.className='quiz-stem-txt';st.textContent=q.stem;
  stem.appendChild(sl);stem.appendChild(st);
  const ask=document.createElement('div');ask.className='quiz-ask';ask.textContent='Which response best demonstrates '+(SN[q.skillKey]||'this skill')+'?';

  b.appendChild(pill);b.appendChild(stem);b.appendChild(ask);

  const wrap=document.createElement('div');wrap.id='quiz-opts';
  q.options.forEach((opt,idx)=>{
    const btn=document.createElement('button');
    btn.className='quiz-opt';btn.id='qo-'+idx;btn.textContent=opt;
    btn.onclick=()=>answerQ(idx);
    wrap.appendChild(btn);
  });
  b.appendChild(wrap);
}

function answerQ(idx){
  if(quiz.answered)return;
  quiz.answered=true;
  const q=quiz.qs[quiz.i];
  const right=idx===q.correct;
  if(right)quiz.correct++;

  recordKnowledge(q.skillKey,right);

  q.options.forEach((opt,i)=>{
    const btn=document.getElementById('qo-'+i);
    btn.disabled=true;
    if(i===q.correct)btn.classList.add('correct');
    else if(i===idx)btn.classList.add('wrong');
    else btn.classList.add('dim');
    const why=document.createElement('div');
    why.className='quiz-why '+(i===q.correct?'good':'bad');
    why.textContent=q.why[i]||'';
    btn.insertAdjacentElement('afterend',why);
  });

  const next=document.createElement('button');
  next.className='quiz-cta';
  next.textContent=quiz.i<quiz.total-1?'Next question →':'See results →';
  next.onclick=()=>{
    if(quiz.i>=quiz.total-1){finishQuiz();return;}
    quiz.i++;
    if(quiz.qs[quiz.i])renderQ(); else awaitNextQ();
  };
  document.getElementById('quiz-body').appendChild(next);
}

function recordKnowledge(k,right){
  if(!state.quiz)state.quiz={bySkill:{},history:[]};
  if(!state.quiz.bySkill[k])state.quiz.bySkill[k]={asked:0,correct:0};
  state.quiz.bySkill[k].asked++;
  if(right)state.quiz.bySkill[k].correct++;
  saveState();
}

function finishQuiz(){
  const total=quiz.qs.length, got=quiz.correct;
  quiz.waiting=false;
  const pct=Math.round(got/total*100);
  const earned=got*5;
  state.pts+=earned;
  if(!state.quiz)state.quiz={bySkill:{},history:[]};
  state.quiz.history.unshift({date:new Date().toLocaleDateString('en-AU'),title:quiz.title,score:got,total:total,pts:earned});
  saveState();

  document.getElementById('quiz-track-fill').style.width='100%';
  document.getElementById('quiz-count').textContent='Complete';
  const b=document.getElementById('quiz-body');b.innerHTML='';

  const res=document.createElement('div');res.className='quiz-res';
  const num=document.createElement('div');num.className='quiz-res-num';num.textContent=got+'/'+total;
  const lbl=document.createElement('div');lbl.className='quiz-res-lbl';
  lbl.textContent=pct>=75?'Strong recognition of the skill':pct>=50?'Getting there — worth another run':'Worth revisiting the skill explanation';
  res.appendChild(num);res.appendChild(lbl);

  const note=document.createElement('div');note.className='quiz-res-note';
  note.textContent='This is your knowledge score. It is tracked separately from your practice score, because recognising a good response and producing one live are different skills — the gap between them is worth noticing.';

  const pts=document.createElement('div');pts.className='quiz-res-lbl';pts.style.marginTop='10px';pts.textContent='+'+earned+' points';

  b.appendChild(res);b.appendChild(pts);b.appendChild(note);

  const again=document.createElement('button');again.className='quiz-cta';again.textContent='New set of questions';
  again.onclick=()=>launchQuiz(quiz.skills,quiz.requested||quiz.qs.length,quiz.origin,quiz.title);
  const back=document.createElement('button');back.className='quiz-cta';back.textContent='Done';
  back.onclick=()=>exitQuiz();
  b.appendChild(again);b.appendChild(back);
}

function exitQuiz(){
  if(quiz.origin==='done')showScreen('done');
  else if(quiz.origin==='list')goScenarioList();
  else goHome();
}

function knowledgePct(k){
  const q=state.quiz&&state.quiz.bySkill&&state.quiz.bySkill[k];
  if(!q||!q.asked)return null;
  return Math.round(q.correct/q.asked*100);
}


// ─── GO DEEPER ────────────────────────────────────────────────────────────────
// Reading lists are authored rather than generated. Models invent plausible
// citations, and a student chasing a book that does not exist loses trust in
// everything else here. These are core texts for each approach.
const READING = {
  micro:[["Intentional Interviewing and Counseling","Ivey, Ivey & Zalaquett"],["The Skilled Helper","Gerard Egan"]],
  personCentred:[["On Becoming a Person","Carl Rogers"],["Person-Centred Counselling in Action","Mearns & Thorne"]],
  mi:[["Motivational Interviewing: Helping People Change","Miller & Rollnick"],["Building Motivational Interviewing Skills","David Rosengren"]],
  cbt:[["Cognitive Behavior Therapy: Basics and Beyond","Judith Beck"],["Mind Over Mood","Greenberger & Padesky"]],
  solutionFocused:[["Keys to Solution in Brief Therapy","Steve de Shazer"],["Solution Focused Brief Therapy: 100 Key Points","Ratner, George & Iveson"]],
  psychodynamic:[["Psychoanalytic Diagnosis","Nancy McWilliams"],["Individual Psychotherapy and the Science of Psychodynamics","David Malan"]],
  narrative:[["Narrative Means to Therapeutic Ends","White & Epston"],["What is Narrative Therapy?","Alice Morgan"]],
  act:[["ACT Made Simple","Russ Harris"],["Get Out of Your Mind and Into Your Life","Steven Hayes"]],
  ifs:[["No Bad Parts","Richard Schwartz"],["Internal Family Systems Therapy","Schwartz & Sweezy"],["Internal Family Systems Skills Training Manual","Anderson, Sweezy & Schwartz"]],
  somatic:[["Waking the Tiger","Peter Levine"],["In an Unspoken Voice","Peter Levine"]],
  sensorimotor:[["Trauma and the Body","Ogden, Minton & Pain"],["Sensorimotor Psychotherapy: Interventions for Trauma and Attachment","Ogden & Fisher"]],
  relational:[["Attachment in Psychotherapy","David Wallin"],["Negotiating the Therapeutic Alliance","Safran & Muran"]],
  emdr:[["Eye Movement Desensitization and Reprocessing (EMDR) Therapy","Francine Shapiro"],["Getting Past Your Past","Francine Shapiro"],["Attachment-Focused EMDR","Laurel Parnell"]],
  eft:[["Emotion-Focused Therapy: Coaching Clients to Work Through Their Feelings","Leslie Greenberg"],["Learning Emotion-Focused Therapy","Elliott, Watson, Goldman & Greenberg"]],
  existential:[["Existential Psychotherapy","Irvin Yalom"],["Existential Counselling and Psychotherapy in Practice","Emmy van Deurzen"]],
  traumaInformed:[["The Body Keeps the Score","Bessel van der Kolk"],["Trauma and Recovery","Judith Herman"]]
};

let deeper = {modId:null,skillKey:null,origin:'rp',loaded:false};

function openDeeper(origin){
  const modId = deeper.modId = state.currentModality || (sess.scenario?getModalityType(sess.scenario.id):'micro');
  deeper.skillKey = sess.scenario?sess.scenario.skillKey:null;
  deeper.origin = origin||'rp';
  deeper.loaded = false;
  const m=getModality(modId);
  document.getElementById('dp-title').textContent=m.icon+'  '+m.name;
  document.getElementById('dp-sub').textContent=deeper.skillKey?SN[deeper.skillKey]:m.desc;
  document.getElementById('dp-body').innerHTML='<div class="loading">Putting together some background...</div>';
  document.getElementById('dp-answer').innerHTML='';
  document.getElementById('dp-q').value='';
  renderReading(modId);
  showScreen('deeper');
  loadDeeper(modId);
}

function renderReading(modId){
  const list=READING[modId]||[];
  const el=document.getElementById('dp-reading');
  el.innerHTML='';
  if(!list.length){el.style.display='none';return;}
  el.style.display='';
  const h=document.createElement('div');h.className='dp-sec-label';h.textContent='Where to read more';
  el.appendChild(h);
  list.forEach(([title,author])=>{
    const r=document.createElement('div');r.className='dp-book';
    const t=document.createElement('div');t.className='dp-book-t';t.textContent=title;
    const a=document.createElement('div');a.className='dp-book-a';a.textContent=author;
    r.appendChild(t);r.appendChild(a);el.appendChild(r);
  });
}

async function loadDeeper(modId){
  const m=getModality(modId);
  const skill=deeper.skillKey?SN[deeper.skillKey]:null;
  const lvl=sess.level==='new'?'They are new to counselling. Use plain English and explain every term as you use it.'
    :sess.level==='expert'?'They are experienced. Be precise and do not over-explain.'
    :'They have some knowledge. Name techniques and explain briefly.';
  const prompt =
    'Write a short background briefing for a counselling student on '+m.name+
    (skill?(', focusing on the skill "'+skill+'"'):'')+'.\n\n'+lvl+'\n\n'+
    'Cover, with a short heading for each on its own line followed by 2-3 sentences:\n'+
    'WHERE IT CAME FROM - who developed it and what problem it was trying to solve.\n'+
    'THE BIGGER PICTURE - how '+(skill?'this skill':'this approach')+' fits into the whole model, so they see what it is part of.\n'+
    'WHAT TRIPS PEOPLE UP - the two or three mistakes trainees most often make, and why they are tempting.\n'+
    'WHEN IT FITS - the kinds of clients or presentations it suits, and where another approach would serve better.\n\n'+
    'Be accurate. If something is contested or the evidence is mixed, say so plainly rather than overselling it. '+
    'Do not invent studies, dates or book titles. Write in plain sentences with no markdown formatting, no asterisks and no bullet characters. Under 320 words total.';
  try{
    const txt=await api({model:'claude-sonnet-4-6',max_tokens:900,messages:[{role:'user',content:prompt}]});
    if(deeper.modId!==modId)return;
    renderDeeperBody(stripMd(txt));
    deeper.loaded=true;
  }catch(e){
    if(deeper.modId!==modId)return;
    const b=document.getElementById('dp-body');b.innerHTML='';
    const p=document.createElement('div');p.className='loading';p.textContent='Could not load that just now.';
    const again=document.createElement('button');again.className='quiz-cta';again.textContent='Try again';
    again.onclick=()=>{b.innerHTML='<div class="loading">Putting together some background...</div>';loadDeeper(modId);};
    b.appendChild(p);b.appendChild(again);
  }
}

// The briefing comes back as headed sections; render them as headed blocks.
function renderDeeperBody(txt){
  const b=document.getElementById('dp-body');b.innerHTML='';
  const HEADS=['WHERE IT CAME FROM','THE BIGGER PICTURE','WHAT TRIPS PEOPLE UP','WHEN IT FITS'];
  let rest=txt;
  const found=[];
  HEADS.forEach(h=>{const i=rest.toUpperCase().indexOf(h);if(i>-1)found.push({h:h,i:i});});
  found.sort((a,c)=>a.i-c.i);
  if(!found.length){
    const p=document.createElement('div');p.className='dp-text';p.textContent=txt;b.appendChild(p);return;
  }
  found.forEach((f,idx)=>{
    const end=idx<found.length-1?found[idx+1].i:rest.length;
    const chunk=rest.slice(f.i+f.h.length,end).replace(/^[\s:.\-]+/,'').trim();
    const sec=document.createElement('div');sec.className='dp-sec';
    const lbl=document.createElement('div');lbl.className='dp-sec-label';
    lbl.textContent=f.h.charAt(0)+f.h.slice(1).toLowerCase();
    const p=document.createElement('div');p.className='dp-text';p.textContent=chunk;
    sec.appendChild(lbl);sec.appendChild(p);b.appendChild(sec);
  });
}

async function askDeeper(){
  const q=document.getElementById('dp-q').value.trim();
  if(!q)return;
  const m=getModality(deeper.modId);
  const ans=document.getElementById('dp-answer');
  ans.innerHTML='<div class="loading">Thinking...</div>';
  const lvl=sess.level==='new'?'They are new to counselling, so use plain English and explain any term you use.'
    :sess.level==='expert'?'They are experienced, so be precise.'
    :'They have some knowledge.';
  try{
    const txt=await api({model:'claude-sonnet-4-6',max_tokens:700,messages:[{role:'user',content:
      'A counselling student is studying '+m.name+(deeper.skillKey?(', specifically '+SN[deeper.skillKey]):'')+
      ' and asks:\n\n"'+q+'"\n\n'+lvl+'\n\n'+
      'Answer it directly and practically, in the frame of '+m.name+'. If the question goes beyond what this approach covers, say so and name what does cover it. '+
      'If something is contested or uncertain, say so rather than sounding more confident than the evidence allows. Do not invent studies, dates or book titles. '+
      'Plain sentences, no markdown, no asterisks. Under 200 words.'}]});
    ans.innerHTML='';
    const d=document.createElement('div');d.className='dp-answer-box';d.textContent=stripMd(txt);
    ans.appendChild(d);
  }catch(e){
    ans.innerHTML='';
    const d=document.createElement('div');d.className='loading';d.textContent='Could not answer that just now — try again in a moment.';
    ans.appendChild(d);
  }
}

function dpKey(e){if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();askDeeper();}}

function exitDeeper(){
  if(deeper.origin==='done')showScreen('done');
  else if(deeper.origin==='list')goScenarioList();
  else showScreen('rp');
}

// ─── INIT ─────────────────────────────────────────────────────────────────────
renderHome();
initSpeech();
