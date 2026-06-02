const cases = [

{
id:1,
title:"Database Breach",

description:
"A customer database containing 50,000 records was leaked online.",

clues:[
"Employee received an unexpected email attachment.",
"Attachment executed PowerShell commands.",
"Credentials were stolen shortly after."
],

answer:"phishing"
},

{
id:2,
title:"Ransomware Attack",

description:
"Multiple systems became encrypted overnight.",

clues:[
"Remote Desktop Protocol was exposed.",
"Weak password detected.",
"Attacker logged in from foreign IP."
],

answer:"rdp"
},

{
id:3,
title:"Fake Login Page",

description:
"Employees unknowingly submitted passwords.",

clues:[
"Website looked identical to company portal.",
"Domain name had minor spelling changes.",
"Credentials were harvested."
],

answer:"phishing website"
},

{
id:4,
title:"Insider Threat",

description:
"Sensitive documents were copied externally.",

clues:[
"Large file transfers after work hours.",
"USB device connected repeatedly.",
"No external intrusion detected."
],

answer:"insider"
},

{
id:5,
title:"Malware Infection",

description:
"Workstations started communicating with unknown servers.",

clues:[
"Free software installed recently.",
"Background processes appeared.",
"Network traffic increased suddenly."
],

answer:"malware"
}

];